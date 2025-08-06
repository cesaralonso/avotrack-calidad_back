const router = require('express').Router();
const Recepcionacopio = require('../models/recepcionacopio');
const passport = require('passport');
const permissions = require('../config/permissions');
const Materiaseca = require('../models/materiaseca');
/* const fs = require('fs-extra');
const AdmZip = require('adm-zip');
const pdf = require('html-pdf');
const async = require('async');
const { PDFDocument } = require('pdf-lib'); */

const ResponseService = require('../services/responseService');
const dotenv = require('dotenv');
dotenv.config();

const multer = require('multer');

// Multer File upload settings
const DIR = './public/recepcionacopio'; // CREAR CARPETA SI SE REQUIERE

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, DIR);
  },
  filename: (req, file, cb) => {
    const fileName = file.originalname.toLowerCase().split(' ').join('-');
    cb(null, fileName)
  }
});

// Multer Mime Type Validation
var upload = multer({
  storage: storage,
  limits: {
    fileSize: 1024 * 1024 * 100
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

            permissions.module_permission(auth_data.modules, 'recepcionacopio', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Recepcionacopio.findFromTo(req.params.fechaDesde, req.params.fechaHasta, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Recepcionacopio.response(res, error, data);
                    })
                } else {
                    return Recepcionacopio.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/acopio/:idacopio', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'recepcionacopio', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Recepcionacopio.findByIdAcopio(req.params.idacopio, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Recepcionacopio.response(res, error, data);
                    });
                } else {
                    return Recepcionacopio.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/huerta/:idhuerta', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'recepcionacopio', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Recepcionacopio.findByIdHuerta(req.params.idhuerta, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Recepcionacopio.response(res, error, data);
                    });
                } else {
                    return Recepcionacopio.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/materiaseca/:idmateriaseca', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'recepcionacopio', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Recepcionacopio.findByIdMateriaseca(req.params.idmateriaseca, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Recepcionacopio.response(res, error, data);
                    });
                } else {
                    return Recepcionacopio.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'recepcionacopio', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Recepcionacopio.all(auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Recepcionacopio.response(res, error, data);
                    });
                } else {
                    return Recepcionacopio.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/count', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'recepcionacopio', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Recepcionacopio.count(req.mysql, (error, data) => {
                        return Recepcionacopio.response(res, error, data);
                    });
                } else {
                    return Recepcionacopio.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/exist/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'recepcionacopio', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Recepcionacopio.exist(req.params.id, req.mysql, (error, data) => {
                        return Recepcionacopio.response(res, error, data);
                    });
                } else {
                    return Recepcionacopio.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'recepcionacopio', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Recepcionacopio.findById(req.params.id, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Recepcionacopio.response(res, error, data);
                    });
                } else {
                    return Recepcionacopio.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .delete('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'recepcionacopio', auth_data.user.super, 'deleteable', (error, permission) => {
                if (permission.success) {
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Recepcionacopio.logicRemove(req.params.id, created_by, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro eliminado',
                              itemId: req.params.id,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 28
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Recepcionacopio.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Recepcionacopio.response(res, error, data);
                      }
                    });
                } else {
                    return Recepcionacopio.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .patch('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'recepcionacopio', auth_data.user.super, 'updateable', (error, permission) => {
                if (permission.success) {
                    const _recepcionacopio = req.body;
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Recepcionacopio.update(_recepcionacopio, created_by, req.mysql, (error, data) => {
                      if (!error && data.result.affectedRows) {
                          const params = {
                              accion: 'Registro actualizado',
                              itemId: _recepcionacopio.idrecepcionacopio,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 28
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Recepcionacopio.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Recepcionacopio.response(res, error, data);
                      }
                    });
                } else {
                    return Recepcionacopio.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/file', upload.single('documento'), (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'recepcionacopio', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _recepcionacopio = req.body;
                    _recepcionacopio.created_by = auth_data.user.idsi_user;

                    // CAPTURA URL DE ARCHIVO
                    if (req.file && req.file.filename) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/recepcionacopio/' + req.file.filename;
                        _folio.documento = _documento;
                    }

                    Recepcionacopio.insert( _recepcionacopio, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado con archivo adjunto',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 28
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Recepcionacopio.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Recepcionacopio.response(res, error, data);
                      }
                    });
                } else {
                    return Recepcionacopio.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'recepcionacopio', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _recepcionacopio = req.body;
                    _recepcionacopio.created_by = auth_data.user.idsi_user;
                    
                   
                    const _materiaseca = {
                        created_by: auth_data.user.idsi_user
                    };
                    // Primero crea materia seca para ser añadidos a lote
                    Materiaseca.insert( _materiaseca, req.mysql, (error, data) => {
                        if (!error) {

                            const idmateriaseca = data.result.insertId;

                            _recepcionacopio.materiaseca_idmateriaseca = idmateriaseca; 
                            
                            Recepcionacopio.insert( _recepcionacopio, req.mysql, (error, data) => {
                                if (!error) {
                                    const params = {
                                        accion: 'Registro creado',
                                        itemId: data.result.insertId,
                                        created_by: auth_data.user.idsi_user,
                                        idsi_modulo: 28
                                    };
                                    ResponseService.createLog(req, params, () => {
                                      ResponseService.sendAlert(req, params, () => {
                                        return Recepcionacopio.response(res, error, data);
                                      });
                                    });
                                } else {
                                    // ENVIA RESPUESTA
                                    return Recepcionacopio.response(res, error, data);
                                }
                            });
                            
                        } else {
                            // ENVIA RESPUESTA
                            return Materiaseca.response(res, error, data);
                        }
                    });
 
                    
                } else {
                    return Recepcionacopio.response(res, error, permission);
                }
            });
        })(req, res, next);
    });

module.exports = router;
