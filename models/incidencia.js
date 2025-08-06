const Incidencia = {};

Incidencia.findByIdCatalogoincidencia = (idCatalogoincidencia, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT incidencia.*, _departamento_iddepartamento.nombre as departamento_departamento_iddepartamento , _catalogoincidencia_idcatalogoincidencia.nombre as catalogoincidencia_catalogoincidencia_idcatalogoincidencia 
             FROM incidencia 
             INNER JOIN departamento as _departamento_iddepartamento ON _departamento_iddepartamento.iddepartamento = incidencia.departamento_iddepartamento INNER JOIN catalogoincidencia as _catalogoincidencia_idcatalogoincidencia ON _catalogoincidencia_idcatalogoincidencia.idcatalogoincidencia = incidencia.catalogoincidencia_idcatalogoincidencia 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = incidencia.created_by ` : ""} 
             WHERE incidencia.is_deleted = false 
                  AND incidencia.catalogoincidencia_idcatalogoincidencia = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND incidencia.created_by = ?` : ""}`
        keys = [idCatalogoincidencia];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Incidencia encontrad@' });
    });
};

Incidencia.findByIdDepartamento = (idDepartamento, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT incidencia.*, _departamento_iddepartamento.nombre as departamento_departamento_iddepartamento , _catalogoincidencia_idcatalogoincidencia.nombre as catalogoincidencia_catalogoincidencia_idcatalogoincidencia 
             FROM incidencia 
             INNER JOIN departamento as _departamento_iddepartamento ON _departamento_iddepartamento.iddepartamento = incidencia.departamento_iddepartamento INNER JOIN catalogoincidencia as _catalogoincidencia_idcatalogoincidencia ON _catalogoincidencia_idcatalogoincidencia.idcatalogoincidencia = incidencia.catalogoincidencia_idcatalogoincidencia 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = incidencia.created_by ` : ""} 
             WHERE incidencia.is_deleted = false 
                  AND incidencia.departamento_iddepartamento = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND incidencia.created_by = ?` : ""}`
        keys = [idDepartamento];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Incidencia encontrad@' });
    });
};

Incidencia.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT incidencia.*, _departamento_iddepartamento.nombre as departamento_departamento_iddepartamento , _catalogoincidencia_idcatalogoincidencia.nombre as catalogoincidencia_catalogoincidencia_idcatalogoincidencia 
             FROM incidencia 
             INNER JOIN departamento as _departamento_iddepartamento ON _departamento_iddepartamento.iddepartamento = incidencia.departamento_iddepartamento INNER JOIN catalogoincidencia as _catalogoincidencia_idcatalogoincidencia ON _catalogoincidencia_idcatalogoincidencia.idcatalogoincidencia = incidencia.catalogoincidencia_idcatalogoincidencia 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = incidencia.created_by ` : ""} 
             WHERE incidencia.is_deleted = false 
                  AND incidencia.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND incidencia.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Incidencia leíd@' });
    });
};

Incidencia.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT incidencia.*, _departamento_iddepartamento.nombre as departamento_departamento_iddepartamento , _catalogoincidencia_idcatalogoincidencia.nombre as catalogoincidencia_catalogoincidencia_idcatalogoincidencia 
             FROM incidencia 
             INNER JOIN departamento as _departamento_iddepartamento ON _departamento_iddepartamento.iddepartamento = incidencia.departamento_iddepartamento INNER JOIN catalogoincidencia as _catalogoincidencia_idcatalogoincidencia ON _catalogoincidencia_idcatalogoincidencia.idcatalogoincidencia = incidencia.catalogoincidencia_idcatalogoincidencia 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = incidencia.created_by ` : ""} 
             WHERE incidencia.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND incidencia.created_by = ?` : ""}
                  ORDER BY incidencia.estatus`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Incidencia leíd@' });
    });
};

Incidencia.findById = (idIncidencia, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT incidencia.*, _departamento_iddepartamento.nombre as departamento_departamento_iddepartamento , _catalogoincidencia_idcatalogoincidencia.nombre as catalogoincidencia_catalogoincidencia_idcatalogoincidencia 
             FROM incidencia 
             INNER JOIN departamento as _departamento_iddepartamento ON _departamento_iddepartamento.iddepartamento = incidencia.departamento_iddepartamento INNER JOIN catalogoincidencia as _catalogoincidencia_idcatalogoincidencia ON _catalogoincidencia_idcatalogoincidencia.idcatalogoincidencia = incidencia.catalogoincidencia_idcatalogoincidencia 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = incidencia.created_by ` : ""} 
             WHERE incidencia.is_deleted = false 
                  AND idincidencia = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND incidencia.created_by = ?` : ""}`
        keys = [idIncidencia];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Incidencia encontrad@' });
    });
};

Incidencia.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idincidencia) AS count FROM incidencia`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Incidencia contabilizad@' });
    });
};

Incidencia.exist = (idIncidencia, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM incidencia WHERE idincidencia = ?) AS exist`;
    keys = [idIncidencia];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Incidencia verificad@' });
    });
};

Incidencia.insert = (Incidencia, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO incidencia SET ?`;
    keys = [Incidencia];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Incidencia cread@' });
    });
};

Incidencia.update = (Incidencia, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE incidencia SET ? WHERE idincidencia = ? AND created_by = ?`;
        keys = [Incidencia, Incidencia.idincidencia, created_by];
    } else {
        query = `UPDATE incidencia SET ? WHERE idincidencia = ?`;
        keys = [Incidencia, Incidencia.idincidencia];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Incidencia actualizad@' });
    });
};

Incidencia.remove = (idincidencia, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM incidencia WHERE idincidencia = ? AND created_by = ?`;
        keys = [idincidencia, created_by];
    } else {
        query = `DELETE FROM incidencia WHERE idincidencia = ?`;
        keys = [idincidencia];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Incidencia eliminad@' });
    });
};

Incidencia.logicRemove = (idincidencia, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE incidencia SET is_deleted = 1 WHERE idincidencia = ? AND created_by = ?`;
        keys = [idincidencia, created_by];
    } else {
        query = `UPDATE incidencia SET is_deleted = 1 WHERE idincidencia = ?`;
        keys = [idincidencia];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Incidencia eliminad@' });
    });
};

Incidencia.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Incidencia;
