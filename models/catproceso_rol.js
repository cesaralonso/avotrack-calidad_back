const Catproceso_rol = {};

Catproceso_rol.findByIdCatproceso = (idCatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT catproceso_rol.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso , _si_rol_idsi_rol.nombre as si_rol_si_rol_idsi_rol 
             FROM catproceso_rol 
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = catproceso_rol.catproceso_idcatproceso INNER JOIN si_rol as _si_rol_idsi_rol ON _si_rol_idsi_rol.idsi_rol = catproceso_rol.si_rol_idsi_rol 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = catproceso_rol.created_by ` : ""} 
             WHERE catproceso_rol.is_deleted = false 
                  AND catproceso_rol.catproceso_idcatproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND catproceso_rol.created_by = ?` : ""}`
        keys = [idCatproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Catproceso_rol encontrad@' });
    });
};

Catproceso_rol.findByIdSi_rol = (idSi_rol, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT catproceso_rol.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso , _si_rol_idsi_rol.nombre as si_rol_si_rol_idsi_rol 
             FROM catproceso_rol 
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = catproceso_rol.catproceso_idcatproceso INNER JOIN si_rol as _si_rol_idsi_rol ON _si_rol_idsi_rol.idsi_rol = catproceso_rol.si_rol_idsi_rol 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = catproceso_rol.created_by ` : ""} 
             WHERE catproceso_rol.is_deleted = false 
                  AND catproceso_rol.si_rol_idsi_rol = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND catproceso_rol.created_by = ?` : ""}`
        keys = [idSi_rol];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Catproceso_rol encontrad@' });
    });
};

Catproceso_rol.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT catproceso_rol.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso , _si_rol_idsi_rol.nombre as si_rol_si_rol_idsi_rol 
             FROM catproceso_rol 
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = catproceso_rol.catproceso_idcatproceso INNER JOIN si_rol as _si_rol_idsi_rol ON _si_rol_idsi_rol.idsi_rol = catproceso_rol.si_rol_idsi_rol 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = catproceso_rol.created_by ` : ""} 
             WHERE catproceso_rol.is_deleted = false 
                  AND catproceso_rol.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND catproceso_rol.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Catproceso_rol leíd@' });
    });
};

Catproceso_rol.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT catproceso_rol.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso , _si_rol_idsi_rol.nombre as si_rol_si_rol_idsi_rol 
             FROM catproceso_rol 
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = catproceso_rol.catproceso_idcatproceso INNER JOIN si_rol as _si_rol_idsi_rol ON _si_rol_idsi_rol.idsi_rol = catproceso_rol.si_rol_idsi_rol 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = catproceso_rol.created_by ` : ""} 
             WHERE catproceso_rol.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND catproceso_rol.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Catproceso_rol leíd@' });
    });
};

Catproceso_rol.findById = (idCatproceso_rol, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT catproceso_rol.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso , _si_rol_idsi_rol.nombre as si_rol_si_rol_idsi_rol 
             FROM catproceso_rol 
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = catproceso_rol.catproceso_idcatproceso INNER JOIN si_rol as _si_rol_idsi_rol ON _si_rol_idsi_rol.idsi_rol = catproceso_rol.si_rol_idsi_rol 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = catproceso_rol.created_by ` : ""} 
             WHERE catproceso_rol.is_deleted = false 
                  AND idcatproceso_rol = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND catproceso_rol.created_by = ?` : ""}`
        keys = [idCatproceso_rol];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Catproceso_rol encontrad@' });
    });
};

Catproceso_rol.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idcatproceso_rol) AS count FROM catproceso_rol`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Catproceso_rol contabilizad@' });
    });
};

Catproceso_rol.exist = (idCatproceso_rol, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM catproceso_rol WHERE idcatproceso_rol = ?) AS exist`;
    keys = [idCatproceso_rol];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Catproceso_rol verificad@' });
    });
};

Catproceso_rol.insert = (Catproceso_rol, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO catproceso_rol SET ?`;
    keys = [Catproceso_rol];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Catproceso_rol cread@' });
    });
};

Catproceso_rol.update = (Catproceso_rol, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE catproceso_rol SET ? WHERE idcatproceso_rol = ? AND created_by = ?`;
        keys = [Catproceso_rol, Catproceso_rol.idcatproceso_rol, created_by];
    } else {
        query = `UPDATE catproceso_rol SET ? WHERE idcatproceso_rol = ?`;
        keys = [Catproceso_rol, Catproceso_rol.idcatproceso_rol];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Catproceso_rol actualizad@' });
    });
};

Catproceso_rol.remove = (idcatproceso_rol, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM catproceso_rol WHERE idcatproceso_rol = ? AND created_by = ?`;
        keys = [idcatproceso_rol, created_by];
    } else {
        query = `DELETE FROM catproceso_rol WHERE idcatproceso_rol = ?`;
        keys = [idcatproceso_rol];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Catproceso_rol eliminad@' });
    });
};

Catproceso_rol.logicRemove = (idcatproceso_rol, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE catproceso_rol SET is_deleted = 1 WHERE idcatproceso_rol = ? AND created_by = ?`;
        keys = [idcatproceso_rol, created_by];
    } else {
        query = `UPDATE catproceso_rol SET is_deleted = 1 WHERE idcatproceso_rol = ?`;
        keys = [idcatproceso_rol];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Catproceso_rol eliminad@' });
    });
};

Catproceso_rol.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Catproceso_rol;
