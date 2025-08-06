const async = require('async');



const Plantilla = {};


Plantilla.findByIdClienteIdDestino = (idCliente, idDestino, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];

    async.waterfall([
        next => {

            // PLANTILLA
            query = `SELECT plantilla.*, _cliente_idcliente.nombre as cliente_cliente_idcliente , _destino_iddestino.nombre as destino_destino_iddestino 
            FROM plantilla 
            INNER JOIN cliente as _cliente_idcliente ON _cliente_idcliente.idcliente = plantilla.cliente_idcliente INNER JOIN destino as _destino_iddestino ON _destino_iddestino.iddestino = plantilla.destino_iddestino 
            WHERE plantilla.is_deleted = false 
                    AND plantilla.cliente_idcliente = ? 
                    AND plantilla.destino_iddestino = ?
                    ORDER BY idplantilla DESC
                    LIMIT 0,1`
            keys = [idCliente, idDestino];

            connection.query(query, keys, (error, plantillas) => {
                error ? next(error) : next(null, plantillas);
            });
        },
        (plantillas, next) => {

            // PROCESOS
            async.each(plantillas, (plantilla, nextIteration) => {

                plantilla.proceso = [];
                query = `SELECT * 
                        FROM plantilla_catproceso
                        WHERE plantilla_catproceso.is_deleted = false
                        AND plantilla_idplantilla = ?`;
                keys = [plantilla.idplantilla];
                
                connection.query(query, keys, (error, procesos) => {
                    plantilla.proceso = procesos;
                    error ? nextIteration(error) : nextIteration();
                });
            }, (error) => error ? next(error) : next(null, plantillas ) );
        },
        (plantillas, next) => {

            // SUBPROCESOS
            async.each(plantillas, (plantilla, nextIteration) => {

                plantilla.subproceso = [];
                query = `SELECT * 
                        FROM plantilla_subcatproceso
                        WHERE plantilla_subcatproceso.is_deleted = false
                        AND plantilla_idplantilla = ?`;
                keys = [plantilla.idplantilla];
                
                connection.query(query, keys, (error, subprocesos) => {
                    plantilla.subproceso = subprocesos;
                    error ? nextIteration(error) : nextIteration();
                });
            }, (error) => error ? next(error) : next(null, plantillas ) );
        },
        (plantillas, next) => {

            // SUBSUBPROCESOS
            async.each(plantillas, (plantilla, nextIteration) => {

                plantilla.subsubproceso = [];
                query = `SELECT * 
                        FROM plantilla_subsubcatproceso
                        WHERE plantilla_subsubcatproceso.is_deleted = false
                        AND plantilla_idplantilla = ?`;
                keys = [plantilla.idplantilla];
                
                connection.query(query, keys, (error, subsubprocesos) => {
                    plantilla.subsubproceso = subsubprocesos;
                    error ? nextIteration(error) : nextIteration();
                });
            }, (error) => error ? next(error) : next(null, plantillas ) );
        }
    ],
    (error, result) => {
        if ( error )
            return next(null, { success: false, result: result, message: 'Error lectura de plantillas para reporte calidad.' });
        else {
            return next(null, { success: true, result: result, message: 'Información de plantillas para reporte calidad encontrada.' });
        }
    });

};




Plantilla.findByIdDestino = (idDestino, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];

    async.waterfall([
        next => {

            // PLANTILLA
            query = `SELECT plantilla.*, _destino_iddestino.nombre as destino_destino_iddestino 
            FROM plantilla 
            INNER JOIN destino as _destino_iddestino ON _destino_iddestino.iddestino = plantilla.destino_iddestino 
            WHERE plantilla.is_deleted = false 
                    AND plantilla.cliente_idcliente IS NULL
                    AND plantilla.destino_iddestino = ?
                    ORDER BY idplantilla DESC
                    LIMIT 0,1`
            keys = [idDestino];

            connection.query(query, keys, (error, plantillas) => {
                error ? next(error) : next(null, plantillas);
            });
        },
        (plantillas, next) => {

            // PROCESOS
            async.each(plantillas, (plantilla, nextIteration) => {

                plantilla.proceso = [];
                query = `SELECT * 
                        FROM plantilla_catproceso
                        WHERE plantilla_catproceso.is_deleted = false
                        AND plantilla_idplantilla = ?`;
                keys = [plantilla.idplantilla];
                
                connection.query(query, keys, (error, procesos) => {
                    plantilla.proceso = procesos;
                    error ? nextIteration(error) : nextIteration();
                });
            }, (error) => error ? next(error) : next(null, plantillas ) );
        },
        (plantillas, next) => {

            // SUBPROCESOS
            async.each(plantillas, (plantilla, nextIteration) => {

                plantilla.subproceso = [];
                query = `SELECT * 
                        FROM plantilla_subcatproceso
                        WHERE plantilla_subcatproceso.is_deleted = false
                        AND plantilla_idplantilla = ?`;
                keys = [plantilla.idplantilla];
                
                connection.query(query, keys, (error, subprocesos) => {
                    plantilla.subproceso = subprocesos;
                    error ? nextIteration(error) : nextIteration();
                });
            }, (error) => error ? next(error) : next(null, plantillas ) );
        },
        (plantillas, next) => {

            // SUBSUBPROCESOS
            async.each(plantillas, (plantilla, nextIteration) => {

                plantilla.subsubproceso = [];
                query = `SELECT * 
                        FROM plantilla_subsubcatproceso
                        WHERE plantilla_subsubcatproceso.is_deleted = false
                        AND plantilla_idplantilla = ?`;
                keys = [plantilla.idplantilla];
                
                connection.query(query, keys, (error, subsubprocesos) => {
                    plantilla.subsubproceso = subsubprocesos;
                    error ? nextIteration(error) : nextIteration();
                });
            }, (error) => error ? next(error) : next(null, plantillas ) );
        }
    ],
    (error, result) => {
        if ( error )
            return next(null, { success: false, result: result, message: 'Error lectura de plantillas destino para reporte calidad.' });
        else {
            return next(null, { success: true, result: result, message: 'Información de plantillas destino para reporte calidad encontrada.' });
        }
    });

};



