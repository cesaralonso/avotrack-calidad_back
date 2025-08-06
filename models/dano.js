const async = require('async');


const Dano = {};

Dano.findByIdPedidolote = (idPedidolote, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];

    async.waterfall([
        next => {
            // DAÑO
            query = `SELECT dano.*, _lote.lote as pedidolote_pedidolote_idpedidolote, 
                    h.productor as huerta_productor, h.ggn as huerta_ggn, h.hue as huerta_hue, h.nombre as huerta_huerta_idhuerta,
                    _lote.lote, _lote.fecha, _lote.kg, _lote.tipocorte, _lote.municipiolibre, _lote.destinosliberados,
                    _empresacorte_idempresacorte.nombre as empresacorte_empresacorte_idempresacorte , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca
                    FROM dano 
                    INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = dano.pedidolote_idpedidolote 
                    INNER JOIN lote as _lote ON _lote.idlote = _pedidolote_idpedidolote.lote_idlote 
                    INNER JOIN huerta as h on h.idhuerta = _lote.huerta_idhuerta 
                    INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = _lote.materiaseca_idmateriaseca 
                    INNER JOIN empresacorte as _empresacorte_idempresacorte ON _empresacorte_idempresacorte.idempresacorte = _lote.empresacorte_idempresacorte 
                    WHERE dano.is_deleted = false 
                    AND dano.pedidolote_idpedidolote = ?`
        keys = [idPedidolote];

            connection.query(query, keys, (error, danos) => {
                error ? next(error) : next(null, danos);
            });
        },
        (danos, next) => {

            // muestrasdano
            async.each(danos, (dano, nextIteration) => {
                dano.muestrasdano = [];
                query = `SELECT *
                FROM muestrasdano 
                WHERE muestrasdano.dano_iddano = ?
                AND muestrasdano.is_deleted = false
                ORDER BY muestrasdano.numero`;
                keys = [dano.iddano];
                
                connection.query(query, keys, (error, muestrasdanos) => {
                    dano.muestrasdano = muestrasdanos;
                    if(error) {
                        nextIteration(error);
                    } else {
                        nextIteration();
                    }
                });
            }, (error) => error ? next(error) : next(null, danos ) );
        }
    ],
    (error, result) => {
        console.log('dano result', result);
        console.error('dano error', error);
        if ( error )
            return next(null, { success: false, result: result, message: 'Error lectura de daño para reporte.' });
        else {
            return next(null, { success: true, result: result, message: 'Información de daño para reporte.' });
        }
    });

    /* 
    query = `SELECT dano.*, _lote.lote as pedidolote_pedidolote_idpedidolote, 

            h.productor as huerta_productor, h.ggn as huerta_ggn, h.hue as huerta_hue, h.nombre as huerta_huerta_idhuerta,
            _lote.lote, _lote.fecha, _lote.kg, _lote.tipocorte, _lote.municipiolibre, _lote.destinosliberados,
            _empresacorte_idempresacorte.nombre as empresacorte_empresacorte_idempresacorte , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca

            FROM dano 
            INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = dano.pedidolote_idpedidolote 
            INNER JOIN lote as _lote ON _lote.idlote = _pedidolote_idpedidolote.lote_idlote 
            INNER JOIN huerta as h on h.idhuerta = _lote.huerta_idhuerta 
            INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = _lote.materiaseca_idmateriaseca 
            INNER JOIN empresacorte as _empresacorte_idempresacorte ON _empresacorte_idempresacorte.idempresacorte = _lote.empresacorte_idempresacorte 

             WHERE dano.is_deleted = false 
                  AND dano.pedidolote_idpedidolote = ?`
        keys = [idPedidolote];

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Dano encontrad@' });
    }); */
};

Dano.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT dano.*, _lote.lote as pedidolote_pedidolote_idpedidolote 
             FROM dano 
             INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = dano.pedidolote_idpedidolote 
             INNER JOIN lote as _lote ON _lote.idlote = _pedidolote_idpedidolote.lote_idlote 
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = dano.created_by ` : ""} 
             WHERE dano.is_deleted = false 
                  AND dano.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND dano.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Dano leíd@' });
    });
};

Dano.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT dano.*, _lote.lote as pedidolote_pedidolote_idpedidolote 
             FROM dano 
             INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = dano.pedidolote_idpedidolote 
             INNER JOIN lote as _lote ON _lote.idlote = _pedidolote_idpedidolote.lote_idlote 
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = dano.created_by ` : ""} 
             WHERE dano.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND dano.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Dano leíd@' });
    });
};

Dano.findById = (idDano, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT dano.*, _lote.lote as pedidolote_pedidolote_idpedidolote 
             FROM dano 
             INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = dano.pedidolote_idpedidolote 
             INNER JOIN lote as _lote ON _lote.idlote = _pedidolote_idpedidolote.lote_idlote 
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = dano.created_by ` : ""} 
             WHERE dano.is_deleted = false 
                  AND iddano = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND dano.created_by = ?` : ""}`
        keys = [idDano];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Dano encontrad@' });
    });
};

Dano.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(iddano) AS count FROM dano`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Dano contabilizad@' });
    });
};

Dano.exist = (idDano, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM dano WHERE iddano = ?) AS exist`;
    keys = [idDano];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Dano verificad@' });
    });
};

Dano.insert = (Dano, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO dano SET ?`;
    keys = [Dano];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Dano cread@' });
    });
};

Dano.update = (Dano, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE dano SET ? WHERE iddano = ? AND created_by = ?`;
        keys = [Dano, Dano.iddano, created_by];
    } else {
        query = `UPDATE dano SET ? WHERE iddano = ?`;
        keys = [Dano, Dano.iddano];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Dano actualizad@' });
    });
};

Dano.remove = (iddano, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM dano WHERE iddano = ? AND created_by = ?`;
        keys = [iddano, created_by];
    } else {
        query = `DELETE FROM dano WHERE iddano = ?`;
        keys = [iddano];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Dano eliminad@' });
    });
};

Dano.logicRemove = (iddano, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE dano SET is_deleted = 1 WHERE iddano = ? AND created_by = ?`;
        keys = [iddano, created_by];
    } else {
        query = `UPDATE dano SET is_deleted = 1 WHERE iddano = ?`;
        keys = [iddano];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Dano eliminad@' });
    });
};

Dano.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Dano;
