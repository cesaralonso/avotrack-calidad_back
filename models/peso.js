const Peso = {};

Peso.findByIdPedidolote = (idPedidolote, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT peso.*, _lote.lote as pedidolote_pedidolote_idpedidolote 
             FROM peso 
             INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = peso.pedidolote_idpedidolote 
             INNER JOIN lote as _lote ON _lote.idlote = _pedidolote_idpedidolote.lote_idlote 
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = peso.created_by ` : ""} 
             WHERE peso.is_deleted = false 
                  AND peso.pedidolote_idpedidolote = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND peso.created_by = ?` : ""}`
        keys = [idPedidolote];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Peso encontrad@' });
    });
};

Peso.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT peso.*, _lote.lote as pedidolote_pedidolote_idpedidolote 
             FROM peso 
             INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = peso.pedidolote_idpedidolote 
             INNER JOIN lote as _lote ON _lote.idlote = _pedidolote_idpedidolote.lote_idlote 
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = peso.created_by ` : ""} 
             WHERE peso.is_deleted = false 
                  AND peso.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND peso.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Peso leíd@' });
    });
};

Peso.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT peso.*, _lote.lote as pedidolote_pedidolote_idpedidolote 
             FROM peso 
             INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = peso.pedidolote_idpedidolote 
             INNER JOIN lote as _lote ON _lote.idlote = _pedidolote_idpedidolote.lote_idlote 
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = peso.created_by ` : ""} 
             WHERE peso.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND peso.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Peso leíd@' });
    });
};

Peso.findById = (idPeso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT peso.*, _lote.lote as pedidolote_pedidolote_idpedidolote 
             FROM peso 
             INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = peso.pedidolote_idpedidolote 
             INNER JOIN lote as _lote ON _lote.idlote = _pedidolote_idpedidolote.lote_idlote 
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = peso.created_by ` : ""} 
             WHERE peso.is_deleted = false 
                  AND idpeso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND peso.created_by = ?` : ""}`
        keys = [idPeso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Peso encontrad@' });
    });
};

Peso.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idpeso) AS count FROM peso`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Peso contabilizad@' });
    });
};

Peso.exist = (idPeso, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM peso WHERE idpeso = ?) AS exist`;
    keys = [idPeso];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Peso verificad@' });
    });
};

Peso.insert = (Peso, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO peso SET ?`;
    keys = [Peso];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Peso cread@' });
    });
};

Peso.update = (Peso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE peso SET ? WHERE idpeso = ? AND created_by = ?`;
        keys = [Peso, Peso.idpeso, created_by];
    } else {
        query = `UPDATE peso SET ? WHERE idpeso = ?`;
        keys = [Peso, Peso.idpeso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Peso actualizad@' });
    });
};

Peso.remove = (idpeso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM peso WHERE idpeso = ? AND created_by = ?`;
        keys = [idpeso, created_by];
    } else {
        query = `DELETE FROM peso WHERE idpeso = ?`;
        keys = [idpeso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Peso eliminad@' });
    });
};

Peso.logicRemove = (idpeso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE peso SET is_deleted = 1 WHERE idpeso = ? AND created_by = ?`;
        keys = [idpeso, created_by];
    } else {
        query = `UPDATE peso SET is_deleted = 1 WHERE idpeso = ?`;
        keys = [idpeso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Peso eliminad@' });
    });
};

Peso.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Peso;
