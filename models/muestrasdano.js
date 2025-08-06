const Muestrasdano = {};

Muestrasdano.findByIdDano = (idDano, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT muestrasdano.*, _dano_iddano.iddano as dano_dano_iddano 
             FROM muestrasdano 
             INNER JOIN dano as _dano_iddano ON _dano_iddano.iddano = muestrasdano.dano_iddano 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = muestrasdano.created_by ` : ""} 
             WHERE muestrasdano.is_deleted = false 
                  AND muestrasdano.dano_iddano = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND muestrasdano.created_by = ?` : ""}`
        keys = [idDano];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Muestrasdano encontrad@' });
    });
};

Muestrasdano.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT muestrasdano.*, _dano_iddano.iddano as dano_dano_iddano 
             FROM muestrasdano 
             INNER JOIN dano as _dano_iddano ON _dano_iddano.iddano = muestrasdano.dano_iddano 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = muestrasdano.created_by ` : ""} 
             WHERE muestrasdano.is_deleted = false 
                  AND muestrasdano.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND muestrasdano.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Muestrasdano leíd@' });
    });
};

Muestrasdano.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT muestrasdano.*, _dano_iddano.iddano as dano_dano_iddano 
             FROM muestrasdano 
             INNER JOIN dano as _dano_iddano ON _dano_iddano.iddano = muestrasdano.dano_iddano 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = muestrasdano.created_by ` : ""} 
             WHERE muestrasdano.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND muestrasdano.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Muestrasdano leíd@' });
    });
};

Muestrasdano.findById = (idMuestrasdano, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT muestrasdano.*, _dano_iddano.iddano as dano_dano_iddano 
             FROM muestrasdano 
             INNER JOIN dano as _dano_iddano ON _dano_iddano.iddano = muestrasdano.dano_iddano 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = muestrasdano.created_by ` : ""} 
             WHERE muestrasdano.is_deleted = false 
                  AND idmuestrasdano = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND muestrasdano.created_by = ?` : ""}`
        keys = [idMuestrasdano];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Muestrasdano encontrad@' });
    });
};

Muestrasdano.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idmuestrasdano) AS count FROM muestrasdano`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Muestrasdano contabilizad@' });
    });
};

Muestrasdano.exist = (idMuestrasdano, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM muestrasdano WHERE idmuestrasdano = ?) AS exist`;
    keys = [idMuestrasdano];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Muestrasdano verificad@' });
    });
};

Muestrasdano.insert = (Muestrasdano, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO muestrasdano SET ?`;
    keys = [Muestrasdano];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Muestrasdano cread@' });
    });
};

Muestrasdano.update = (Muestrasdano, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE muestrasdano SET ? WHERE idmuestrasdano = ? AND created_by = ?`;
        keys = [Muestrasdano, Muestrasdano.idmuestrasdano, created_by];
    } else {
        query = `UPDATE muestrasdano SET ? WHERE idmuestrasdano = ?`;
        keys = [Muestrasdano, Muestrasdano.idmuestrasdano];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Muestrasdano actualizad@' });
    });
};

Muestrasdano.remove = (idmuestrasdano, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM muestrasdano WHERE idmuestrasdano = ? AND created_by = ?`;
        keys = [idmuestrasdano, created_by];
    } else {
        query = `DELETE FROM muestrasdano WHERE idmuestrasdano = ?`;
        keys = [idmuestrasdano];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Muestrasdano eliminad@' });
    });
};

Muestrasdano.logicRemove = (idmuestrasdano, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE muestrasdano SET is_deleted = 1 WHERE idmuestrasdano = ? AND created_by = ?`;
        keys = [idmuestrasdano, created_by];
    } else {
        query = `UPDATE muestrasdano SET is_deleted = 1 WHERE idmuestrasdano = ?`;
        keys = [idmuestrasdano];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Muestrasdano eliminad@' });
    });
};

Muestrasdano.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Muestrasdano;
