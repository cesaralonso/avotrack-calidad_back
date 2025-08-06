const router = require('express').Router();
const Huerta = require('../models/huerta');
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

// Multer File upload settings
const DIR = './public/huerta'; // CREAR CARPETA SI SE REQUIERE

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

            permissions.module_permission(auth_data.modules, 'huerta', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Huerta.findFromTo(req.params.fechaDesde, req.params.fechaHasta, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Huerta.response(res, error, data);
                    })
                } else {
                    return Huerta.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/municipio/:idmunicipio', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'huerta', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Huerta.findByIdMunicipio(req.params.idmunicipio, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Huerta.response(res, error, data);
                    });
                } else {
                    return Huerta.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'huerta', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Huerta.all(auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Huerta.response(res, error, data);
                    });
                } else {
                    return Huerta.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/count', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'huerta', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Huerta.count(req.mysql, (error, data) => {
                        return Huerta.response(res, error, data);
                    });
                } else {
                    return Huerta.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/exist/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'huerta', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Huerta.exist(req.params.id, req.mysql, (error, data) => {
                        return Huerta.response(res, error, data);
                    });
                } else {
                    return Huerta.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'huerta', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Huerta.findById(req.params.id, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Huerta.response(res, error, data);
                    });
                } else {
                    return Huerta.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .delete('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'huerta', auth_data.user.super, 'deleteable', (error, permission) => {
                if (permission.success) {
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Huerta.logicRemove(req.params.id, created_by, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro eliminado',
                              itemId: req.params.id,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 13
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Huerta.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Huerta.response(res, error, data);
                      }
                    });
                } else {
                    return Huerta.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .patch('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'huerta', auth_data.user.super, 'updateable', (error, permission) => {
                if (permission.success) {
                    const _huerta = req.body;
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Huerta.update(_huerta, created_by, req.mysql, (error, data) => {
                      if (!error && data.result.affectedRows) {
                          const params = {
                              accion: 'Registro actualizado',
                              itemId: _huerta.idhuerta,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 13
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Huerta.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Huerta.response(res, error, data);
                      }
                    });
                } else {
                    return Huerta.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/file', upload.single('documento'), (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'huerta', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _huerta = req.body;
                    _huerta.created_by = auth_data.user.idsi_user;

                    // CAPTURA URL DE ARCHIVO
                    if (req.file && req.file.filename) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/huerta/' + req.file.filename;
                        _folio.documento = _documento;
                    }

                    Huerta.insert( _huerta, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado con archivo adjunto',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 13
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Huerta.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Huerta.response(res, error, data);
                      }
                    });
                } else {
                    return Huerta.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'huerta', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _huerta = req.body;
                    _huerta.created_by = auth_data.user.idsi_user;
                    Huerta.insert( _huerta, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 13
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Huerta.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Huerta.response(res, error, data);
                      }
                    });
                } else {
                    return Huerta.response(res, error, permission);
                }
            });
        })(req, res, next);
    });

module.exports = router;
