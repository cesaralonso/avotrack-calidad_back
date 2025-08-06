const Municipio = {};

Municipio.findByIdEstado = (idEstado, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT municipio.*, _estado_idestado.nombre as estado_estado_idestado 
             FROM municipio 
             INNER JOIN estado as _estado_idestado ON _estado_idestado.idestado = municipio.estado_idestado 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = municipio.created_by ` : ""} 
             WHERE municipio.is_deleted = false 
                  AND municipio.estado_idestado = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND municipio.created_by = ?` : ""}`
        keys = [idEstado];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Municipio encontrad@' });
    });
};

Municipio.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT municipio.*, _estado_idestado.nombre as estado_estado_idestado 
             FROM municipio 
             INNER JOIN estado as _estado_idestado ON _estado_idestado.idestado = municipio.estado_idestado 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = municipio.created_by ` : ""} 
             WHERE municipio.is_deleted = false 
                  AND municipio.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND municipio.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Municipio leíd@' });
    });
};

Municipio.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT municipio.*, _estado_idestado.nombre as estado_estado_idestado 
             FROM municipio 
             INNER JOIN estado as _estado_idestado ON _estado_idestado.idestado = municipio.estado_idestado 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = municipio.created_by ` : ""} 
             WHERE municipio.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND municipio.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Municipio leíd@' });
    });
};

Municipio.findById = (idMunicipio, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT municipio.*, _estado_idestado.nombre as estado_estado_idestado 
             FROM municipio 
             INNER JOIN estado as _estado_idestado ON _estado_idestado.idestado = municipio.estado_idestado 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = municipio.created_by ` : ""} 
             WHERE municipio.is_deleted = false 
                  AND idmunicipio = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND municipio.created_by = ?` : ""}`
        keys = [idMunicipio];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Municipio encontrad@' });
    });
};

Municipio.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idmunicipio) AS count FROM municipio`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Municipio contabilizad@' });
    });
};

Municipio.exist = (idMunicipio, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM municipio WHERE idmunicipio = ?) AS exist`;
    keys = [idMunicipio];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Municipio verificad@' });
    });
};

Municipio.insert = (Municipio, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO municipio SET ?`;
    keys = [Municipio];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Municipio cread@' });
    });
};

Municipio.update = (Municipio, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE municipio SET ? WHERE idmunicipio = ? AND created_by = ?`;
        keys = [Municipio, Municipio.idmunicipio, created_by];
    } else {
        query = `UPDATE municipio SET ? WHERE idmunicipio = ?`;
        keys = [Municipio, Municipio.idmunicipio];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Municipio actualizad@' });
    });
};

Municipio.remove = (idmunicipio, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM municipio WHERE idmunicipio = ? AND created_by = ?`;
        keys = [idmunicipio, created_by];
    } else {
        query = `DELETE FROM municipio WHERE idmunicipio = ?`;
        keys = [idmunicipio];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Municipio eliminad@' });
    });
};

Municipio.logicRemove = (idmunicipio, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE municipio SET is_deleted = 1 WHERE idmunicipio = ? AND created_by = ?`;
        keys = [idmunicipio, created_by];
    } else {
        query = `UPDATE municipio SET is_deleted = 1 WHERE idmunicipio = ?`;
        keys = [idmunicipio];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Municipio eliminad@' });
    });
};

Municipio.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Municipio;