Plantilla.findByIdCliente = (idCliente, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla.*, _cliente_idcliente.nombre as cliente_cliente_idcliente , _destino_iddestino.nombre as destino_destino_iddestino 
             FROM plantilla 
             INNER JOIN cliente as _cliente_idcliente ON _cliente_idcliente.idcliente = plantilla.cliente_idcliente INNER JOIN destino as _destino_iddestino ON _destino_iddestino.iddestino = plantilla.destino_iddestino 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla.created_by ` : ""} 
             WHERE plantilla.is_deleted = false 
                  AND plantilla.cliente_idcliente = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla.created_by = ?` : ""}`
        keys = [idCliente];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla encontrad@' });
    });
};

Plantilla.findByIdDestino_ = (idDestino, user, only_own, connection, next) => {

    console.log('idDestino', idDestino);
    console.log('user', user);

    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla.*, _destino_iddestino.nombre as destino_destino_iddestino 
             FROM plantilla 
             INNER JOIN destino as _destino_iddestino ON _destino_iddestino.iddestino = plantilla.destino_iddestino 
              
             WHERE plantilla.is_deleted = false 
                  AND plantilla.destino_iddestino = ? 
                  AND plantilla.cliente_idcliente IS NULL
                  ORDER BY idplantilla DESC
                  LIMIT 0,1`
        keys = [idDestino];

    connection.query(query, keys, (error, result) => {

        console.error('error', error);
        console.log('result', result);
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla encontrad@' });
    });
};

Plantilla.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla.*, _cliente_idcliente.nombre as cliente_cliente_idcliente , _destino_iddestino.nombre as destino_destino_iddestino 
             FROM plantilla 
             INNER JOIN cliente as _cliente_idcliente ON _cliente_idcliente.idcliente = plantilla.cliente_idcliente INNER JOIN destino as _destino_iddestino ON _destino_iddestino.iddestino = plantilla.destino_iddestino 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla.created_by ` : ""} 
             WHERE plantilla.is_deleted = false 
                  AND plantilla.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla leíd@' });
    });
};

Plantilla.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla.*, _cliente_idcliente.nombre as cliente_cliente_idcliente , _destino_iddestino.nombre as destino_destino_iddestino 
             FROM plantilla 
             INNER JOIN cliente as _cliente_idcliente ON _cliente_idcliente.idcliente = plantilla.cliente_idcliente INNER JOIN destino as _destino_iddestino ON _destino_iddestino.iddestino = plantilla.destino_iddestino 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla.created_by ` : ""} 
             WHERE plantilla.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla leíd@' });
    });
};

Plantilla.findById = (idPlantilla, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla.*, _cliente_idcliente.nombre as cliente_cliente_idcliente , _destino_iddestino.nombre as destino_destino_iddestino 
             FROM plantilla 
             INNER JOIN cliente as _cliente_idcliente ON _cliente_idcliente.idcliente = plantilla.cliente_idcliente INNER JOIN destino as _destino_iddestino ON _destino_iddestino.iddestino = plantilla.destino_iddestino 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla.created_by ` : ""} 
             WHERE plantilla.is_deleted = false 
                  AND idplantilla = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla.created_by = ?` : ""}`
        keys = [idPlantilla];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla encontrad@' });
    });
};

Plantilla.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idplantilla) AS count FROM plantilla`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla contabilizad@' });
    });
};

Plantilla.exist = (idPlantilla, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM plantilla WHERE idplantilla = ?) AS exist`;
    keys = [idPlantilla];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla verificad@' });
    });
};

Plantilla.insert = (Plantilla, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO plantilla SET ?`;
    keys = [Plantilla];

    connection.query(query, keys, (error, result) => {
        if ( error ) {
            // WARNING: To take effect, user table must have the field as unique column
            /* if (error.code === 'ER_DUP_ENTRY') {
                return next( null, {
                    success: false,
                    error: error,
                    message: 'Plantilla Cliente-Destino ya fue creada.'
                });
            } else */
                return next({ success: false, error: error, message: 'Plantilla Cliente-Destino ya fue creada.' });
        } else {
            return next(null, { success: true, result: result, message: 'Plantilla creada' });
        }
    });
};

Plantilla.update = (Plantilla, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE plantilla SET ? WHERE idplantilla = ? AND created_by = ?`;
        keys = [Plantilla, Plantilla.idplantilla, created_by];
    } else {
        query = `UPDATE plantilla SET ? WHERE idplantilla = ?`;
        keys = [Plantilla, Plantilla.idplantilla];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla actualizad@' });
    });
};

Plantilla.remove = (idplantilla, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM plantilla WHERE idplantilla = ? AND created_by = ?`;
        keys = [idplantilla, created_by];
    } else {
        query = `DELETE FROM plantilla WHERE idplantilla = ?`;
        keys = [idplantilla];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla eliminad@' });
    });
};

Plantilla.logicRemove = (idplantilla, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE plantilla SET is_deleted = 1 WHERE idplantilla = ? AND created_by = ?`;
        keys = [idplantilla, created_by];
    } else {
        query = `UPDATE plantilla SET is_deleted = 1 WHERE idplantilla = ?`;
        keys = [idplantilla];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla eliminad@' });
    });
};

Plantilla.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Plantilla;
