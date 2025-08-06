const router = require('express').Router();
const Monitoreopeso = require('../models/monitoreopeso');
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
const DIR = './public/monitoreopeso'; // CREAR CARPETA SI SE REQUIERE

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, DIR);
  },
  filename: (req, file, cb) => {
    let fileName = file.originalname.toLowerCase().split(' ').join('-');
    const pos = fileName.lastIndexOf('.');
    const name = fileName.substring(0, pos);
    
    console.log('file', file);
    const extention = "." + file.mimetype.split('/')[1];
    console.log('extention', extention);
    fileName = v4() + extention;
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

const cpUpload = upload.fields([
    { name: 'documento', maxCount: 1 }, 
    { name: 'documentoCaja1', maxCount: 1 }, 
    { name: 'documentoPieza1', maxCount: 1 },
    { name: 'documentoCaja2', maxCount: 1 },
    { name: 'documentoPieza2', maxCount: 1 },
    { name: 'documentoCaja3', maxCount: 1 },
    { name: 'documentoPieza3', maxCount: 1 },
    { name: 'documentoCaja4', maxCount: 1 },
    { name: 'documentoPieza4', maxCount: 1 },
    { name: 'documentoCaja5', maxCount: 1 },
    { name: 'documentoPieza5', maxCount: 1 }
]);

router
    .get('/from-to/:fechaDesde/:fechaHasta', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {

            if( !auth_data )
                return next('auth_data refused');

            permissions.module_permission(auth_data.modules, 'monitoreopeso', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Monitoreopeso.findFromTo(req.params.fechaDesde, req.params.fechaHasta, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Monitoreopeso.response(res, error, data);
                    })
                } else {
                    return Monitoreopeso.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    
    .get('/pedido/:idpedido', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'monitoreopeso', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Monitoreopeso.findByIdPedido(req.params.idpedido, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Monitoreopeso.response(res, error, data);
                    });
                } else {
                    return Monitoreopeso.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    
    .get('/pedidolote/:idpedidolote', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'monitoreopeso', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Monitoreopeso.findByIdPedidolote(req.params.idpedidolote, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Monitoreopeso.response(res, error, data);
                    });
                } else {
                    return Monitoreopeso.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/peso/:idpeso', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'monitoreopeso', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Monitoreopeso.findByIdPeso(req.params.idpeso, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Monitoreopeso.response(res, error, data);
                    });
                } else {
                    return Monitoreopeso.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'monitoreopeso', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Monitoreopeso.all(auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Monitoreopeso.response(res, error, data);
                    });
                } else {
                    return Monitoreopeso.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/count', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'monitoreopeso', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Monitoreopeso.count(req.mysql, (error, data) => {
                        return Monitoreopeso.response(res, error, data);
                    });
                } else {
                    return Monitoreopeso.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/exist/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'monitoreopeso', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Monitoreopeso.exist(req.params.id, req.mysql, (error, data) => {
                        return Monitoreopeso.response(res, error, data);
                    });
                } else {
                    return Monitoreopeso.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'monitoreopeso', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Monitoreopeso.findById(req.params.id, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Monitoreopeso.response(res, error, data);
                    });
                } else {
                    return Monitoreopeso.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .delete('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'monitoreopeso', auth_data.user.super, 'deleteable', (error, permission) => {
                if (permission.success) {
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    
                    // Obtener el id del registro
                    var id = req.params.id;

                    Monitoreopeso.logicRemove(req.params.id, created_by, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro eliminado',
                              itemId: req.params.id,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 17
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              
                                // Si elimina de la db ahora archivo
                                Monitoreopeso.findById(id, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                                    
                                    if (data.result.length && data.result[0].evidencia) {

                                        const url = data.result[0].evidencia;
                                        const _host = process.env.HOST || req.protocol + '://' + req.get('host');
                                        const relativePath = './public' + url.split(_host)[1];   // http://localhost:3000/reportegenerado/reporte-calidad-test-2-5.pdf
                
                                        //delete file
                                        fs.unlinkSync(
                                            relativePath
                                        );
                                    }
                                    return Monitoreopeso.response(res, error, data);
                                });

                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Monitoreopeso.response(res, error, data);
                      }
                    });
                } else {
                    return Monitoreopeso.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .patch('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'monitoreopeso', auth_data.user.super, 'updateable', (error, permission) => {
                if (permission.success) {
                    const _monitoreopeso = req.body;
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Monitoreopeso.update(_monitoreopeso, created_by, req.mysql, (error, data) => {
                      if (!error && data.result.affectedRows) {
                          const params = {
                              accion: 'Registro actualizado',
                              itemId: _monitoreopeso.idmonitoreopeso,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 17
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Monitoreopeso.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Monitoreopeso.response(res, error, data);
                      }
                    });
                } else {
                    return Monitoreopeso.response(res, error, permission);
                }
            });
        })(req, res, next);
    })

    .patch('/file', cpUpload, (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'monitoreopeso', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _monitoreopeso = req.body;
                    _monitoreopeso.created_by = auth_data.user.idsi_user;

                    // CAPTURA URL DE ARCHIVO BITÁCORA
                    if (req.files && req.files.documento) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documento[0].filename;
                        _monitoreopeso.evidencia = _documento;
                    }
                    
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoCaja1) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoCaja1[0].filename;
                        _monitoreopeso.pesocaja1Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoPieza1) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoPieza1[0].filename;
                        _monitoreopeso.pesopieza1Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoCaja2) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoCaja2[0].filename;
                        _monitoreopeso.pesocaja2Url = _documento;
                    }

                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoPieza2) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoPieza2[0].filename;
                        _monitoreopeso.pesopieza2Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoCaja3) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoCaja3[0].filename;
                        _monitoreopeso.pesocaja3Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoPieza3) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoPieza3[0].filename;
                        _monitoreopeso.pesopieza3Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoCaja4) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoCaja4[0].filename;
                        _monitoreopeso.pesocaja4Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoPieza4) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoPieza4[0].filename;
                        _monitoreopeso.pesopieza4Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoCaja5) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoCaja5[0].filename;
                        _monitoreopeso.pesocaja5Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoPieza5) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoPieza5[0].filename;
                        _monitoreopeso.pesopieza5Url = _documento;
                    }



                    Monitoreopeso.update( _monitoreopeso, false, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro actualizado',
                              itemId: _monitoreopeso.idmonitoreopeso,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 17
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Monitoreopeso.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Monitoreopeso.response(res, error, data);
                      }
                    });
                } else {
                    return Monitoreopeso.response(res, error, permission);
                }
            });
        })(req, res, next);
    })

    .post('/file', cpUpload, (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'monitoreopeso', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _monitoreopeso = req.body;
                    _monitoreopeso.created_by = auth_data.user.idsi_user;


                    // CAPTURA URL DE ARCHIVO BITÁCORA
                    if (req.files && req.files.documento) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documento[0].filename;
                        _monitoreopeso.evidencia = _documento;
                    }
                    
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoCaja1) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoCaja1[0].filename;
                        _monitoreopeso.pesocaja1Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoPieza1) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoPieza1[0].filename;
                        _monitoreopeso.pesopieza1Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoCaja2) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoCaja2[0].filename;
                        _monitoreopeso.pesocaja2Url = _documento;
                    }

                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoPieza2) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoPieza2[0].filename;
                        _monitoreopeso.pesopieza2Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoCaja3) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoCaja3[0].filename;
                        _monitoreopeso.pesocaja3Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoPieza3) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoPieza3[0].filename;
                        _monitoreopeso.pesopieza3Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoCaja4) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoCaja4[0].filename;
                        _monitoreopeso.pesocaja4Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoPieza4) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoPieza4[0].filename;
                        _monitoreopeso.pesopieza4Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoCaja5) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoCaja5[0].filename;
                        _monitoreopeso.pesocaja5Url = _documento;
                    }
                
                    // CAPTURA URL DE ARCHIVO
                    if (req.files && req.files.documentoPieza5) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/monitoreopeso/' + req.files.documentoPieza5[0].filename;
                        _monitoreopeso.pesopieza5Url = _documento;
                    }


                    Monitoreopeso.insert( _monitoreopeso, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado con archivo adjunto',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 17
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Monitoreopeso.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Monitoreopeso.response(res, error, data);
                      }
                    });
                } else {
                    return Monitoreopeso.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'monitoreopeso', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _monitoreopeso = req.body;
                    _monitoreopeso.created_by = auth_data.user.idsi_user;
                    Monitoreopeso.insert( _monitoreopeso, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 17
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Monitoreopeso.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Monitoreopeso.response(res, error, data);
                      }
                    });
                } else {
                    return Monitoreopeso.response(res, error, permission);
                }
            });
        })(req, res, next);
    });

module.exports = router;
