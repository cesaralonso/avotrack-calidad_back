const router = require('express').Router();
const Reportegenerado = require('../models/reportegenerado');
const passport = require('passport');
const permissions = require('../config/permissions');
const PdfService = require('../services/printerService');
const ResponseService = require('../services/responseService');
const async = require('async');
const fs = require('fs-extra');
const Plantilla = require('../models/plantilla');
const Plantilla_catproceso = require('../models/plantilla_catproceso');
const Plantilla_subcatproceso = require('../models/plantilla_subcatproceso');
const Plantilla_subsubcatproceso = require('../models/plantilla_subsubcatproceso');



const pdf = require('html-pdf');
const multer = require('multer');
const dotenv = require('dotenv');
dotenv.config();

// Multer File upload settings
const DIR = './public/reportegenerado'; // CREAR CARPETA SI SE REQUIERE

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

            permissions.module_permission(auth_data.modules, 'reportegenerado', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Reportegenerado.findFromTo(req.params.fechaDesde, req.params.fechaHasta, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Reportegenerado.response(res, error, data);
                    })
                } else {
                    return Reportegenerado.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/pedido/:idpedido', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'reportegenerado', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Reportegenerado.findByIdPedido(req.params.idpedido, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Reportegenerado.response(res, error, data);
                    });
                } else {
                    return Reportegenerado.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'reportegenerado', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Reportegenerado.all(auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Reportegenerado.response(res, error, data);
                    });
                } else {
                    return Reportegenerado.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/count', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'reportegenerado', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Reportegenerado.count(req.mysql, (error, data) => {
                        return Reportegenerado.response(res, error, data);
                    });
                } else {
                    return Reportegenerado.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/exist/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'reportegenerado', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Reportegenerado.exist(req.params.id, req.mysql, (error, data) => {
                        return Reportegenerado.response(res, error, data);
                    });
                } else {
                    return Reportegenerado.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .get('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'reportegenerado', auth_data.user.super, 'readable', (error, permission) => {
                if (permission.success) {
                    Reportegenerado.findById(req.params.id, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                        return Reportegenerado.response(res, error, data);
                    });
                } else {
                    return Reportegenerado.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .delete('/:id', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'reportegenerado', auth_data.user.super, 'deleteable', (error, permission) => {
                if (permission.success) {
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;

                    // Obtener el id del registro
                    var id = req.params.id;

                    Reportegenerado.logicRemove(req.params.id, created_by, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro eliminado',
                              itemId: req.params.id,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 29
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {

                                // Si elimina de la db ahora archivo
                                Reportegenerado.findById(id, auth_data.user, permission.only_own, req.mysql, (error, data) => {
                                    if (data.result.length && data.result[0].url) {

                                        const url = data.result[0].url;
                                        const _host = process.env.HOST || req.protocol + '://' + req.get('host');
                                        const relativePath = './public' + url.split(_host)[1];   // http://localhost:3000/reportegenerado/reporte-calidad-test-2-5.pdf
                
                                        //delete file
                                        const deleted = fs.unlinkSync(
                                            relativePath
                                        );
                                    }
                                    return Reportegenerado.response(res, error, data);
                                });

                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Reportegenerado.response(res, error, data);
                      }
                    });
                } else {
                    return Reportegenerado.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .patch('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
          if (!auth_data) {
               return next('auth_data refused');
          }
            permissions.module_permission(auth_data.modules, 'reportegenerado', auth_data.user.super, 'updateable', (error, permission) => {
                if (permission.success) {
                    const _reportegenerado = req.body;
                    const created_by = (permission.only_own) ? auth_data.user.idsi_user : false;
                    Reportegenerado.update(_reportegenerado, created_by, req.mysql, (error, data) => {
                      if (!error && data.result.affectedRows) {
                          const params = {
                              accion: 'Registro actualizado',
                              itemId: _reportegenerado.idreportegenerado,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 29
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Reportegenerado.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Reportegenerado.response(res, error, data);
                      }
                    });
                } else {
                    return Reportegenerado.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/file', upload.single('documento'), (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'reportegenerado', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _reportegenerado = req.body;
                    _reportegenerado.created_by = auth_data.user.idsi_user;

                    // CAPTURA URL DE ARCHIVO
                    if (req.file && req.file.filename) {
                        const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                        const _documento =  _url + '/reportegenerado/' + req.file.filename;
                        _folio.documento = _documento;
                    }

                    Reportegenerado.insert( _reportegenerado, req.mysql, (error, data) => {
                      if (!error) {
                          const params = {
                              accion: 'Registro creado con archivo adjunto',
                              itemId: data.result.insertId,
                              created_by: auth_data.user.idsi_user,
                              idsi_modulo: 29
                          };
                          ResponseService.createLog(req, params, () => {
                            ResponseService.sendAlert(req, params, () => {
                              return Reportegenerado.response(res, error, data);
                            });
                          });
                      } else {
                          // ENVIA RESPUESTA
                          return Reportegenerado.response(res, error, data);
                      }
                    });
                } else {
                    return Reportegenerado.response(res, error, permission);
                }
            });
        })(req, res, next);
    })
    .post('/', (req, res, next) => {
        passport.authenticate('jwt', { session: true }, (err, auth_data, info) => {
            if (!auth_data) {
               return next('auth_data refused');
            }
            permissions.module_permission(auth_data.modules, 'reportegenerado', auth_data.user.super, 'writeable', (error, permission) => {
                if (permission.success) {
                    const _reportegenerado = req.body;
                    _reportegenerado.created_by = auth_data.user.idsi_user;

                    // Limpia nombre
                    _reportegenerado.nombre = _reportegenerado.nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "");


                    console.log('_reportegenerado', _reportegenerado);

                    // Recupera plantillacdevidencias y cliente_logo y despúes elimina del objeto _reportegenerado
                    const evidencias = _reportegenerado.evidencias;
                    const cliente_logo = _reportegenerado.cliente_logo;
                    delete _reportegenerado.evidencias;
                    delete _reportegenerado.cliente_logo;

                    
                    console.log('evidencias', evidencias);
                    console.log('cliente_logo', cliente_logo);

                    // capturar datos para generar plantilla
                    const idcliente = _reportegenerado.idcliente;
                    const iddestino = _reportegenerado.iddestino;
                    const plantilla = _reportegenerado.plantilla;
                    const plantillaDestino = _reportegenerado.plantillaDestino;
                    const catprocesosSelected = _reportegenerado.catprocesosSelected;
                    /* const subcatprocesosSelected = _reportegenerado.subcatprocesosSelected;
                    const subsubcatprocesosSelected = _reportegenerado.subsubcatprocesosSelected; */

                    // se van a utilizar para guardar el campo cols dentro de sub y subsub procesos, para utilizarse en plantillas
                    const subcatproceso = _reportegenerado.subcatproceso;
                    const subsubcatproceso = _reportegenerado.subsubcatproceso;
                    
                    const monitoreopesos = _reportegenerado.monitoreopeso;


                    
                    console.log('idcliente', idcliente);
                    console.log('iddestino', iddestino);
                    console.log('plantilla', plantilla);
                    console.log('plantillaDestino', plantillaDestino);
                    console.log('catprocesosSelected', catprocesosSelected);
                    console.log('subcatproceso', subcatproceso);
                    console.log('subsubcatproceso', subsubcatproceso);
                    console.log('monitoreopesos', monitoreopesos);

                    delete _reportegenerado.idcliente;
                    delete _reportegenerado.iddestino;
                    delete _reportegenerado.plantilla;
                    delete _reportegenerado.plantillaDestino;
                    delete _reportegenerado.catprocesosSelected;
                    /* delete _reportegenerado.subcatprocesosSelected;
                    delete _reportegenerado.subsubcatprocesosSelected; */

                    delete _reportegenerado.subcatproceso;
                    delete _reportegenerado.subsubcatproceso;

                    delete _reportegenerado.monitoreopeso;

                    console.log('_reportegenerado 2', _reportegenerado);

                    // GENERAR EL PDF
                    const pdfDirectory = DIR;

                    // PDF options
                    const pdfOptions = { 
                        "format": "letter",
                        "border": {
                            "top": "0.2in",            // default is 0, units: mm, cm, in, px
                            "right": "0.2in",
                            "bottom": "0.2in",
                            "left": "0.2in"
                        }
                    };
                    console.log('pdfDirectory', pdfDirectory);
                    console.log('pdfOptions', pdfOptions);

                    // Path to PDF file
                    const fileName = 'reporte-calidad-' + _reportegenerado.nombre.toLowerCase().split(' ').join('-') + '-' + _reportegenerado.pedido_idpedido + '.pdf'; // + '-' + v4()
                    const pdfPath = pdfDirectory + '/' + fileName;

                    console.log('fileName', fileName);
                    console.log('pdfPath', pdfPath);

                    // Url to file
                    const _url = process.env.HOST || req.protocol + '://' + req.get('host');
                    const documento =  _url + '/reportegenerado/' + fileName;
                    _reportegenerado.url = documento;

                    
                    console.log('_url', _url);
                    console.log('documento', documento);
                    console.log('_reportegenerado 3', _reportegenerado);
                    
                    // Generate HTML
                    let html = PdfService.generateHtml(evidencias, cliente_logo, 'evidencia');
                    
                    console.log('html', html);

                    // Si hay monitoreo de pesos
                    if (monitoreopesos && monitoreopesos.length) {

                        console.log('monitoreopesos', monitoreopesos);
                        // Cambiar url por evidencia
                        monitoreopesos.map(monitoreopeso => {
                            monitoreopeso.url = monitoreopeso.evidencia;
                            monitoreopeso.nombre = monitoreopeso.tipo + ' - ' + monitoreopeso.calibre;
                        });

                        html += PdfService.generateHtml(monitoreopesos, cliente_logo, 'monitoreopeso');
                    }

                    // Create PDF
                    pdf.create(html, pdfOptions).toFile(pdfPath, async function (err, __res) {

                        console.error('create PDF err', err);
                        
                        console.log('create PDF __res', __res);

                        if (err) {
                            console.log(err);
                        } else {

                            Reportegenerado.insert( _reportegenerado, req.mysql, async (error, data) => {
                                
                        console.error('Reportegenerado insert PDF error', error);
                                if (!error) {

                                    res.download(
                                        pdfPath,
                                        function(err) {
                                            console.error('res.download', err);
                                            if (!err) {
                                                //delete file after it's been downloaded
                                                console.log('No hubo error al generar pdf.');

                                                async.waterfall([
                                                                    
                                                    /* next => {
                                            
                                                        // elimina

                                                        console.log('plantillaDestino', plantillaDestino);
                                                        console.log('plantilla', plantilla);
                                                        console.log('iddestino', iddestino);

                                                        
                                                        // SI DEBE CREARSE PLANTILLA DESTINO
                                                        if (plantillaDestino) {
                                                            console.log('plantillaDestino if ', plantillaDestino);
                                                            
                                                            // Revisar si ya existe para eliminarlas antes de crear nueva plantilla cliente destino
                                                            Plantilla.findByIdDestino = (iddestino, auth_data.user, false, req.mysql, (_error, _data) => {
                                                                
                                                                console.log('findByIdDestino _error', _error);
                                                                console.log('findByIdDestino _data', _data);
                                                                
                                                                if (!_error) {

                                                                    // Si hay registros
                                                                    if (_data.result && _data.result.length) {

                                                                        // Eliminar
                                                                        const idplantilla = _data.result[0].idplantilla;
                                                
                                                                        Plantilla.remove(idplantilla, created_by, req.mysql, (error, data) => {
                                                                            if (!error) {
                                        
                                                                                Plantilla_catproceso.removeByIdPlantilla(idplantilla, created_by, req.mysql, (error, data) => {
                                                                                    if (!error) {

                                                                                        Plantilla_subcatproceso.removeByIdPlantilla(idplantilla, created_by, req.mysql, (error, data) => {
                                                                                            if (!error) {
                
                                                                                                Plantilla_subsubcatproceso.removeByIdPlantilla(idplantilla, created_by, req.mysql, (error, data) => {
                                                                                                    if (!error) {
                                                                                                        console.log('Plantilla anterior eliminada');   
                                                                                                        next(null, data);
                                                                                                    } else {
                                                                                                        next(error, {});
                                                                                                    }
                                                                                                    
                                                                                                });

                                                                                            } else {
                                                                                                next(error, {});
                                                                                            }
                                                                                            
                                                                                        });

                                                                                    } else {
                                                                                        next(error, {});
                                                                                    }
                                                                                    
                                                                                });
                                                                                
                                                                            } else {
                                                                                next(error, {});
                                                                            }
                                                                            
                                                                        });

                                                                    } else {
                                                                        next(error, {});
                                                                    }

                                                                } else {
                                                                    next(error, {});
                                                                }

                                                            });

                                                    
                                                        } else {

                                                            next(null, {});

                                                        }

                                                    },
                                                    (data, next) => {


                                                        
                                                        // SI DEBE CREARSE PLANTILLA CLIENTE DESTINO
                                                        if (plantilla) {

                                                            // Revisar si ya existe para eliminarlas antes de crear nueva plantilla cliente destino
                                                            Plantilla.findByIdClienteIdDestino = (idcliente, iddestino, {}, false, req.mysql, async (error, data) => {

                                                            console.log('findByIdClienteIdDestino data', data);
                                                                
                                                                if (!error) {

                                                                    // Si hay registros
                                                                    if (data.result && data.result.length) {

                                                                        // Eliminar
                                                                        const idplantilla = data.result[0].idplantilla;
                                                
                                                                        Plantilla.remove(idplantilla, created_by, req.mysql, (error, data) => {
                                                                            if (!error) {
                                        
                                                                                Plantilla_catproceso.removeByIdPlantilla(idplantilla, created_by, req.mysql, (error, data) => {
                                                                                    if (!error) {

                                                                                        Plantilla_subcatproceso.removeByIdPlantilla(idplantilla, created_by, req.mysql, (error, data) => {
                                                                                            if (!error) {
                
                                                                                                Plantilla_subsubcatproceso.removeByIdPlantilla(idplantilla, created_by, req.mysql, (error, data) => {
                                                                                                    if (!error) {
                                                                                                        console.log('Plantilla cliente destino anterior eliminada');   
                                                                                                        next(null, data);
                                                                                                    } else {
                                                                                                        next(error, {});
                                                                                                    }
                                                                                                    
                                                                                                });

                                                                                            } else {
                                                                                                next(error, {});
                                                                                            }
                                                                                            
                                                                                        });

                                                                                    } else {
                                                                                        next(error, {});
                                                                                    }
                                                                                    
                                                                                });
                                                                                
                                                                            } else {
                                                                                next(error, {});
                                                                            }
                                                                            
                                                                        });

                                                                    } else {
                                                                        next(error, {});
                                                                    }

                                                                } else {
                                                                    next(error, {});
                                                                }

                                                            });

                                                    
                                                        } else {

                                                            next(null, {});

                                                        }


                                                    },
                                                    (data, next) => { */
                                                    next => {

                                                        // Crear                              
                                                        // SI DEBE CREARSE PLANTILLA CLIENTE DESTINO
                                                        if (plantilla) {


                                                            const _plantilla = {
                                                                nombre: _reportegenerado.nombre,
                                                                cliente_idcliente: idcliente,
                                                                destino_iddestino: iddestino
                                                            };
                                                            _plantilla.created_by = auth_data.user.idsi_user;
        
                                                            Plantilla.insert( _plantilla, req.mysql, (error, data) => {
        
                                                                const idplantilla = data.result.insertId;
                                                                if (!error) {
                                                                    const params = {
                                                                        accion: 'Registro creado',
                                                                        itemId: idplantilla,
                                                                        created_by: auth_data.user.idsi_user,
                                                                        idsi_modulo: 24
                                                                    };
                                                                    ResponseService.createLog(req, params, () => {
                                                                        ResponseService.sendAlert(req, params, () => {
                        
                                                                            // CREAR PROCESOS RELACIONADOS
        
                                                                            async.waterfall([
                                                                            
                                                                                next2 => {
                                                                        
                                                                                    // catprocesosSelected
                                                                                    async.each(catprocesosSelected, (catproceso, nextIteration) => {
                                                                        
                                                                                        const _plantilla_catproceso = {
                                                                                            plantilla_idplantilla: idplantilla,
                                                                                            catproceso_idcatproceso: catproceso.idcatproceso
                                                                                        };
                                                                                        _plantilla_catproceso.created_by = auth_data.user.idsi_user;
                                                    
                                                                                        Plantilla_catproceso.insert( _plantilla_catproceso, req.mysql, (error, data) => {
                                                                                        
                                                                                            if (error) {
                                                                                                nextIteration(error);
        
                                                                                            } else {
        
                                                                                                var idplantilla_catproceso = data.result.insertId;
        
                                                                                                const params = {
                                                                                                    accion: 'Registro creado',
                                                                                                    itemId: idplantilla_catproceso,
                                                                                                    created_by: auth_data.user.idsi_user,
                                                                                                    idsi_modulo: 25
                                                                                                };
                                                                                                ResponseService.createLog(req, params, () => {
                                                                                                    ResponseService.sendAlert(req, params, () => {
                                                                                                        
                                                                                                        console.log('Plantilla Proceso creada', data);
                                                                                                        nextIteration();
                                                                                                    });
                                                                                                });
        
                                                                                            }
        
                                                                                        });
        
                                                                                    }, (error) => error ? next2(error) : next2(null, data ) );
                                                                                },
                                                                                (data, next2) => {
                                                                        
                                                                                    // subcatprocesosSelected
                                                                                    async.each(subcatproceso, (subcatproceso, nextIteration) => {
                                                                        
                                                                                        const _plantilla_subcatproceso = {
                                                                                            plantilla_idplantilla: idplantilla,
                                                                                            subcatproceso_idsubcatproceso: subcatproceso.idsubcatproceso,
                                                                                            col: subcatproceso.cols
                                                                                        };
                                                                                        _plantilla_subcatproceso.created_by = auth_data.user.idsi_user;
                                                    
                                                                                        Plantilla_subcatproceso.insert( _plantilla_subcatproceso, req.mysql, (error, data) => {
                                                                                        
                                                                                            if (error) {
                                                                                                nextIteration(error);
        
                                                                                            } else {
        
                                                                                                var idplantilla_subcatproceso = data.result.insertId;
        
                                                                                                const params = {
                                                                                                    accion: 'Registro creado',
                                                                                                    itemId: idplantilla_subcatproceso,
                                                                                                    created_by: auth_data.user.idsi_user,
                                                                                                    idsi_modulo: 26
                                                                                                };
                                                                                                ResponseService.createLog(req, params, () => {
                                                                                                    ResponseService.sendAlert(req, params, () => {
                                                                                                        
                                                                                                        console.log('Plantilla Sub Proceso creada', data);
                                                                                                        nextIteration();
                                                                                                    });
                                                                                                });
        
                                                                                            }
        
                                                                                        });
        
                                                                                    }, (error) => error ? next2(error) : next2(null, data ) );
                                                                                },
        
                                                                                (data, next2) => {
                                                                        
                                                                                    // subsubcatproceso
                                                                                    async.each(subsubcatproceso, (subsubcatproceso, nextIteration) => {
                                                                        
                                                                                        const _plantilla_subsubcatproceso = {
                                                                                            plantilla_idplantilla: idplantilla,
                                                                                            subsubcatproceso_idsubsubcatproceso: subsubcatproceso.idsubsubcatproceso,
                                                                                            col: subsubcatproceso.cols
                                                                                        };
                                                                                        _plantilla_subsubcatproceso.created_by = auth_data.user.idsi_user;
                                                    
                                                                                        Plantilla_subsubcatproceso.insert( _plantilla_subsubcatproceso, req.mysql, (error, data) => {
                                                                                        
                                                                                            if (error) {
                                                                                                nextIteration(error);
        
                                                                                            } else {
        
                                                                                                var idplantilla_subsubcatproceso = data.result.insertId;
        
                                                                                                const params = {
                                                                                                    accion: 'Registro creado',
                                                                                                    itemId: idplantilla_subsubcatproceso,
                                                                                                    created_by: auth_data.user.idsi_user,
                                                                                                    idsi_modulo: 27
                                                                                                };
                                                                                                ResponseService.createLog(req, params, () => {
                                                                                                    ResponseService.sendAlert(req, params, () => {
                                                                                                        
                                                                                                        console.log('Plantilla Sub Subproceso creada', data);
                                                                                                        nextIteration();
                                                                                                    });
                                                                                                });
        
                                                                                            }
        
                                                                                        });
        
                                                                                    }, (error) => error ? next2(error) : next2(null, data ) );
                                                                                }
        
                                                                            ],
                                                                            (error, result) => {
                                                                                if ( error ) {

                                                                                    console.error('Error creación plantilla cliente destino.' );
                                                                                    next(null, { success: false, result: result, message: 'Error creación Plantilla.' });

                                                                                } else {
                                                                                    console.log('Plantilla cliente destino creada.' );
                                                                                    next(null, { success: true, result: result, message: 'Plantilla creada.' });
                                                                                }
                                                                            });
        
                                                                        });
                                                                    });
        
                                                                } else {
                                                                    console.error('Hubo error al insertar plantilla.', error);
                                                                    next(null, { success: false, result: result, message: 'Error creación Plantilla.' });
                                                                }
                                                            });



                                                    
                                                        } else {

                                                            next(null, {});

                                                        }


                                                    },
                                                    (data, next) => {

                                                        // Crear
                                                        
                                                        // SI DEBE CREARSE PLANTILLA CLIENTE DESTINO
                                                        if (plantillaDestino) {


                                                            const _plantilla = {
                                                                nombre: _reportegenerado.nombre,
                                                                destino_iddestino: iddestino
                                                            };
                                                            _plantilla.created_by = auth_data.user.idsi_user;
        
                                                            Plantilla.insert( _plantilla, req.mysql, (error, data) => {
        
                                                                const idplantilla = data.result.insertId;
                                                                if (!error) {
                                                                    const params = {
                                                                        accion: 'Registro creado',
                                                                        itemId: idplantilla,
                                                                        created_by: auth_data.user.idsi_user,
                                                                        idsi_modulo: 24
                                                                    };
                                                                    ResponseService.createLog(req, params, () => {
                                                                        ResponseService.sendAlert(req, params, () => {
                        
                                                                            // CREAR PROCESOS RELACIONADOS
        
                                                                            async.waterfall([
                                                                            
                                                                                next2 => {
                                                                        
                                                                                    // catprocesosSelected
                                                                                    async.each(catprocesosSelected, (catproceso, nextIteration) => {
                                                                        
                                                                                        const _plantilla_catproceso = {
                                                                                            plantilla_idplantilla: idplantilla,
                                                                                            catproceso_idcatproceso: catproceso.idcatproceso
                                                                                        };
                                                                                        _plantilla_catproceso.created_by = auth_data.user.idsi_user;
                                                    
                                                                                        Plantilla_catproceso.insert( _plantilla_catproceso, req.mysql, (error, data) => {
                                                                                        
                                                                                            if (error) {
                                                                                                nextIteration(error);
        
                                                                                            } else {
        
                                                                                                var idplantilla_catproceso = data.result.insertId;
        
                                                                                                const params = {
                                                                                                    accion: 'Registro creado',
                                                                                                    itemId: idplantilla_catproceso,
                                                                                                    created_by: auth_data.user.idsi_user,
                                                                                                    idsi_modulo: 25
                                                                                                };
                                                                                                ResponseService.createLog(req, params, () => {
                                                                                                    ResponseService.sendAlert(req, params, () => {
                                                                                                        
                                                                                                        console.log('Plantilla Proceso creada', data);
                                                                                                        nextIteration();
                                                                                                    });
                                                                                                });
        
                                                                                            }
        
                                                                                        });
        
                                                                                    }, (error) => error ? next2(error) : next2(null, data ) );
                                                                                },
                                                                                (data, next2) => {
                                                                        
                                                                                    // subcatprocesosSelected
                                                                                    async.each(subcatproceso, (subcatproceso, nextIteration) => {
                                                                        
                                                                                        const _plantilla_subcatproceso = {
                                                                                            plantilla_idplantilla: idplantilla,
                                                                                            subcatproceso_idsubcatproceso: subcatproceso.idsubcatproceso,
                                                                                            col: subcatproceso.cols
                                                                                        };
                                                                                        _plantilla_subcatproceso.created_by = auth_data.user.idsi_user;
                                                    
                                                                                        Plantilla_subcatproceso.insert( _plantilla_subcatproceso, req.mysql, (error, data) => {
                                                                                        
                                                                                            if (error) {
                                                                                                nextIteration(error);
        
                                                                                            } else {
        
                                                                                                var idplantilla_subcatproceso = data.result.insertId;
        
                                                                                                const params = {
                                                                                                    accion: 'Registro creado',
                                                                                                    itemId: idplantilla_subcatproceso,
                                                                                                    created_by: auth_data.user.idsi_user,
                                                                                                    idsi_modulo: 26
                                                                                                };
                                                                                                ResponseService.createLog(req, params, () => {
                                                                                                    ResponseService.sendAlert(req, params, () => {
                                                                                                        
                                                                                                        console.log('Plantilla Sub Proceso creada', data);
                                                                                                        nextIteration();
                                                                                                    });
                                                                                                });
        
                                                                                            }
        
                                                                                        });
        
                                                                                    }, (error) => error ? next2(error) : next2(null, data ) );
                                                                                },
        
                                                                                (data, next2) => {
                                                                        
                                                                                    // subsubcatproceso
                                                                                    async.each(subsubcatproceso, (subsubcatproceso, nextIteration) => {
                                                                        
                                                                                        const _plantilla_subsubcatproceso = {
                                                                                            plantilla_idplantilla: idplantilla,
                                                                                            subsubcatproceso_idsubsubcatproceso: subsubcatproceso.idsubsubcatproceso,
                                                                                            col: subsubcatproceso.cols
                                                                                        };
                                                                                        _plantilla_subsubcatproceso.created_by = auth_data.user.idsi_user;
                                                    
                                                                                        Plantilla_subsubcatproceso.insert( _plantilla_subsubcatproceso, req.mysql, (error, data) => {
                                                                                        
                                                                                            if (error) {
                                                                                                nextIteration(error);
        
                                                                                            } else {
        
                                                                                                var idplantilla_subsubcatproceso = data.result.insertId;
        
                                                                                                const params = {
                                                                                                    accion: 'Registro creado',
                                                                                                    itemId: idplantilla_subsubcatproceso,
                                                                                                    created_by: auth_data.user.idsi_user,
                                                                                                    idsi_modulo: 27
                                                                                                };
                                                                                                ResponseService.createLog(req, params, () => {
                                                                                                    ResponseService.sendAlert(req, params, () => {
                                                                                                        
                                                                                                        console.log('Plantilla Sub Subproceso creada', data);
                                                                                                        nextIteration();
                                                                                                    });
                                                                                                });
        
                                                                                            }
        
                                                                                        });
        
                                                                                    }, (error) => error ? next2(error) : next2(null, data ) );
                                                                                }
        
                                                                            ],
                                                                            (error, result) => {
                                                                                if ( error ) {

                                                                                    console.error('Error creación plantilla cliente destino.' );
                                                                                    next(null, { success: false, result: result, message: 'Error creación Plantilla.' });

                                                                                } else {
                                                                                    console.log('Plantilla cliente destino creada.' );
                                                                                    next(null, { success: true, result: result, message: 'Plantilla creada.' });
                                                                                }
                                                                            });
        
                                                                        });
                                                                    });
        
                                                                } else {
                                                                    console.error('Hubo error al insertar plantilla.', error);
                                                                    next(null, { success: false, result: result, message: 'Error creación Plantilla.' });
                                                                }
                                                            });



                                                    
                                                        } else {

                                                            next(null, {});

                                                        }


                                                    }
                                                    ],
                                                    (error, result) => {
                                                        if ( error ) {
                                                            console.error('Error.', error);
                                                            // ENVIA RESPUESTA
                                                            /* return Reportegenerado.response(res, error, result); */
                                                        } else {  
                                                            console.log('Fin.' );
                                                            // ENVIA RESPUESTA
                                                            /* return Reportegenerado.response(res, error, result); */
                                                        }
                                                    });


                                            } else {
                                                console.error('Hubo error al insertar plantilla pdf.');
                                            }
                                        });

                                } else {

                                    // ENVIA RESPUESTA
                                    return Reportegenerado.response(res, error, data);
                                }
                            });
                        
                        }
                    });

                } else {
                    return Reportegenerado.response(res, error, permission);
                }

            });
        })(req, res, next);
    });

module.exports = router;
