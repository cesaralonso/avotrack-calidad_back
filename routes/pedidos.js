const router = require('express').Router();
const Pedido = require('../models/pedido');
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
const DIR = './public/pedido'; // CREAR CARPETA SI SE REQUIERE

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

            permissions.module_permission(auth_data.modules, 'pedido', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Pedido.findFromTo(req.params.fechaDesde, req.params.fechaHasta, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Pedido.response(res, error, data);
                    })
                } else {
                    return Pedido.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/cliente/:idcliente', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'pedido', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Pedido.findByIdCliente(req.params.idcliente, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Pedido.response(res, error, data);
                    });
                } else {
                    return Pedido.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/destino/:iddestino', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'pedido', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Pedido.findByIdDestino(req.params.iddestino, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Pedido.response(res, error, data);
                    });
                } else {
                    return Pedido.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/all/:finalizados', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'pedido', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Pedido.all(req.params.finalizados, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Pedido.response(res, error, data);
                    });
                } else {
                    return Pedido.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'pedido', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Pedido.all(auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Pedido.response(res, error, data);
                    });
                } else {
                    return Pedido.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/count', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'pedido', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Pedido.count(req.mysql, (error, data) => {
                        return Pedido.response(res, error, data);
                    });
                } else {
                    return Pedido.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/exist/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'pedido', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Pedido.exist(req.params.id, req.mysql, (error, data) => {
                        return Pedido.response(res, error, data);
                    });
                } else {
                    return Pedido.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'pedido', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Pedido.findById(req.params.id, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Pedido.response(res, error, data);
                    });
                } else {
                    return Pedido.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .delete('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'pedido', auth_data.user.super, 'deleteable', (error, permission) => {
                if (permission.success) {
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Pedido.logicRemove(req.params.id, created_by, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro eliminado',
                              itemId: req.params.id,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 21
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Pedido.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Pedido.response(res, error, data);
                      }
                    });
                } else {
                    return Pedido.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .patch('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'pedido', auth_data.user.super, 'updateable', (error, permission) => {
                if (permission.success) {
                    const _pedido = req.body;
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Pedido.update(_pedido, created_by, req.mysql, (error, data) => {
                      if (!error && data.result.affectedRows) {
                          const params = {
                              accion: 'Registro actualizado',
                              itemId: _pedido.idpedido,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 21
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Pedido.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Pedido.response(res, error, data);
                      }
                    });
                } else {
                    return Pedido.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/file', upload.single('documento'), (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'pedido', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _pedido = req.body;
                    _pedido.created_by = auth_data.user.idsi_user;

                    // CAPTURA URL DE ARCHIVO
                    if (req.file && req.file.filename) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/pedido/' + req.file.filename;
                        _folio.documento = _documento;
                    }

                    Pedido.insert( _pedido, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado con archivo adjunto',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 21
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Pedido.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Pedido.response(res, error, data);
                      }
                    });
                } else {
                    return Pedido.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'pedido', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _pedido = req.body;
                    _pedido.created_by = auth_data.user.idsi_user;
                    Pedido.insert( _pedido, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 21
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Pedido.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Pedido.response(res, error, data);
                      }
                    });
                } else {
                    return Pedido.response(res, error, permission);
                }
            });
        })(req, res, next);
    });

module.exports = router;
