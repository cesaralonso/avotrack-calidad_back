const router = require('express').Router();
const Muestreolote = require('../models/muestreolote');
const passport = require('passport');
const permissions = require('../config/permissions');

const ResponseService = require('../services/responseService');
const dotenv = require('dotenv');
dotenv.config();

const multer = require('multer');
const { v4 } = require('uuid');

// Multer File upload settings
const DIR = './public/muestreolote'; // CREAR CARPETA SI SE REQUIERE

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, DIR);
    },
    filename: (req, file, cb) => {
      let fileName = file.originalname.toLowerCase().split(' ').join('-');
      const pos = fileName.lastIndexOf('.');
      const name = fileName.substring(0, pos);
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

const cpUpload = upload.fields([{ name: 'documentoJapon', maxCount: 1 }, { name: 'documentoNacional', maxCount: 1 }, { name: 'documentoFrutab', maxCount: 1 }]);

router
    .get('/from-to/:fechaDesde/:fechaHasta', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {

            if( !auth_data )
                return next('auth_data refused');

            permissions.module_permission(auth_data.modules, 'muestreolote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Muestreolote.findFromTo(req.params.fechaDesde, req.params.fechaHasta, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Muestreolote.response(res, error, data);
                    })
                } else {
                    return Muestreolote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'muestreolote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Muestreolote.all(auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Muestreolote.response(res, error, data);
                    });
                } else {
                    return Muestreolote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/count', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'muestreolote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Muestreolote.count(req.mysql, (error, data) => {
                        return Muestreolote.response(res, error, data);
                    });
                } else {
                    return Muestreolote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/exist/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'muestreolote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Muestreolote.exist(req.params.id, req.mysql, (error, data) => {
                        return Muestreolote.response(res, error, data);
                    });
                } else {
                    return Muestreolote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'muestreolote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Muestreolote.findById(req.params.id, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Muestreolote.response(res, error, data);
                    });
                } else {
                    return Muestreolote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .delete('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'muestreolote', auth_data.user.super, 'deleteable', (error, permission) => {
                if (permission.success) {
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Muestreolote.logicRemove(req.params.id, created_by, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro eliminado',
                              itemId: req.params.id,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 19
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Muestreolote.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Muestreolote.response(res, error, data);
                      }
                    });
                } else {
                    return Muestreolote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .patch('/file', cpUpload, (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'muestreolote', auth_data.user.super, 'updateable', (error, permission) => {
                if (permission.success) {
                    const _muestreolote = req.body;
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoJapon) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/muestreolote/' + req.files.documentoJapon[0].filename;
                        _muestreolote.japon = _documento;
                    }
                    
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoNacional) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/muestreolote/' + req.files.documentoNacional[0].filename;
                        _muestreolote.nacional = _documento;
                    }
                    
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoFrutab) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/muestreolote/' + req.files.documentoFrutab[0].filename;
                        _muestreolote.frutab = _documento;
                    }
                    
                    Muestreolote.update(_muestreolote, created_by, req.mysql, (error, data) => {
                      if (!error && data.result.affectedRows) {
                          const params = {
                              accion: 'Registro actualizado',
                              itemId: _muestreolote.idmuestreolote,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 19
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Muestreolote.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Muestreolote.response(res, error, data);
                      }
                    });
                } else {
                    return Muestreolote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })


    .patch('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'muestreolote', auth_data.user.super, 'updateable', (error, permission) => {
                if (permission.success) {
                    const _muestreolote = req.body;
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Muestreolote.update(_muestreolote, created_by, req.mysql, (error, data) => {
                      if (!error && data.result.affectedRows) {
                          const params = {
                              accion: 'Registro actualizado',
                              itemId: _muestreolote.idmuestreolote,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 19
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Muestreolote.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Muestreolote.response(res, error, data);
                      }
                    });
                } else {
                    return Muestreolote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/file', upload.single('documento'), (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'muestreolote', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _muestreolote = req.body;
                    _muestreolote.created_by = auth_data.user.idsi_user;

                    // CAPTURA URL DE ARCHIVO
                    if (req.file && req.file.filename) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/muestreolote/' + req.file.filename;
                        _folio.documento = _documento;
                    }

                    Muestreolote.insert( _muestreolote, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado con archivo adjunto',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 19
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Muestreolote.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Muestreolote.response(res, error, data);
                      }
                    });
                } else {
                    return Muestreolote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'muestreolote', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _muestreolote = req.body;
                    _muestreolote.created_by = auth_data.user.idsi_user;
                    Muestreolote.insert( _muestreolote, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 19
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Muestreolote.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Muestreolote.response(res, error, data);
                      }
                    });
                } else {
                    return Muestreolote.response(res, error, permission);
                }
            });
        })(req, res, next);
    });

module.exports = router;
