const Materiaseca = {};

Materiaseca.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT materiaseca.* 
             FROM materiaseca 
              
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = materiaseca.created_by ` : ""} 
             WHERE materiaseca.is_deleted = false 
                  AND materiaseca.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND materiaseca.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Materiaseca leíd@' });
    });
};

Materiaseca.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT materiaseca.* 
             FROM materiaseca 
              
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = materiaseca.created_by ` : ""} 
             WHERE materiaseca.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND materiaseca.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Materiaseca leíd@' });
    });
};

Materiaseca.findByIdForRecepcionacopio = (idMateriaseca, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT materiaseca.*, materiaseca.ms as materiaseca_materiaseca_idmateriaseca,
            r.* 

            FROM materiaseca 

            INNER JOIN recepcionacopio as r on r.materiaseca_idmateriaseca = materiaseca.idmateriaseca

             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = materiaseca.created_by ` : ""} 
             WHERE materiaseca.is_deleted = false 
                  AND materiaseca.idmateriaseca = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND materiaseca.created_by = ?` : ""}`
        keys = [idMateriaseca];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Materiaseca encontrad@' });
    });
};

Materiaseca.findById = (idMateriaseca, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT materiaseca.*, materiaseca.ms as materiaseca_materiaseca_idmateriaseca, 
             
            h.productor as huerta_productor, h.ggn as huerta_ggn, h.hue as huerta_hue, h.nombre as huerta_huerta_idhuerta,
            l.lote, l.fecha, l.kg, l.tipocorte, l.municipiolibre, l.destinosliberados, 
            _empresacorte_idempresacorte.nombre as empresacorte_empresacorte_idempresacorte
            FROM materiaseca 

            INNER JOIN lote as l on l.materiaseca_idmateriaseca = materiaseca.idmateriaseca
            INNER JOIN huerta as h on h.idhuerta = l.huerta_idhuerta
            INNER JOIN empresacorte as _empresacorte_idempresacorte ON _empresacorte_idempresacorte.idempresacorte = l.empresacorte_idempresacorte 

             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = materiaseca.created_by ` : ""} 
             WHERE materiaseca.is_deleted = false 
                  AND materiaseca.idmateriaseca = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND materiaseca.created_by = ?` : ""}`
        keys = [idMateriaseca];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Materiaseca encontrad@' });
    });
};

Materiaseca.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idmateriaseca) AS count FROM materiaseca`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Materiaseca contabilizad@' });
    });
};

Materiaseca.exist = (idMateriaseca, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM materiaseca WHERE idmateriaseca = ?) AS exist`;
    keys = [idMateriaseca];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Materiaseca verificad@' });
    });
};

Materiaseca.insert = (Materiaseca, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO materiaseca SET ?`;
    keys = [Materiaseca];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Materiaseca cread@' });
    });
};

Materiaseca.update = (Materiaseca, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE materiaseca SET ? WHERE idmateriaseca = ? AND created_by = ?`;
        keys = [Materiaseca, Materiaseca.idmateriaseca, created_by];
    } else {
        query = `UPDATE materiaseca SET ? WHERE idmateriaseca = ?`;
        keys = [Materiaseca, Materiaseca.idmateriaseca];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Materiaseca actualizad@' });
    });
};

Materiaseca.remove = (idmateriaseca, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM materiaseca WHERE idmateriaseca = ? AND created_by = ?`;
        keys = [idmateriaseca, created_by];
    } else {
        query = `DELETE FROM materiaseca WHERE idmateriaseca = ?`;
        keys = [idmateriaseca];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Materiaseca eliminad@' });
    });
};

Materiaseca.logicRemove = (idmateriaseca, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE materiaseca SET is_deleted = 1 WHERE idmateriaseca = ? AND created_by = ?`;
        keys = [idmateriaseca, created_by];
    } else {
        query = `UPDATE materiaseca SET is_deleted = 1 WHERE idmateriaseca = ?`;
        keys = [idmateriaseca];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Materiaseca eliminad@' });
    });
};

Materiaseca.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Materiaseca;
