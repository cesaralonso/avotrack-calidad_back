const Subsubcatproceso_rol = {};

Subsubcatproceso_rol.findByIdSi_rol = (idSi_rol, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subsubcatproceso_rol.*, _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso , _si_rol_idsi_rol.nombre as si_rol_si_rol_idsi_rol 
             FROM subsubcatproceso_rol 
             INNER JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = subsubcatproceso_rol.subsubcatproceso_idsubsubcatproceso INNER JOIN si_rol as _si_rol_idsi_rol ON _si_rol_idsi_rol.idsi_rol = subsubcatproceso_rol.si_rol_idsi_rol 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subsubcatproceso_rol.created_by ` : ""} 
             WHERE subsubcatproceso_rol.is_deleted = false 
                  AND subsubcatproceso_rol.si_rol_idsi_rol = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subsubcatproceso_rol.created_by = ?` : ""}`
        keys = [idSi_rol];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso_rol encontrad@' });
    });
};

Subsubcatproceso_rol.findByIdSubsubcatproceso = (idSubsubcatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subsubcatproceso_rol.*, _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso , _si_rol_idsi_rol.nombre as si_rol_si_rol_idsi_rol 
             FROM subsubcatproceso_rol 
             INNER JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = subsubcatproceso_rol.subsubcatproceso_idsubsubcatproceso INNER JOIN si_rol as _si_rol_idsi_rol ON _si_rol_idsi_rol.idsi_rol = subsubcatproceso_rol.si_rol_idsi_rol 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subsubcatproceso_rol.created_by ` : ""} 
             WHERE subsubcatproceso_rol.is_deleted = false 
                  AND subsubcatproceso_rol.subsubcatproceso_idsubsubcatproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subsubcatproceso_rol.created_by = ?` : ""}`
        keys = [idSubsubcatproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso_rol encontrad@' });
    });
};

Subsubcatproceso_rol.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subsubcatproceso_rol.*, _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso , _si_rol_idsi_rol.nombre as si_rol_si_rol_idsi_rol 
             FROM subsubcatproceso_rol 
             INNER JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = subsubcatproceso_rol.subsubcatproceso_idsubsubcatproceso INNER JOIN si_rol as _si_rol_idsi_rol ON _si_rol_idsi_rol.idsi_rol = subsubcatproceso_rol.si_rol_idsi_rol 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subsubcatproceso_rol.created_by ` : ""} 
             WHERE subsubcatproceso_rol.is_deleted = false 
                  AND subsubcatproceso_rol.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subsubcatproceso_rol.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso_rol leíd@' });
    });
};

Subsubcatproceso_rol.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subsubcatproceso_rol.*, _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso , _si_rol_idsi_rol.nombre as si_rol_si_rol_idsi_rol 
             FROM subsubcatproceso_rol 
             INNER JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = subsubcatproceso_rol.subsubcatproceso_idsubsubcatproceso INNER JOIN si_rol as _si_rol_idsi_rol ON _si_rol_idsi_rol.idsi_rol = subsubcatproceso_rol.si_rol_idsi_rol 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subsubcatproceso_rol.created_by ` : ""} 
             WHERE subsubcatproceso_rol.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subsubcatproceso_rol.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso_rol leíd@' });
    });
};

Subsubcatproceso_rol.findById = (idSubsubcatproceso_rol, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subsubcatproceso_rol.*, _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso , _si_rol_idsi_rol.nombre as si_rol_si_rol_idsi_rol 
             FROM subsubcatproceso_rol 
             INNER JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = subsubcatproceso_rol.subsubcatproceso_idsubsubcatproceso INNER JOIN si_rol as _si_rol_idsi_rol ON _si_rol_idsi_rol.idsi_rol = subsubcatproceso_rol.si_rol_idsi_rol 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subsubcatproceso_rol.created_by ` : ""} 
             WHERE subsubcatproceso_rol.is_deleted = false 
                  AND idsubsubcatproceso_rol = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subsubcatproceso_rol.created_by = ?` : ""}`
        keys = [idSubsubcatproceso_rol];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso_rol encontrad@' });
    });
};

Subsubcatproceso_rol.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idsubsubcatproceso_rol) AS count FROM subsubcatproceso_rol`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso_rol contabilizad@' });
    });
};

Subsubcatproceso_rol.exist = (idSubsubcatproceso_rol, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM subsubcatproceso_rol WHERE idsubsubcatproceso_rol = ?) AS exist`;
    keys = [idSubsubcatproceso_rol];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso_rol verificad@' });
    });
};

Subsubcatproceso_rol.insert = (Subsubcatproceso_rol, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO subsubcatproceso_rol SET ?`;
    keys = [Subsubcatproceso_rol];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso_rol cread@' });
    });
};

Subsubcatproceso_rol.update = (Subsubcatproceso_rol, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE subsubcatproceso_rol SET ? WHERE idsubsubcatproceso_rol = ? AND created_by = ?`;
        keys = [Subsubcatproceso_rol, Subsubcatproceso_rol.idsubsubcatproceso_rol, created_by];
    } else {
        query = `UPDATE subsubcatproceso_rol SET ? WHERE idsubsubcatproceso_rol = ?`;
        keys = [Subsubcatproceso_rol, Subsubcatproceso_rol.idsubsubcatproceso_rol];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso_rol actualizad@' });
    });
};

Subsubcatproceso_rol.remove = (idsubsubcatproceso_rol, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM subsubcatproceso_rol WHERE idsubsubcatproceso_rol = ? AND created_by = ?`;
        keys = [idsubsubcatproceso_rol, created_by];
    } else {
        query = `DELETE FROM subsubcatproceso_rol WHERE idsubsubcatproceso_rol = ?`;
        keys = [idsubsubcatproceso_rol];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso_rol eliminad@' });
    });
};

Subsubcatproceso_rol.logicRemove = (idsubsubcatproceso_rol, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE subsubcatproceso_rol SET is_deleted = 1 WHERE idsubsubcatproceso_rol = ? AND created_by = ?`;
        keys = [idsubsubcatproceso_rol, created_by];
    } else {
        query = `UPDATE subsubcatproceso_rol SET is_deleted = 1 WHERE idsubsubcatproceso_rol = ?`;
        keys = [idsubsubcatproceso_rol];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso_rol eliminad@' });
    });
};

Subsubcatproceso_rol.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Subsubcatproceso_rol;
