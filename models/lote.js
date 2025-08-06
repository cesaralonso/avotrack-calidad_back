const async = require('async');


const Lote = {};

Lote.findByIdEmpresacorte = (idEmpresacorte, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT lote.*, _huerta_idhuerta.productor as huerta_productor, _huerta_idhuerta.hue as huerta_hue, _huerta_idhuerta.nombre as huerta_huerta_idhuerta , _empresacorte_idempresacorte.nombre as empresacorte_empresacorte_idempresacorte , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca , _muestreolote_idmuestreolote.idmuestreolote as muestreolote_muestreolote_idmuestreolote 
             FROM lote 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = lote.huerta_idhuerta INNER JOIN empresacorte as _empresacorte_idempresacorte ON _empresacorte_idempresacorte.idempresacorte = lote.empresacorte_idempresacorte INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = lote.materiaseca_idmateriaseca INNER JOIN muestreolote as _muestreolote_idmuestreolote ON _muestreolote_idmuestreolote.idmuestreolote = lote.muestreolote_idmuestreolote 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = lote.created_by ` : ""} 
             WHERE lote.is_deleted = false 
                  AND lote.empresacorte_idempresacorte = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND lote.created_by = ?` : ""}`
        keys = [idEmpresacorte];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Lote encontrad@' });
    });
};

Lote.findByIdHuerta = (idHuerta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT lote.*, _huerta_idhuerta.productor as huerta_productor, _huerta_idhuerta.hue as huerta_hue, _huerta_idhuerta.nombre as huerta_huerta_idhuerta , _empresacorte_idempresacorte.nombre as empresacorte_empresacorte_idempresacorte , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca , _muestreolote_idmuestreolote.idmuestreolote as muestreolote_muestreolote_idmuestreolote 
             FROM lote 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = lote.huerta_idhuerta INNER JOIN empresacorte as _empresacorte_idempresacorte ON _empresacorte_idempresacorte.idempresacorte = lote.empresacorte_idempresacorte INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = lote.materiaseca_idmateriaseca INNER JOIN muestreolote as _muestreolote_idmuestreolote ON _muestreolote_idmuestreolote.idmuestreolote = lote.muestreolote_idmuestreolote 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = lote.created_by ` : ""} 
             WHERE lote.is_deleted = false 
                  AND lote.huerta_idhuerta = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND lote.created_by = ?` : ""}`
        keys = [idHuerta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Lote encontrad@' });
    });
};

Lote.findByIdMateriaseca = (idMateriaseca, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT lote.*, _huerta_idhuerta.productor as huerta_productor, _huerta_idhuerta.hue as huerta_hue, _huerta_idhuerta.nombre as huerta_huerta_idhuerta , _empresacorte_idempresacorte.nombre as empresacorte_empresacorte_idempresacorte , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca , _muestreolote_idmuestreolote.idmuestreolote as muestreolote_muestreolote_idmuestreolote 
             FROM lote 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = lote.huerta_idhuerta INNER JOIN empresacorte as _empresacorte_idempresacorte ON _empresacorte_idempresacorte.idempresacorte = lote.empresacorte_idempresacorte INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = lote.materiaseca_idmateriaseca INNER JOIN muestreolote as _muestreolote_idmuestreolote ON _muestreolote_idmuestreolote.idmuestreolote = lote.muestreolote_idmuestreolote 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = lote.created_by ` : ""} 
             WHERE lote.is_deleted = false 
                  AND lote.materiaseca_idmateriaseca = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND lote.created_by = ?` : ""}`
        keys = [idMateriaseca];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Lote encontrad@' });
    });
};

Lote.findByIdMuestreolote = (idMuestreolote, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT lote.*, _huerta_idhuerta.productor as huerta_productor, _huerta_idhuerta.hue as huerta_hue, _huerta_idhuerta.nombre as huerta_huerta_idhuerta , _empresacorte_idempresacorte.nombre as empresacorte_empresacorte_idempresacorte , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca , _muestreolote_idmuestreolote.idmuestreolote as muestreolote_muestreolote_idmuestreolote 
             FROM lote 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = lote.huerta_idhuerta INNER JOIN empresacorte as _empresacorte_idempresacorte ON _empresacorte_idempresacorte.idempresacorte = lote.empresacorte_idempresacorte INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = lote.materiaseca_idmateriaseca INNER JOIN muestreolote as _muestreolote_idmuestreolote ON _muestreolote_idmuestreolote.idmuestreolote = lote.muestreolote_idmuestreolote 
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = lote.created_by ` : ""} 
             WHERE lote.is_deleted = false 
                  AND lote.muestreolote_idmuestreolote = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND lote.created_by = ?` : ""}`
        keys = [idMuestreolote];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Lote encontrad@' });
    });
};

