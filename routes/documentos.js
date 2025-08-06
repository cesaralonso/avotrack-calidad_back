const router = require('express').Router();
const Documento = require('../models/documento');
const passport = require('passport');
const permissions = require('../config/permissions');
const fs = require('fs-extra');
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
const DIR = './public/documento'; // CREAR CARPETA SI SE REQUIERE

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, DIR);
    },
    filename: (req, file, cb) => {
      let fileName = file.originalname.toLowerCase().split(' ').join('-');
      const pos = fileName.lastIndexOf('.');
      const name = fileName.substring(0, pos);
      /* const extention = fileName.substring(pos); */
      const extention = "." + file.mimetype.split('/')[1];
      fileName = v4() + extention;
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

            permissions.module_permission(auth_data.modules, 'documento', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Documento.findFromTo(req.params.fechaDesde, req.params.fechaHasta, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Documento.response(res, error, data);
                    })
                } else {
                    return Documento.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/lote/:idlote', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'documento', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Documento.findByIdLote(req.params.idlote, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Documento.response(res, error, data);
                    });
                } else {
                    return Documento.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'documento', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Documento.all(auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Documento.response(res, error, data);
                    });
                } else {
                    return Documento.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/count', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'documento', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Documento.count(req.mysql, (error, data) => {
                        return Documento.response(res, error, data);
                    });
                } else {
                    return Documento.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/exist/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'documento', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Documento.exist(req.params.id, req.mysql, (error, data) => {
                        return Documento.response(res, error, data);
                    });
                } else {
                    return Documento.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'documento', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Documento.findById(req.params.id, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Documento.response(res, error, data);
                    });
                } else {
                    return Documento.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .delete('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'documento', auth_data.user.super, 'deleteable', (error, permission) => {
                if (permission.success) {
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    
                    // Obtener el id del registro
                    var id = req.params.id;

                    Documento.logicRemove(req.params.id, created_by, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro eliminado',
                              itemId: req.params.id,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 9
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {                                // Si elimina de la db ahora archivo
                                
                                Documento.findById(id, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                                    
                                    if (data.result.length && data.result[0].src) {

                                        const url = data.result[0].src;
                                        const _host = process.env.HOST || req.protocol + '://' + req.get('host');
                                        const relativePath = './public' + url.split(_host)[1];   // http://localhost:3000/reportegenerado/reporte-calidad-test-2-5.pdf
                
                                        //delete file
                                        fs.unlinkSync(
                                            relativePath
                                        );
                                    }
                                    return Documento.response(res, error, data);
                                });

                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Documento.response(res, error, data);
                      }
                    });
                } else {
                    return Documento.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .patch('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'documento', auth_data.user.super, 'updateable', (error, permission) => {
                if (permission.success) {
                    const _documento = req.body;
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Documento.update(_documento, created_by, req.mysql, (error, data) => {
                      if (!error && data.result.affectedRows) {
                          const params = {
                              accion: 'Registro actualizado',
                              itemId: _documento.iddocumento,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 9
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Documento.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Documento.response(res, error, data);
                      }
                    });
                } else {
                    return Documento.response(res, error, permission);
                }
            });
        })(req, res, next);
    })

    .patch('/file', upload.single('documento'), (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'documento', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _documento = req.body;
                    _documento.created_by = auth_data.user.idsi_user;

                    // CAPTURA URL DE ARCHIVO
                    if (req.file && req.file.filename) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documentoUrl =  _url + '/documento/' + req.file.filename;
                        _documento.src = _documentoUrl;
                    }

                    Documento.update( _documento, false, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                            accion: 'Registro actualizado',
                            itemId: _documento.iddocumento,
                            created_by: auth_data.user.idsi_user,
                            idsi_modulo: 9
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Documento.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Documento.response(res, error, data);
                      }
                    });
                } else {
                    return Documento.response(res, error, permission);
                }
            });
        })(req, res, next);
    })

    .post('/file', upload.single('documento'), (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'documento', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _documento = req.body;
                    _documento.created_by = auth_data.user.idsi_user;

                    // CAPTURA URL DE ARCHIVO
                    if (req.file && req.file.filename) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documentoUrl =  _url + '/documento/' + req.file.filename;
                        _documento.src = _documentoUrl;
                    }

                    Documento.insert( _documento, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado con archivo adjunto',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 9
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Documento.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Documento.response(res, error, data);
                      }
                    });
                } else {
                    return Documento.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'documento', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _documento = req.body;
                    _documento.created_by = auth_data.user.idsi_user;
                    Documento.insert( _documento, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 9
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Documento.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Documento.response(res, error, data);
                      }
                    });
                } else {
                    return Documento.response(res, error, permission);
                }
            });
        })(req, res, next);
    });

module.exports = router;
