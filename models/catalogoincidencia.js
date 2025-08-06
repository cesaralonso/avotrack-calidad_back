const Catalogoincidencia = {};

Catalogoincidencia.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT catalogoincidencia.* 
             FROM catalogoincidencia 
              
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = catalogoincidencia.created_by ` : ""} 
             WHERE catalogoincidencia.is_deleted = false 
                  AND catalogoincidencia.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND catalogoincidencia.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Catalogoincidencia leíd@' });
    });
};

Catalogoincidencia.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT catalogoincidencia.* 
             FROM catalogoincidencia 
              
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = catalogoincidencia.created_by ` : ""} 
             WHERE catalogoincidencia.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND catalogoincidencia.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Catalogoincidencia leíd@' });
    });
};

Catalogoincidencia.findById = (idCatalogoincidencia, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT catalogoincidencia.* 
             FROM catalogoincidencia 
              
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = catalogoincidencia.created_by ` : ""} 
             WHERE catalogoincidencia.is_deleted = false 
                  AND idcatalogoincidencia = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND catalogoincidencia.created_by = ?` : ""}`
        keys = [idCatalogoincidencia];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Catalogoincidencia encontrad@' });
    });
};

Catalogoincidencia.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idcatalogoincidencia) AS count FROM catalogoincidencia`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Catalogoincidencia contabilizad@' });
    });
};

Catalogoincidencia.exist = (idCatalogoincidencia, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM catalogoincidencia WHERE idcatalogoincidencia = ?) AS exist`;
    keys = [idCatalogoincidencia];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Catalogoincidencia verificad@' });
    });
};

Catalogoincidencia.insert = (Catalogoincidencia, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO catalogoincidencia SET ?`;
    keys = [Catalogoincidencia];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Catalogoincidencia cread@' });
    });
};

Catalogoincidencia.update = (Catalogoincidencia, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE catalogoincidencia SET ? WHERE idcatalogoincidencia = ? AND created_by = ?`;
        keys = [Catalogoincidencia, Catalogoincidencia.idcatalogoincidencia, created_by];
    } else {
        query = `UPDATE catalogoincidencia SET ? WHERE idcatalogoincidencia = ?`;
        keys = [Catalogoincidencia, Catalogoincidencia.idcatalogoincidencia];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Catalogoincidencia actualizad@' });
    });
};

Catalogoincidencia.remove = (idcatalogoincidencia, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM catalogoincidencia WHERE idcatalogoincidencia = ? AND created_by = ?`;
        keys = [idcatalogoincidencia, created_by];
    } else {
        query = `DELETE FROM catalogoincidencia WHERE idcatalogoincidencia = ?`;
        keys = [idcatalogoincidencia];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Catalogoincidencia eliminad@' });
    });
};

Catalogoincidencia.logicRemove = (idcatalogoincidencia, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE catalogoincidencia SET is_deleted = 1 WHERE idcatalogoincidencia = ? AND created_by = ?`;
        keys = [idcatalogoincidencia, created_by];
    } else {
        query = `UPDATE catalogoincidencia SET is_deleted = 1 WHERE idcatalogoincidencia = ?`;
        keys = [idcatalogoincidencia];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Catalogoincidencia eliminad@' });
    });
};

Catalogoincidencia.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Catalogoincidencia;