Lote.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT lote.*, _huerta_idhuerta.productor as huerta_productor, _huerta_idhuerta.hue as huerta_hue, _huerta_idhuerta.nombre as huerta_huerta_idhuerta , _empresacorte_idempresacorte.nombre as empresacorte_empresacorte_idempresacorte , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca , _muestreolote_idmuestreolote.idmuestreolote as muestreolote_muestreolote_idmuestreolote 
             FROM lote 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = lote.huerta_idhuerta INNER JOIN empresacorte as _empresacorte_idempresacorte ON _empresacorte_idempresacorte.idempresacorte = lote.empresacorte_idempresacorte INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = lote.materiaseca_idmateriaseca INNER JOIN muestreolote as _muestreolote_idmuestreolote ON _muestreolote_idmuestreolote.idmuestreolote = lote.muestreolote_idmuestreolote 

             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = lote.created_by ` : ""} 
             WHERE lote.is_deleted = false 
                  AND lote.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND lote.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Lote leíd@' });
    });
};

Lote.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT lote.*, _huerta_idhuerta.productor as huerta_productor, _huerta_idhuerta.hue as huerta_hue, _huerta_idhuerta.nombre as huerta_huerta_idhuerta , _empresacorte_idempresacorte.nombre as empresacorte_empresacorte_idempresacorte , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca , _muestreolote_idmuestreolote.idmuestreolote as muestreolote_muestreolote_idmuestreolote,
            _materiaseca_idmateriaseca.*, _muestreolote_idmuestreolote.*
             FROM lote 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = lote.huerta_idhuerta 
             INNER JOIN empresacorte as _empresacorte_idempresacorte ON _empresacorte_idempresacorte.idempresacorte = lote.empresacorte_idempresacorte 
             INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = lote.materiaseca_idmateriaseca 
             INNER JOIN muestreolote as _muestreolote_idmuestreolote ON _muestreolote_idmuestreolote.idmuestreolote = lote.muestreolote_idmuestreolote 
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = lote.created_by ` : ""} 
             WHERE lote.is_deleted = false
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND lote.created_by = ?` : ""}
                  
                  ORDER BY lote.idlote DESC`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Lote leíd@' });
    });
};

