const Subsubcatproceso = {};

Subsubcatproceso.findByIdSubcatproceso = (idSubcatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subsubcatproceso.*, _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso 
             FROM subsubcatproceso 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = subsubcatproceso.subcatproceso_idsubcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subsubcatproceso.created_by ` : ""} 
             WHERE subsubcatproceso.is_deleted = false 
                  AND subsubcatproceso.subcatproceso_idsubcatproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subsubcatproceso.created_by = ?` : ""}`
        keys = [idSubcatproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso encontrad@' });
    });
};

Subsubcatproceso.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subsubcatproceso.*, _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso 
             FROM subsubcatproceso 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = subsubcatproceso.subcatproceso_idsubcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subsubcatproceso.created_by ` : ""} 
             WHERE subsubcatproceso.is_deleted = false 
                  AND subsubcatproceso.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subsubcatproceso.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso leíd@' });
    });
};

Subsubcatproceso.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subsubcatproceso.*, _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso 
             FROM subsubcatproceso 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = subsubcatproceso.subcatproceso_idsubcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subsubcatproceso.created_by ` : ""} 
             WHERE subsubcatproceso.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subsubcatproceso.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso leíd@' });
    });
};

Subsubcatproceso.findById = (idSubsubcatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subsubcatproceso.*, _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso 
             FROM subsubcatproceso 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = subsubcatproceso.subcatproceso_idsubcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subsubcatproceso.created_by ` : ""} 
             WHERE subsubcatproceso.is_deleted = false 
                  AND idsubsubcatproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subsubcatproceso.created_by = ?` : ""}`
        keys = [idSubsubcatproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso encontrad@' });
    });
};

Subsubcatproceso.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idsubsubcatproceso) AS count FROM subsubcatproceso`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso contabilizad@' });
    });
};

Subsubcatproceso.exist = (idSubsubcatproceso, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM subsubcatproceso WHERE idsubsubcatproceso = ?) AS exist`;
    keys = [idSubsubcatproceso];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso verificad@' });
    });
};

Subsubcatproceso.insert = (Subsubcatproceso, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO subsubcatproceso SET ?`;
    keys = [Subsubcatproceso];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso cread@' });
    });
};

Subsubcatproceso.update = (Subsubcatproceso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE subsubcatproceso SET ? WHERE idsubsubcatproceso = ? AND created_by = ?`;
        keys = [Subsubcatproceso, Subsubcatproceso.idsubsubcatproceso, created_by];
    } else {
        query = `UPDATE subsubcatproceso SET ? WHERE idsubsubcatproceso = ?`;
        keys = [Subsubcatproceso, Subsubcatproceso.idsubsubcatproceso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso actualizad@' });
    });
};

Subsubcatproceso.remove = (idsubsubcatproceso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM subsubcatproceso WHERE idsubsubcatproceso = ? AND created_by = ?`;
        keys = [idsubsubcatproceso, created_by];
    } else {
        query = `DELETE FROM subsubcatproceso WHERE idsubsubcatproceso = ?`;
        keys = [idsubsubcatproceso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso eliminad@' });
    });
};

Subsubcatproceso.logicRemove = (idsubsubcatproceso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE subsubcatproceso SET is_deleted = 1 WHERE idsubsubcatproceso = ? AND created_by = ?`;
        keys = [idsubsubcatproceso, created_by];
    } else {
        query = `UPDATE subsubcatproceso SET is_deleted = 1 WHERE idsubsubcatproceso = ?`;
        keys = [idsubsubcatproceso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subsubcatproceso eliminad@' });
    });
};

Subsubcatproceso.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Subsubcatproceso;
