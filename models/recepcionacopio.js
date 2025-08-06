const Recepcionacopio = {};

Recepcionacopio.findByIdAcopio = (idAcopio, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT recepcionacopio.*, _huerta_idhuerta.productor as huerta_productor, _huerta_idhuerta.nombre as huerta_huerta_idhuerta , _acopio_idacopio.nombre as acopio_acopio_idacopio , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca 
             FROM recepcionacopio 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = recepcionacopio.huerta_idhuerta INNER JOIN acopio as _acopio_idacopio ON _acopio_idacopio.idacopio = recepcionacopio.acopio_idacopio INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = recepcionacopio.materiaseca_idmateriaseca 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = recepcionacopio.created_by ` : ""} 
             WHERE recepcionacopio.is_deleted = false 
                  AND recepcionacopio.acopio_idacopio = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND recepcionacopio.created_by = ?` : ""}`
        keys = [idAcopio];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Recepcionacopio encontrad@' });
    });
};

Recepcionacopio.findByIdHuerta = (idHuerta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT recepcionacopio.*, _huerta_idhuerta.productor as huerta_productor, _huerta_idhuerta.nombre as huerta_huerta_idhuerta , _acopio_idacopio.nombre as acopio_acopio_idacopio , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca 
             FROM recepcionacopio 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = recepcionacopio.huerta_idhuerta INNER JOIN acopio as _acopio_idacopio ON _acopio_idacopio.idacopio = recepcionacopio.acopio_idacopio INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = recepcionacopio.materiaseca_idmateriaseca 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = recepcionacopio.created_by ` : ""} 
             WHERE recepcionacopio.is_deleted = false 
                  AND recepcionacopio.huerta_idhuerta = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND recepcionacopio.created_by = ?` : ""}`
        keys = [idHuerta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Recepcionacopio encontrad@' });
    });
};

Recepcionacopio.findByIdMateriaseca = (idMateriaseca, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT recepcionacopio.*, _huerta_idhuerta.productor as huerta_productor, _huerta_idhuerta.nombre as huerta_huerta_idhuerta , _acopio_idacopio.nombre as acopio_acopio_idacopio , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca 
             FROM recepcionacopio 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = recepcionacopio.huerta_idhuerta INNER JOIN acopio as _acopio_idacopio ON _acopio_idacopio.idacopio = recepcionacopio.acopio_idacopio INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = recepcionacopio.materiaseca_idmateriaseca 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = recepcionacopio.created_by ` : ""} 
             WHERE recepcionacopio.is_deleted = false 
                  AND recepcionacopio.materiaseca_idmateriaseca = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND recepcionacopio.created_by = ?` : ""}`
        keys = [idMateriaseca];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Recepcionacopio encontrad@' });
    });
};

Recepcionacopio.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT recepcionacopio.*, _huerta_idhuerta.productor as huerta_productor, _huerta_idhuerta.nombre as huerta_huerta_idhuerta , _acopio_idacopio.nombre as acopio_acopio_idacopio , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca 
             FROM recepcionacopio 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = recepcionacopio.huerta_idhuerta INNER JOIN acopio as _acopio_idacopio ON _acopio_idacopio.idacopio = recepcionacopio.acopio_idacopio INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = recepcionacopio.materiaseca_idmateriaseca 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = recepcionacopio.created_by ` : ""} 
             WHERE recepcionacopio.is_deleted = false 
                  AND recepcionacopio.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND recepcionacopio.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Recepcionacopio leíd@' });
    });
};

Recepcionacopio.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT recepcionacopio.*, _huerta_idhuerta.productor as huerta_productor, _huerta_idhuerta.nombre as huerta_huerta_idhuerta , _acopio_idacopio.nombre as acopio_acopio_idacopio , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca,
            _materiaseca_idmateriaseca.* 
             FROM recepcionacopio 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = recepcionacopio.huerta_idhuerta 
             INNER JOIN acopio as _acopio_idacopio ON _acopio_idacopio.idacopio = recepcionacopio.acopio_idacopio 
             INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = recepcionacopio.materiaseca_idmateriaseca 
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = recepcionacopio.created_by ` : ""} 
             WHERE recepcionacopio.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND recepcionacopio.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Recepcionacopio leíd@' });
    });
};

Recepcionacopio.findById = (idRecepcionacopio, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT recepcionacopio.*, _huerta_idhuerta.productor as huerta_productor, _huerta_idhuerta.nombre as huerta_huerta_idhuerta , _acopio_idacopio.nombre as acopio_acopio_idacopio , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca 
             FROM recepcionacopio 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = recepcionacopio.huerta_idhuerta INNER JOIN acopio as _acopio_idacopio ON _acopio_idacopio.idacopio = recepcionacopio.acopio_idacopio INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = recepcionacopio.materiaseca_idmateriaseca 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = recepcionacopio.created_by ` : ""} 
             WHERE recepcionacopio.is_deleted = false 
                  AND idrecepcionacopio = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND recepcionacopio.created_by = ?` : ""}`
        keys = [idRecepcionacopio];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Recepcionacopio encontrad@' });
    });
};

Recepcionacopio.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idrecepcionacopio) AS count FROM recepcionacopio`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Recepcionacopio contabilizad@' });
    });
};

Recepcionacopio.exist = (idRecepcionacopio, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM recepcionacopio WHERE idrecepcionacopio = ?) AS exist`;
    keys = [idRecepcionacopio];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Recepcionacopio verificad@' });
    });
};

Recepcionacopio.insert = (Recepcionacopio, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO recepcionacopio SET ?`;
    keys = [Recepcionacopio];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Recepcionacopio cread@' });
    });
};

Recepcionacopio.update = (Recepcionacopio, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE recepcionacopio SET ? WHERE idrecepcionacopio = ? AND created_by = ?`;
        keys = [Recepcionacopio, Recepcionacopio.idrecepcionacopio, created_by];
    } else {
        query = `UPDATE recepcionacopio SET ? WHERE idrecepcionacopio = ?`;
        keys = [Recepcionacopio, Recepcionacopio.idrecepcionacopio];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Recepcionacopio actualizad@' });
    });
};

Recepcionacopio.remove = (idrecepcionacopio, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM recepcionacopio WHERE idrecepcionacopio = ? AND created_by = ?`;
        keys = [idrecepcionacopio, created_by];
    } else {
        query = `DELETE FROM recepcionacopio WHERE idrecepcionacopio = ?`;
        keys = [idrecepcionacopio];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Recepcionacopio eliminad@' });
    });
};

Recepcionacopio.logicRemove = (idrecepcionacopio, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE recepcionacopio SET is_deleted = 1 WHERE idrecepcionacopio = ? AND created_by = ?`;
        keys = [idrecepcionacopio, created_by];
    } else {
        query = `UPDATE recepcionacopio SET is_deleted = 1 WHERE idrecepcionacopio = ?`;
        keys = [idrecepcionacopio];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Recepcionacopio eliminad@' });
    });
};

Recepcionacopio.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Recepcionacopio;
