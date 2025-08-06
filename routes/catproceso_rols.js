const router = require('express').Router();
const Catproceso_rol = require('../models/catproceso_rol');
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
const DIR = './public/catproceso_rol'; // CREAR CARPETA SI SE REQUIERE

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

            permissions.module_permission(auth_data.modules, 'catproceso_rol', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Catproceso_rol.findFromTo(req.params.fechaDesde, req.params.fechaHasta, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Catproceso_rol.response(res, error, data);
                    })
                } else {
                    return Catproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/catproceso/:idcatproceso', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'catproceso_rol', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Catproceso_rol.findByIdCatproceso(req.params.idcatproceso, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Catproceso_rol.response(res, error, data);
                    });
                } else {
                    return Catproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/si_rol/:idsi_rol', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'catproceso_rol', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Catproceso_rol.findByIdSi_rol(req.params.idsi_rol, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Catproceso_rol.response(res, error, data);
                    });
                } else {
                    return Catproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'catproceso_rol', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Catproceso_rol.all(auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Catproceso_rol.response(res, error, data);
                    });
                } else {
                    return Catproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/count', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'catproceso_rol', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Catproceso_rol.count(req.mysql, (error, data) => {
                        return Catproceso_rol.response(res, error, data);
                    });
                } else {
                    return Catproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/exist/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'catproceso_rol', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Catproceso_rol.exist(req.params.id, req.mysql, (error, data) => {
                        return Catproceso_rol.response(res, error, data);
                    });
                } else {
                    return Catproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'catproceso_rol', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Catproceso_rol.findById(req.params.id, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Catproceso_rol.response(res, error, data);
                    });
                } else {
                    return Catproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .delete('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'catproceso_rol', auth_data.user.super, 'deleteable', (error, permission) => {
                if (permission.success) {
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Catproceso_rol.logicRemove(req.params.id, created_by, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro eliminado',
                              itemId: req.params.id,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 4
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Catproceso_rol.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Catproceso_rol.response(res, error, data);
                      }
                    });
                } else {
                    return Catproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .patch('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'catproceso_rol', auth_data.user.super, 'updateable', (error, permission) => {
                if (permission.success) {
                    const _catproceso_rol = req.body;
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Catproceso_rol.update(_catproceso_rol, created_by, req.mysql, (error, data) => {
                      if (!error && data.result.affectedRows) {
                          const params = {
                              accion: 'Registro actualizado',
                              itemId: _catproceso_rol.idcatproceso_rol,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 4
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Catproceso_rol.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Catproceso_rol.response(res, error, data);
                      }
                    });
                } else {
                    return Catproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/file', upload.single('documento'), (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'catproceso_rol', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _catproceso_rol = req.body;
                    _catproceso_rol.created_by = auth_data.user.idsi_user;

                    // CAPTURA URL DE ARCHIVO
                    if (req.file && req.file.filename) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/catproceso_rol/' + req.file.filename;
                        _folio.documento = _documento;
                    }

                    Catproceso_rol.insert( _catproceso_rol, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado con archivo adjunto',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 4
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Catproceso_rol.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Catproceso_rol.response(res, error, data);
                      }
                    });
                } else {
                    return Catproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'catproceso_rol', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _catproceso_rol = req.body;
                    _catproceso_rol.created_by = auth_data.user.idsi_user;
                    Catproceso_rol.insert( _catproceso_rol, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 4
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Catproceso_rol.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Catproceso_rol.response(res, error, data);
                      }
                    });
                } else {
                    return Catproceso_rol.response(res, error, permission);
                }
            });
        })(req, res, next);
    });

module.exports = router;
