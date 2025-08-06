const Subcatproceso = {};

Subcatproceso.findByIdCatproceso = (idCatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subcatproceso.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso 
             FROM subcatproceso 
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = subcatproceso.catproceso_idcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subcatproceso.created_by ` : ""} 
             WHERE subcatproceso.is_deleted = false 
                  AND subcatproceso.catproceso_idcatproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subcatproceso.created_by = ?` : ""}`
        keys = [idCatproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso encontrad@' });
    });
};

Subcatproceso.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subcatproceso.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso 
             FROM subcatproceso 
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = subcatproceso.catproceso_idcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subcatproceso.created_by ` : ""} 
             WHERE subcatproceso.is_deleted = false 
                  AND subcatproceso.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subcatproceso.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso leíd@' });
    });
};

Subcatproceso.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subcatproceso.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso 
             FROM subcatproceso 
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = subcatproceso.catproceso_idcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subcatproceso.created_by ` : ""} 
             WHERE subcatproceso.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subcatproceso.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso leíd@' });
    });
};

Subcatproceso.findById = (idSubcatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT subcatproceso.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso 
             FROM subcatproceso 
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = subcatproceso.catproceso_idcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = subcatproceso.created_by ` : ""} 
             WHERE subcatproceso.is_deleted = false 
                  AND idsubcatproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND subcatproceso.created_by = ?` : ""}`
        keys = [idSubcatproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso encontrad@' });
    });
};

Subcatproceso.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idsubcatproceso) AS count FROM subcatproceso`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso contabilizad@' });
    });
};

Subcatproceso.exist = (idSubcatproceso, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM subcatproceso WHERE idsubcatproceso = ?) AS exist`;
    keys = [idSubcatproceso];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso verificad@' });
    });
};

Subcatproceso.insert = (Subcatproceso, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO subcatproceso SET ?`;
    keys = [Subcatproceso];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso cread@' });
    });
};

Subcatproceso.update = (Subcatproceso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE subcatproceso SET ? WHERE idsubcatproceso = ? AND created_by = ?`;
        keys = [Subcatproceso, Subcatproceso.idsubcatproceso, created_by];
    } else {
        query = `UPDATE subcatproceso SET ? WHERE idsubcatproceso = ?`;
        keys = [Subcatproceso, Subcatproceso.idsubcatproceso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso actualizad@' });
    });
};

Subcatproceso.remove = (idsubcatproceso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM subcatproceso WHERE idsubcatproceso = ? AND created_by = ?`;
        keys = [idsubcatproceso, created_by];
    } else {
        query = `DELETE FROM subcatproceso WHERE idsubcatproceso = ?`;
        keys = [idsubcatproceso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso eliminad@' });
    });
};

Subcatproceso.logicRemove = (idsubcatproceso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE subcatproceso SET is_deleted = 1 WHERE idsubcatproceso = ? AND created_by = ?`;
        keys = [idsubcatproceso, created_by];
    } else {
        query = `UPDATE subcatproceso SET is_deleted = 1 WHERE idsubcatproceso = ?`;
        keys = [idsubcatproceso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Subcatproceso eliminad@' });
    });
};

Subcatproceso.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Subcatproceso;
