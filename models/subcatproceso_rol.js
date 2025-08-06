const Subcatproceso_rol = {};

Subcatproceso_rol.findByIdSi_rol = (idSi_rol, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subcatproceso_rol.*, _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso , _si_rol_idsi_rol.nombre as si_rol_si_rol_idsi_rol 
             FROM subcatproceso_rol 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = subcatproceso_rol.subcatproceso_idsubcatproceso INNER JOIN si_rol as _si_rol_idsi_rol ON _si_rol_idsi_rol.idsi_rol = subcatproceso_rol.si_rol_idsi_rol 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subcatproceso_rol.created_by ` : ""} 
             WHERE subcatproceso_rol.is_deleted = false 
                  AND subcatproceso_rol.si_rol_idsi_rol = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subcatproceso_rol.created_by = ?` : ""}`
        keys = [idSi_rol];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso_rol encontrad@' });
    });
};

Subcatproceso_rol.findByIdSubcatproceso = (idSubcatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subcatproceso_rol.*, _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso , _si_rol_idsi_rol.nombre as si_rol_si_rol_idsi_rol 
             FROM subcatproceso_rol 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = subcatproceso_rol.subcatproceso_idsubcatproceso INNER JOIN si_rol as _si_rol_idsi_rol ON _si_rol_idsi_rol.idsi_rol = subcatproceso_rol.si_rol_idsi_rol 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subcatproceso_rol.created_by ` : ""} 
             WHERE subcatproceso_rol.is_deleted = false 
                  AND subcatproceso_rol.subcatproceso_idsubcatproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subcatproceso_rol.created_by = ?` : ""}`
        keys = [idSubcatproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso_rol encontrad@' });
    });
};

Subcatproceso_rol.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subcatproceso_rol.*, _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso , _si_rol_idsi_rol.nombre as si_rol_si_rol_idsi_rol 
             FROM subcatproceso_rol 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = subcatproceso_rol.subcatproceso_idsubcatproceso INNER JOIN si_rol as _si_rol_idsi_rol ON _si_rol_idsi_rol.idsi_rol = subcatproceso_rol.si_rol_idsi_rol 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subcatproceso_rol.created_by ` : ""} 
             WHERE subcatproceso_rol.is_deleted = false 
                  AND subcatproceso_rol.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subcatproceso_rol.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso_rol leíd@' });
    });
};

Subcatproceso_rol.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subcatproceso_rol.*, _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso , _si_rol_idsi_rol.nombre as si_rol_si_rol_idsi_rol 
             FROM subcatproceso_rol 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = subcatproceso_rol.subcatproceso_idsubcatproceso INNER JOIN si_rol as _si_rol_idsi_rol ON _si_rol_idsi_rol.idsi_rol = subcatproceso_rol.si_rol_idsi_rol 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subcatproceso_rol.created_by ` : ""} 
             WHERE subcatproceso_rol.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subcatproceso_rol.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso_rol leíd@' });
    });
};

Subcatproceso_rol.findById = (idSubcatproceso_rol, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subcatproceso_rol.*, _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso , _si_rol_idsi_rol.nombre as si_rol_si_rol_idsi_rol 
             FROM subcatproceso_rol 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = subcatproceso_rol.subcatproceso_idsubcatproceso INNER JOIN si_rol as _si_rol_idsi_rol ON _si_rol_idsi_rol.idsi_rol = subcatproceso_rol.si_rol_idsi_rol 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subcatproceso_rol.created_by ` : ""} 
             WHERE subcatproceso_rol.is_deleted = false 
                  AND idsubcatproceso_rol = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subcatproceso_rol.created_by = ?` : ""}`
        keys = [idSubcatproceso_rol];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso_rol encontrad@' });
    });
};

Subcatproceso_rol.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idsubcatproceso_rol) AS count FROM subcatproceso_rol`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso_rol contabilizad@' });
    });
};

Subcatproceso_rol.exist = (idSubcatproceso_rol, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM subcatproceso_rol WHERE idsubcatproceso_rol = ?) AS exist`;
    keys = [idSubcatproceso_rol];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso_rol verificad@' });
    });
};

Subcatproceso_rol.insert = (Subcatproceso_rol, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO subcatproceso_rol SET ?`;
    keys = [Subcatproceso_rol];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso_rol cread@' });
    });
};

Subcatproceso_rol.update = (Subcatproceso_rol, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE subcatproceso_rol SET ? WHERE idsubcatproceso_rol = ? AND created_by = ?`;
        keys = [Subcatproceso_rol, Subcatproceso_rol.idsubcatproceso_rol, created_by];
    } else {
        query = `UPDATE subcatproceso_rol SET ? WHERE idsubcatproceso_rol = ?`;
        keys = [Subcatproceso_rol, Subcatproceso_rol.idsubcatproceso_rol];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso_rol actualizad@' });
    });
};

Subcatproceso_rol.remove = (idsubcatproceso_rol, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM subcatproceso_rol WHERE idsubcatproceso_rol = ? AND created_by = ?`;
        keys = [idsubcatproceso_rol, created_by];
    } else {
        query = `DELETE FROM subcatproceso_rol WHERE idsubcatproceso_rol = ?`;
        keys = [idsubcatproceso_rol];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso_rol eliminad@' });
    });
};

Subcatproceso_rol.logicRemove = (idsubcatproceso_rol, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE subcatproceso_rol SET is_deleted = 1 WHERE idsubcatproceso_rol = ? AND created_by = ?`;
        keys = [idsubcatproceso_rol, created_by];
    } else {
        query = `UPDATE subcatproceso_rol SET is_deleted = 1 WHERE idsubcatproceso_rol = ?`;
        keys = [idsubcatproceso_rol];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso_rol eliminad@' });
    });
};

Subcatproceso_rol.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Subcatproceso_rol;
