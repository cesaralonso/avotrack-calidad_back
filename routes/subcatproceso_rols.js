const router = require('express').Router();
const Subcatproceso_rol = require('../models/subcatproceso_rol');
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
const DIR = './public/subcatproceso_rol'; // CREAR CARPETA SI SE REQUIERE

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

            permissions.module_permission(auth_data.modules, 'subcatproceso_rol', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Subcatproceso_rol.findFromTo(req.params.fechaDesde, req.params.fechaHasta, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Subcatproceso_rol.response(res, error, data);
                    })
                } else {
                    return Subcatproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/si_rol/:idsi_rol', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'subcatproceso_rol', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Subcatproceso_rol.findByIdSi_rol(req.params.idsi_rol, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Subcatproceso_rol.response(res, error, data);
                    });
                } else {
                    return Subcatproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/subcatproceso/:idsubcatproceso', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'subcatproceso_rol', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Subcatproceso_rol.findByIdSubcatproceso(req.params.idsubcatproceso, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Subcatproceso_rol.response(res, error, data);
                    });
                } else {
                    return Subcatproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'subcatproceso_rol', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Subcatproceso_rol.all(auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Subcatproceso_rol.response(res, error, data);
                    });
                } else {
                    return Subcatproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/count', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'subcatproceso_rol', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Subcatproceso_rol.count(req.mysql, (error, data) => {
                        return Subcatproceso_rol.response(res, error, data);
                    });
                } else {
                    return Subcatproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/exist/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'subcatproceso_rol', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Subcatproceso_rol.exist(req.params.id, req.mysql, (error, data) => {
                        return Subcatproceso_rol.response(res, error, data);
                    });
                } else {
                    return Subcatproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'subcatproceso_rol', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Subcatproceso_rol.findById(req.params.id, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Subcatproceso_rol.response(res, error, data);
                    });
                } else {
                    return Subcatproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .delete('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'subcatproceso_rol', auth_data.user.super, 'deleteable', (error, permission) => {
                if (permission.success) {
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Subcatproceso_rol.logicRemove(req.params.id, created_by, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro eliminado',
                              itemId: req.params.id,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 42
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Subcatproceso_rol.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Subcatproceso_rol.response(res, error, data);
                      }
                    });
                } else {
                    return Subcatproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .patch('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'subcatproceso_rol', auth_data.user.super, 'updateable', (error, permission) => {
                if (permission.success) {
                    const _subcatproceso_rol = req.body;
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Subcatproceso_rol.update(_subcatproceso_rol, created_by, req.mysql, (error, data) => {
                      if (!error && data.result.affectedRows) {
                          const params = {
                              accion: 'Registro actualizado',
                              itemId: _subcatproceso_rol.idsubcatproceso_rol,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 42
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Subcatproceso_rol.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Subcatproceso_rol.response(res, error, data);
                      }
                    });
                } else {
                    return Subcatproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/file', upload.single('documento'), (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'subcatproceso_rol', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _subcatproceso_rol = req.body;
                    _subcatproceso_rol.created_by = auth_data.user.idsi_user;

                    // CAPTURA URL DE ARCHIVO
                    if (req.file && req.file.filename) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/subcatproceso_rol/' + req.file.filename;
                        _folio.documento = _documento;
                    }

                    Subcatproceso_rol.insert( _subcatproceso_rol, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado con archivo adjunto',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 42
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Subcatproceso_rol.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Subcatproceso_rol.response(res, error, data);
                      }
                    });
                } else {
                    return Subcatproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'subcatproceso_rol', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _subcatproceso_rol = req.body;
                    _subcatproceso_rol.created_by = auth_data.user.idsi_user;
                    Subcatproceso_rol.insert( _subcatproceso_rol, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 42
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Subcatproceso_rol.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Subcatproceso_rol.response(res, error, data);
                      }
                    });
                } else {
                    return Subcatproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    });

module.exports = router;
