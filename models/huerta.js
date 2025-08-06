const Huerta = {};

Huerta.findByIdMunicipio = (idMunicipio, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT huerta.*, _municipio_idmunicipio.nombre as municipio_municipio_idmunicipio 
             FROM huerta 
             INNER JOIN municipio as _municipio_idmunicipio ON _municipio_idmunicipio.idmunicipio = huerta.municipio_idmunicipio 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = huerta.created_by ` : ""} 
             WHERE huerta.is_deleted = false 
                  AND huerta.municipio_idmunicipio = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND huerta.created_by = ?` : ""}`
        keys = [idMunicipio];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Huerta encontrad@' });
    });
};

Huerta.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT huerta.*, _municipio_idmunicipio.nombre as municipio_municipio_idmunicipio 
             FROM huerta 
             INNER JOIN municipio as _municipio_idmunicipio ON _municipio_idmunicipio.idmunicipio = huerta.municipio_idmunicipio 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = huerta.created_by ` : ""} 
             WHERE huerta.is_deleted = false 
                  AND huerta.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND huerta.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Huerta leíd@' });
    });
};

Huerta.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT huerta.*, _municipio_idmunicipio.nombre as municipio_municipio_idmunicipio 
             FROM huerta 
             INNER JOIN municipio as _municipio_idmunicipio ON _municipio_idmunicipio.idmunicipio = huerta.municipio_idmunicipio 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = huerta.created_by ` : ""} 
             WHERE huerta.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND huerta.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Huerta leíd@' });
    });
};

Huerta.findById = (idHuerta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT huerta.*, _municipio_idmunicipio.nombre as municipio_municipio_idmunicipio 
             FROM huerta 
             INNER JOIN municipio as _municipio_idmunicipio ON _municipio_idmunicipio.idmunicipio = huerta.municipio_idmunicipio 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = huerta.created_by ` : ""} 
             WHERE huerta.is_deleted = false 
                  AND idhuerta = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND huerta.created_by = ?` : ""}`
        keys = [idHuerta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Huerta encontrad@' });
    });
};

Huerta.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idhuerta) AS count FROM huerta`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Huerta contabilizad@' });
    });
};

Huerta.exist = (idHuerta, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM huerta WHERE idhuerta = ?) AS exist`;
    keys = [idHuerta];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Huerta verificad@' });
    });
};

Huerta.insert = (Huerta, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO huerta SET ?`;
    keys = [Huerta];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Huerta cread@' });
    });
};

Huerta.update = (Huerta, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE huerta SET ? WHERE idhuerta = ? AND created_by = ?`;
        keys = [Huerta, Huerta.idhuerta, created_by];
    } else {
        query = `UPDATE huerta SET ? WHERE idhuerta = ?`;
        keys = [Huerta, Huerta.idhuerta];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Huerta actualizad@' });
    });
};

Huerta.remove = (idhuerta, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM huerta WHERE idhuerta = ? AND created_by = ?`;
        keys = [idhuerta, created_by];
    } else {
        query = `DELETE FROM huerta WHERE idhuerta = ?`;
        keys = [idhuerta];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Huerta eliminad@' });
    });
};

Huerta.logicRemove = (idhuerta, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE huerta SET is_deleted = 1 WHERE idhuerta = ? AND created_by = ?`;
        keys = [idhuerta, created_by];
    } else {
        query = `UPDATE huerta SET is_deleted = 1 WHERE idhuerta = ?`;
        keys = [idhuerta];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Huerta eliminad@' });
    });
};

Huerta.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Huerta;
