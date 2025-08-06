const router = require('express').Router();
const Cliente = require('../models/cliente');
const passport = require('passport');
const permissions = require('../config/permissions');
/* const fs = require('fs-extra');
const AdmZip = require('adm-zip');
const pdf = require('html-pdf');
const async = require('async');
const { PDFDocument } = require('pdf-lib'); */

const ResponseService = require('../services/responseService');
const dotenv = require('dotenv');
dotenv.config();

const multer = require('multer');
const { v4 } = require('uuid');

// Multer File upload settings
const DIR = './public/cliente'; // CREAR CARPETA SI SE REQUIERE

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, DIR);
    },
    filename: (req, file, cb) => {
      let fileName = file.originalname.toLowerCase().split(' ').join('-');
      console.log('fileName', fileName);
      const pos = fileName.lastIndexOf('.');
      const name = fileName.substring(0, pos);
      /* const extention = fileName.substring(pos); */
      const extention = "." + file.mimetype.split('/')[1];
      console.log('extention', extention);
      fileName = v4() + extention;
      console.log('fileName2', fileName);
      cb(null, fileName)
    }
  });
  
  // Multer Mime Type Validation
  var upload = multer({
    storage: storage,
    limits: {
      fileSize: 1024 * 1024 * 1000
    },
    fileFilter: (req, file, cb) => {
      cb(null, true);
    }
  });

router
    .get('/from-to/:fechaDesde/:fechaHasta', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {

            if( !auth_data )
                return next('auth_data refused');

            permissions.module_permission(auth_data.modules, 'cliente', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Cliente.findFromTo(req.params.fechaDesde, req.params.fechaHasta, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Cliente.response(res, error, data);
                    })
                } else {
                    return Cliente.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'cliente', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Cliente.all(auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Cliente.response(res, error, data);
                    });
                } else {
                    return Cliente.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/count', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'cliente', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Cliente.count(req.mysql, (error, data) => {
                        return Cliente.response(res, error, data);
                    });
                } else {
                    return Cliente.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/exist/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'cliente', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Cliente.exist(req.params.id, req.mysql, (error, data) => {
                        return Cliente.response(res, error, data);
                    });
                } else {
                    return Cliente.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'cliente', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Cliente.findById(req.params.id, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Cliente.response(res, error, data);
                    });
                } else {
                    return Cliente.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .delete('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'cliente', auth_data.user.super, 'deleteable', (error, permission) => {
                if (permission.success) {
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Cliente.logicRemove(req.params.id, created_by, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro eliminado',
                              itemId: req.params.id,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 5
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Cliente.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Cliente.response(res, error, data);
                      }
                    });
                } else {
                    return Cliente.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .patch('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'cliente', auth_data.user.super, 'updateable', (error, permission) => {
                if (permission.success) {
                    const _cliente = req.body;
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Cliente.update(_cliente, created_by, req.mysql, (error, data) => {
                      if (!error && data.result.affectedRows) {
                          const params = {
                              accion: 'Registro actualizado',
                              itemId: _cliente.idcliente,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 5
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Cliente.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Cliente.response(res, error, data);
                      }
                    });
                } else {
                    return Cliente.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .patch('/file', upload.single('documento'), (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'cliente', auth_data.user.super, 'updateable', (error, permission) => {
                if (permission.success) {
                    const _cliente = req.body;
                    _cliente.created_by = auth_data.user.idsi_user;
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;

                    // CAPTURA URL DE ARCHIVO
                    if (req.file && req.file.filename) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/cliente/' + req.file.filename;
                        _cliente.logo = _documento;
                    }

                    console.log('_cliente update', _cliente);

                    Cliente.update(_cliente, created_by, req.mysql, (error, data) => {
                        if (!error && data.result.affectedRows) {
                            const params = {
                                accion: 'Registro editado con archivo adjunto',
                                itemId:_cliente.idcliente,
                                created_by: auth_data.user.idsi_user,
                                idsi_modulo: 5
                            };
                            ResponseService.createLog(req, params, () => {
                              ResponseService.sendAlert(req, params, () => {
                                return Cliente.response(res, error, data);
                              });
                            });
                        } else {
                            // ENVIA RESPUESTA
                            return Cliente.response(res, error, data);
                        }
                      });
                } else {
                    return Cliente.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/file', upload.single('documento'), (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'cliente', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _cliente = req.body;
                    _cliente.created_by = auth_data.user.idsi_user;

                    // CAPTURA URL DE ARCHIVO
                    if (req.file && req.file.filename) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/cliente/' + req.file.filename;
                        _cliente.logo = _documento;
                    }

                    console.log('_cliente post', _cliente);
                    Cliente.insert( _cliente, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado con archivo adjunto',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 5
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Cliente.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Cliente.response(res, error, data);
                      }
                    });
                } else {
                    return Cliente.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'cliente', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _cliente = req.body;
                    _cliente.created_by = auth_data.user.idsi_user;
                    Cliente.insert( _cliente, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 5
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Cliente.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Cliente.response(res, error, data);
                      }
                    });
                } else {
                    return Cliente.response(res, error, permission);
                }
            });
        })(req, res, next);
    });

module.exports = router;
