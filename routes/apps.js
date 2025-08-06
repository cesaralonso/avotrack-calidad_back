const router = require('express').Router();
const Api = require('../models/apps');
const passport = require('passport');

const Evidencia = require('../models/evidencia');
const async = require('async');

const fsPromises = require('fs').promises;
const { v4 } = require('uuid');
const path = require('path');
/* const Blob = require('buffer'); */
/* const {Blob} = require('cross-blob'); */
const Blob = require('node-blob');

const DIR = './public/evidencia';


router
    .post('/sincronizar', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if( !auth_data )
                return next('auth_data refused');

            const created_by = auth_data.user.idsi_user;
            const itemsFromIndexDB = req.body;

            const Result = {};
            Result.evidenciasCreadas = [];

            async.waterfall([
                next => {
                    if (itemsFromIndexDB.evidencias.length) {

                        // Sacar el documento, guardarlo en disco y pasarlo a url

                        // POR CADA EVIDENCIA
                        async.each(itemsFromIndexDB.evidencias, (_evidencia, nextIteration) => {

                            _evidencia.created_by = created_by;

                            // convert base64 to raw binary data held in a string
                            const byteString = Buffer.from(_evidencia.url.split(';base64,').pop(), "base64");

                            // separate out the mime component
                            const mimeString = _evidencia.url.split(',')[0].split(':')[1].split(';')[0];

                            const ext = mimeString.split('/')[1];
                            /* if (ext != 'png' && ext != 'jpg' && ext != 'jpeg'){
                                throw new Error('Invalid file extension');
                            } */
                            const name = v4() + "." + ext;
                            const url = path.join(DIR + "/" + name);

                            fsPromises.writeFile(url, byteString);
                            
                            const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                            const _documentoUrl =  _url + '/evidencia/' + name;
                            _evidencia.url = _documentoUrl;

                            Evidencia.insert( _evidencia, req.mysql, (error, data) => {
                                if (error) {
                                    Result.evidenciasCreadas.push({created_at: _evidencia.created_at, insertId: 0});
                                } else {
                                    Result.evidenciasCreadas.push({created_at: _evidencia.created_at, insertId: data.result.insertId});
                                }
                                nextIteration();
                            });
                            
                        }, (error) => error ? next(error) : next(null, {}));

                    } else {
                        next(null, {})
                    }
                }
            ],
            (error, result) => {
                if ( error )
                    return Api.response(res, error, { success: true, result: Result, message: 'Error en Sincronización' });
                else {
                    return Api.response(res, error, { success: true, result: Result, message: 'IndexDB - Mysql Sincronización' });
                }
            });

        })(req, res, next);
    })
    .get('/sesion', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if( !auth_data )
                return next('auth_data refused');

            const created_by = auth_data.user.idsi_user;
            Api.allSesion(created_by, req.mysql, (error, data) =>{
                return Api.response(res, error, data);
            });
        })(req, res, next);
    })
    .post('/sesion-posicion', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if( !auth_data )
                return next('auth_data refused');

            const created_by = auth_data.user.idsi_user;
            const idsi_sesion = auth_data.user.idsi_sesion;
            const coords = req.body;
            Api.sesionPosicion(coords, idsi_sesion, created_by, req.mysql, (error, data) =>{
                return Api.response(res, error, data);
            });
        })(req, res, next); 
    })
    .post('/cerrar-sesion', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if( !auth_data )
                return next('auth_data refused');

            const created_by = auth_data.user.idsi_user;
            const idsi_sesion = auth_data.user.idsi_sesion;
            Api.cerrarSesion(idsi_sesion, created_by, req.mysql, (error, data) =>{
                return Api.response(res, error, data);
            });
        })(req, res, next);
    })
    .post('/cerrar-sesion/:idsi_sesion', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if( !auth_data )
                return next('auth_data refused');

            const sesion = req.body;
            const idsi_sesion = req.params.idsi_sesion;
            const created_by = auth_data.user.idsi_user;
            Api.cerrarSesionByIdSesion( sesion, idsi_sesion, created_by, req.mysql, (error, data) =>{
                return Api.response(res, error, data);
            });
                
        })(req, res, next);
    })
    .post('/save-token', (req, res, next) => {
        let device = req.body;
        Api.saveToken( device, req.mysql, (error, data) =>{
            return Api.response(res, error, data);
        });
    })
    .post('/send-to-all-devices', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if( !auth_data )
                return next('auth_data refused');
 
            const created_by = auth_data.user.idsi_user;
            Api.sendToAllDevicesWebPush( created_by, req.body, req.mysql, (error, data) =>{
                return Api.response(res, error, data);
            });

        })(req, res, next);
    });

module.exports = router;