Lote.findExceptoPedidoAsignados = (idpedido, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT lote.*, _huerta_idhuerta.productor as huerta_productor, _huerta_idhuerta.hue as huerta_hue, _huerta_idhuerta.nombre as huerta_huerta_idhuerta , _empresacorte_idempresacorte.nombre as empresacorte_empresacorte_idempresacorte , 
                ms.ms as materiaseca_materiaseca_idmateriaseca , ml.idmuestreolote as muestreolote_muestreolote_idmuestreolote, pl.idpedidolote, pl.pedido_idpedido, pl.lote_idlote,
             ms.*, ml.*
             FROM lote 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = lote.huerta_idhuerta 
             INNER JOIN empresacorte as _empresacorte_idempresacorte ON _empresacorte_idempresacorte.idempresacorte = lote.empresacorte_idempresacorte 
             INNER JOIN pedidolote as pl ON pl.lote_idlote = lote.idlote
             INNER JOIN materiaseca as ms ON ms.idmateriaseca = lote.materiaseca_idmateriaseca
             INNER JOIN muestreolote as ml ON ml.idmuestreolote = lote.muestreolote_idmuestreolote

             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = lote.created_by ` : ""} 
             WHERE lote.is_deleted = false 
                    AND pl.is_deleted = false
                    AND pl.pedido_idpedido != ?
                    HAVING lote.idlote != pl.lote_idlote
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND lote.created_by = ?` : ""}`
        keys = [idpedido];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
console.log('query', query);
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Lote encontrad@' });
    });
};

Lote.findByIdPedido = (idpedido, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];

    async.waterfall([
        next => {

            // LOTES ASIGNADOS
            query = `SELECT lote.*, _huerta_idhuerta.productor as huerta_productor, _huerta_idhuerta.hue as huerta_hue, _huerta_idhuerta.nombre as huerta_huerta_idhuerta , _empresacorte_idempresacorte.nombre as empresacorte_empresacorte_idempresacorte ,
            ms.ms as materiaseca_materiaseca_idmateriaseca , ml.idmuestreolote as muestreolote_muestreolote_idmuestreolote, pl.idpedidolote, pl.pedido_idpedido,
            ms.*, ml.*
            FROM lote 
            INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = lote.huerta_idhuerta 
            INNER JOIN empresacorte as _empresacorte_idempresacorte ON _empresacorte_idempresacorte.idempresacorte = lote.empresacorte_idempresacorte
            
            INNER JOIN pedidolote as pl ON pl.lote_idlote = lote.idlote
            INNER JOIN materiaseca as ms ON ms.idmateriaseca = lote.materiaseca_idmateriaseca
            INNER JOIN muestreolote as ml ON ml.idmuestreolote = lote.muestreolote_idmuestreolote
            WHERE lote.is_deleted = false 
                    AND pl.is_deleted = false
                    AND pl.pedido_idpedido = ?
                  
                    ORDER BY lote.idlote ASC`
            keys = [idpedido];

            connection.query(query, keys, (error, lotes) => {
                error ? next(error) : next(null, lotes);
            });
        },
        (lotes, next) => {

            // DOCUMENTOS
            async.each(lotes, (lote, nextIteration) => {

                lote.documento = [];
                query = `SELECT documento.*, l.lote as lote_lote_idlote
                FROM documento 
                INNER JOIN lote as l ON l.idlote = documento.lote_idlote
                WHERE documento.lote_idlote = ?
                AND documento.is_deleted = false`;
                keys = [lote.idlote];
                
                connection.query(query, keys, (error, documentos) => {
                    lote.documento = documentos;
                    error ? nextIteration(error) : nextIteration();
                });
            }, (error) => error ? next(error) : next(null, lotes ) );
        },
        (lotes, next) => {

            // monitoreopeso
            async.each(lotes, (lote, nextIteration) => {

                lote.monitoreopeso = [];
                query = `SELECT monitoreopeso.*, l.lote as pedidolote_pedidolote_idpedidolote
                        FROM monitoreopeso 
                        INNER JOIN pedidolote as pl on pl.idpedidolote = monitoreopeso.pedidolote_idpedidolote
                        INNER JOIN lote as l on l.idlote = pl.lote_idlote
                        WHERE monitoreopeso.pedidolote_idpedidolote = ?
                        AND monitoreopeso.is_deleted = false
                        ORDER BY numero
                        `;
                keys = [lote.idpedidolote];
                
                connection.query(query, keys, (error, monitoreopesos) => {
                    lote.monitoreopeso = monitoreopesos;
                    error ? nextIteration(error) : nextIteration();
                });
            }, (error) => error ? next(error) : next(null, lotes ) );
        },
        (lotes, next) => {

            // dano
            async.each(lotes, (lote, nextIteration) => {
                lote.dano = [];
                query = `SELECT *, l.lote as pedidolote_pedidolote_idpedidolote
                        FROM dano
                        INNER JOIN pedidolote as pl on pl.idpedidolote = dano.pedidolote_idpedidolote
                        INNER JOIN lote as l on l.idlote = pl.lote_idlote
                        WHERE dano.pedidolote_idpedidolote = ?
                        AND dano.is_deleted = false
                        `;
                keys = [lote.idpedidolote];
                
                connection.query(query, keys, (error, danos) => {
                    lote.dano = danos;

                    if(error) {
                        nextIteration(error);
                    } else {

                        if (lote.dano[0]) {
                            // MUESTRAS DAÑO
                            query = `SELECT *
                            FROM muestrasdano 
                            WHERE muestrasdano.dano_iddano = ?
                            AND muestrasdano.is_deleted = false
                            ORDER BY muestrasdano.numero`
                            keys = [lote.dano[0].iddano];

                            connection.query(query, keys, (error, muestrasdano) => {
                                lote.dano[0].muestrasdano = muestrasdano;

                                error ? nextIteration(error) : nextIteration(null, muestrasdano);
                            });
                        } else {
                            nextIteration();
                        }

                    }
                });
            }, (error) => error ? next(error) : next(null, lotes ) );
        }
    ],
    (error, result) => {
        if ( error )
            return next(null, { success: false, result: result, message: 'Error lectura de lotes para reporte calidad.' });
        else {
            return next(null, { success: true, result: result, message: 'Información de lotes para reporte calidad encontrada.' });
        }
    });
};

Lote.findById = (idLote, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT lote.*, _huerta_idhuerta.productor as huerta_productor, _huerta_idhuerta.hue as huerta_hue, _huerta_idhuerta.nombre as huerta_huerta_idhuerta , _empresacorte_idempresacorte.nombre as empresacorte_empresacorte_idempresacorte , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca , _muestreolote_idmuestreolote.idmuestreolote as muestreolote_muestreolote_idmuestreolote 
             FROM lote 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = lote.huerta_idhuerta INNER JOIN empresacorte as _empresacorte_idempresacorte ON _empresacorte_idempresacorte.idempresacorte = lote.empresacorte_idempresacorte INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = lote.materiaseca_idmateriaseca INNER JOIN muestreolote as _muestreolote_idmuestreolote ON _muestreolote_idmuestreolote.idmuestreolote = lote.muestreolote_idmuestreolote 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = lote.created_by ` : ""} 
             WHERE lote.is_deleted = false 
                  AND idlote = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND lote.created_by = ?` : ""}`
        keys = [idLote];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Lote encontrad@' });
    });
};

