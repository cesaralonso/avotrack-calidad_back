const router = require('express').Router();
const Lote = require('../models/lote');
const passport = require('passport');
const permissions = require('../config/permissions');
/* const fs = require('fs-extra');
const AdmZip = require('adm-zip');
const pdf = require('html-pdf');
const async = require('async');
const { PDFDocument } = require('pdf-lib'); */
const Materiaseca = require('../models/materiaseca');
const Muestreolote = require('../models/muestreolote');

const ResponseService = require('../services/responseService');
const dotenv = require('dotenv');
dotenv.config();

const multer = require('multer');

// Multer File upload settings
const DIR = './public/lote'; // CREAR CARPETA SI SE REQUIERE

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

            permissions.module_permission(auth_data.modules, 'lote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Lote.findFromTo(req.params.fechaDesde, req.params.fechaHasta, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Lote.response(res, error, data);
                    })
                } else {
                    return Lote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/empresacorte/:idempresacorte', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'lote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Lote.findByIdEmpresacorte(req.params.idempresacorte, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Lote.response(res, error, data);
                    });
                } else {
                    return Lote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/huerta/:idhuerta', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'lote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Lote.findByIdHuerta(req.params.idhuerta, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Lote.response(res, error, data);
                    });
                } else {
                    return Lote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/materiaseca/:idmateriaseca', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'lote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Lote.findByIdMateriaseca(req.params.idmateriaseca, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Lote.response(res, error, data);
                    });
                } else {
                    return Lote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/muestreolote/:idmuestreolote', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'lote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Lote.findByIdMuestreolote(req.params.idmuestreolote, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Lote.response(res, error, data);
                    });
                } else {
                    return Lote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'lote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Lote.all(auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Lote.response(res, error, data);
                    });
                } else {
                    return Lote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/count', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'lote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Lote.count(req.mysql, (error, data) => {
                        return Lote.response(res, error, data);
                    });
                } else {
                    return Lote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/exist/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'lote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Lote.exist(req.params.id, req.mysql, (error, data) => {
                        return Lote.response(res, error, data);
                    });
                } else {
                    return Lote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/pedido/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'lote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Lote.findByIdPedido(req.params.id, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Lote.response(res, error, data);
                    });
                } else {
                    return Lote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/excepto-pedido-asignados/:idpedido', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'lote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Lote.findExceptoPedidoAsignados(req.params.idpedido, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Lote.response(res, error, data);
                    });
                } else {
                    return Lote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'lote', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Lote.findById(req.params.id, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Lote.response(res, error, data);
                    });
                } else {
                    return Lote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .delete('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'lote', auth_data.user.super, 'deleteable', (error, permission) => {
                if (permission.success) {
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Lote.logicRemove(req.params.id, created_by, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro eliminado',
                              itemId: req.params.id,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 15
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Lote.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Lote.response(res, error, data);
                      }
                    });
                } else {
                    return Lote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .patch('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'lote', auth_data.user.super, 'updateable', (error, permission) => {
                if (permission.success) {
                    const _lote = req.body;
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Lote.update(_lote, created_by, req.mysql, (error, data) => {
                      if (!error && data.result.affectedRows) {
                          const params = {
                              accion: 'Registro actualizado',
                              itemId: _lote.idlote,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 15
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Lote.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Lote.response(res, error, data);
                      }
                    });
                } else {
                    return Lote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/file', upload.single('documento'), (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'lote', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _lote = req.body;
                    _lote.created_by = auth_data.user.idsi_user;

                    // CAPTURA URL DE ARCHIVO
                    if (req.file && req.file.filename) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/lote/' + req.file.filename;
                        _folio.documento = _documento;
                    }

                    Lote.insert( _lote, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado con archivo adjunto',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 15
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Lote.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Lote.response(res, error, data);
                      }
                    });
                } else {
                    return Lote.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'lote', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _lote = req.body;
                    _lote.created_by = auth_data.user.idsi_user;

                    const _materiaseca = {
                        created_by: auth_data.user.idsi_user
                    };
                    // Primero crea materia seca y muestreolote para ser añadidos a lote
                    Materiaseca.insert( _materiaseca, req.mysql, (error, data) => {
                        if (!error) {

                            const idmateriaseca = data.result.insertId;

                            const _muestreolote = {
                                created_by: auth_data.user.idsi_user
                            };
                            
                            Muestreolote.insert( _muestreolote, req.mysql, (error, data) => {
                                if (!error) {
        
                                    const idmuestreolote = data.result.insertId;

                                    _lote.materiaseca_idmateriaseca = idmateriaseca;
                                    _lote.muestreolote_idmuestreolote = idmuestreolote;

                                    Lote.insert( _lote, req.mysql, (error, data) => {
                                        if (!error) {
                                            const params = {
                                                accion: 'Registro creado',
                                                itemId: data.result.insertId,
                                                created_by: auth_data.user.idsi_user,
                                                idsi_modulo: 15
                                            };
                                            ResponseService.createLog(req, params, () => {
                                              ResponseService.sendAlert(req, params, () => {
                                                return Lote.response(res, error, data);
                                              });
                                            });
                                        } else {
                                            // ENVIA RESPUESTA
                                            return Lote.response(res, error, data);
                                        }
                                      });
        
                                } else {
                                    // ENVIA RESPUESTA
                                    return Muestreolote.response(res, error, data);
                                }
                            });
                            
                        } else {
                            // ENVIA RESPUESTA
                            return Materiaseca.response(res, error, data);
                        }
                    });

                } else {
                    return Lote.response(res, error, permission);
                }
            });
        })(req, res, next);
    });

module.exports = router;
