const Muestreolote = {};

Muestreolote.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT muestreolote.* 
             FROM muestreolote 
              
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = muestreolote.created_by ` : ""} 
             WHERE muestreolote.is_deleted = false 
                  AND muestreolote.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND muestreolote.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Muestreolote leíd@' });
    });
};

Muestreolote.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT muestreolote.* 
             FROM muestreolote 
              
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = muestreolote.created_by ` : ""} 
             WHERE muestreolote.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND muestreolote.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Muestreolote leíd@' });
    });
};

Muestreolote.findById = (idMuestreolote, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT muestreolote.*, 
        
            h.productor as huerta_productor, h.ggn as huerta_ggn, h.hue as huerta_hue, h.nombre as huerta_huerta_idhuerta,
            l.lote, l.fecha, l.kg, l.tipocorte, l.municipiolibre, l.destinosliberados, 
            _empresacorte_idempresacorte.nombre as empresacorte_empresacorte_idempresacorte , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca

            FROM muestreolote 

            INNER JOIN lote as l on l.muestreolote_idmuestreolote = muestreolote.idmuestreolote
            INNER JOIN huerta as h on h.idhuerta = l.huerta_idhuerta
            INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = l.materiaseca_idmateriaseca 
            INNER JOIN empresacorte as _empresacorte_idempresacorte ON _empresacorte_idempresacorte.idempresacorte = l.empresacorte_idempresacorte 

             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = muestreolote.created_by ` : ""} 
             WHERE muestreolote.is_deleted = false 
                  AND muestreolote.idmuestreolote = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND muestreolote.created_by = ?` : ""}`
        keys = [idMuestreolote];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Muestreolote encontrad@' });
    });
};

Muestreolote.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idmuestreolote) AS count FROM muestreolote`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Muestreolote contabilizad@' });
    });
};

Muestreolote.exist = (idMuestreolote, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM muestreolote WHERE idmuestreolote = ?) AS exist`;
    keys = [idMuestreolote];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Muestreolote verificad@' });
    });
};

Muestreolote.insert = (Muestreolote, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO muestreolote SET ?`;
    keys = [Muestreolote];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Muestreolote cread@' });
    });
};

Muestreolote.update = (Muestreolote, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE muestreolote SET ? WHERE idmuestreolote = ? AND created_by = ?`;
        keys = [Muestreolote, Muestreolote.idmuestreolote, created_by];
    } else {
        query = `UPDATE muestreolote SET ? WHERE idmuestreolote = ?`;
        keys = [Muestreolote, Muestreolote.idmuestreolote];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Muestreolote actualizad@' });
    });
};

Muestreolote.remove = (idmuestreolote, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM muestreolote WHERE idmuestreolote = ? AND created_by = ?`;
        keys = [idmuestreolote, created_by];
    } else {
        query = `DELETE FROM muestreolote WHERE idmuestreolote = ?`;
        keys = [idmuestreolote];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Muestreolote eliminad@' });
    });
};

Muestreolote.logicRemove = (idmuestreolote, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE muestreolote SET is_deleted = 1 WHERE idmuestreolote = ? AND created_by = ?`;
        keys = [idmuestreolote, created_by];
    } else {
        query = `UPDATE muestreolote SET is_deleted = 1 WHERE idmuestreolote = ?`;
        keys = [idmuestreolote];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Muestreolote eliminad@' });
    });
};

Muestreolote.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Muestreolote;