Lote.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idlote) AS count FROM lote`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Lote contabilizad@' });
    });
};

Lote.exist = (idLote, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM lote WHERE idlote = ?) AS exist`;
    keys = [idLote];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Lote verificad@' });
    });
};

Lote.insert = (Lote, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO lote SET ?`;
    keys = [Lote];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Lote cread@' });
    });
};

Lote.update = (Lote, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE lote SET ? WHERE idlote = ? AND created_by = ?`;
        keys = [Lote, Lote.idlote, created_by];
    } else {
        query = `UPDATE lote SET ? WHERE idlote = ?`;
        keys = [Lote, Lote.idlote];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Lote actualizad@' });
    });
};

Lote.remove = (idlote, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM lote WHERE idlote = ? AND created_by = ?`;
        keys = [idlote, created_by];
    } else {
        query = `DELETE FROM lote WHERE idlote = ?`;
        keys = [idlote];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Lote eliminad@' });
    });
};

Lote.logicRemove = (idlote, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE lote SET is_deleted = 1 WHERE idlote = ? AND created_by = ?`;
        keys = [idlote, created_by];
    } else {
        query = `UPDATE lote SET is_deleted = 1 WHERE idlote = ?`;
        keys = [idlote];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Lote eliminad@' });
    });
};

Lote.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Lote;
