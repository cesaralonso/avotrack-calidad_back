const Reportegenerado = {};

Reportegenerado.findByIdPedido = (idPedido, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT reportegenerado.*, _pedido_idpedido.idpedido as pedido_pedido_idpedido 
             FROM reportegenerado 
             INNER JOIN pedido as _pedido_idpedido ON _pedido_idpedido.idpedido = reportegenerado.pedido_idpedido 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = reportegenerado.created_by ` : ""} 
             WHERE reportegenerado.is_deleted = false 
                  AND reportegenerado.pedido_idpedido = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND reportegenerado.created_by = ?` : ""}`
        keys = [idPedido];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Reportegenerado encontrad@' });
    });
};

Reportegenerado.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT reportegenerado.*, _pedido_idpedido.idpedido as pedido_pedido_idpedido 
             FROM reportegenerado 
             INNER JOIN pedido as _pedido_idpedido ON _pedido_idpedido.idpedido = reportegenerado.pedido_idpedido 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = reportegenerado.created_by ` : ""} 
             WHERE reportegenerado.is_deleted = false 
                  AND reportegenerado.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND reportegenerado.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Reportegenerado leíd@' });
    });
};

Reportegenerado.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT reportegenerado.*, _pedido_idpedido.idpedido as pedido_pedido_idpedido 
             FROM reportegenerado 
             INNER JOIN pedido as _pedido_idpedido ON _pedido_idpedido.idpedido = reportegenerado.pedido_idpedido 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = reportegenerado.created_by ` : ""} 
             WHERE reportegenerado.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND reportegenerado.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Reportegenerado leíd@' });
    });
};

Reportegenerado.findById = (idReportegenerado, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT reportegenerado.*, _pedido_idpedido.idpedido as pedido_pedido_idpedido 
             FROM reportegenerado 
             INNER JOIN pedido as _pedido_idpedido ON _pedido_idpedido.idpedido = reportegenerado.pedido_idpedido 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = reportegenerado.created_by ` : ""} 
             WHERE idreportegenerado = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND reportegenerado.created_by = ?` : ""}`
        keys = [idReportegenerado];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Reportegenerado encontrad@' });
    });
};

Reportegenerado.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idreportegenerado) AS count FROM reportegenerado`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Reportegenerado contabilizad@' });
    });
};

Reportegenerado.exist = (idReportegenerado, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM reportegenerado WHERE idreportegenerado = ?) AS exist`;
    keys = [idReportegenerado];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Reportegenerado verificad@' });
    });
};

Reportegenerado.insert = (Reportegenerado, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO reportegenerado SET ?`;
    keys = [Reportegenerado];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Reportegenerado cread@' });
    });
};

Reportegenerado.update = (Reportegenerado, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE reportegenerado SET ? WHERE idreportegenerado = ? AND created_by = ?`;
        keys = [Reportegenerado, Reportegenerado.idreportegenerado, created_by];
    } else {
        query = `UPDATE reportegenerado SET ? WHERE idreportegenerado = ?`;
        keys = [Reportegenerado, Reportegenerado.idreportegenerado];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Reportegenerado actualizad@' });
    });
};

Reportegenerado.remove = (idreportegenerado, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM reportegenerado WHERE idreportegenerado = ? AND created_by = ?`;
        keys = [idreportegenerado, created_by];
    } else {
        query = `DELETE FROM reportegenerado WHERE idreportegenerado = ?`;
        keys = [idreportegenerado];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Reportegenerado eliminad@' });
    });
};

Reportegenerado.logicRemove = (idreportegenerado, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE reportegenerado SET is_deleted = 1 WHERE idreportegenerado = ? AND created_by = ?`;
        keys = [idreportegenerado, created_by];
    } else {
        query = `UPDATE reportegenerado SET is_deleted = 1 WHERE idreportegenerado = ?`;
        keys = [idreportegenerado];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else {
            return next(null, { success: true, result: result, message: 'Reportegenerado eliminad@' });
        }
    });
};

Reportegenerado.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Reportegenerado;
