const Pedidolote = {};

Pedidolote.findByIdLote = (idLote, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT pedidolote.*, _pedido_idpedido.idpedido as pedido_pedido_idpedido , _lote_idlote.lote as lote_lote_idlote 
             FROM pedidolote 
             INNER JOIN pedido as _pedido_idpedido ON _pedido_idpedido.idpedido = pedidolote.pedido_idpedido INNER JOIN lote as _lote_idlote ON _lote_idlote.idlote = pedidolote.lote_idlote 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = pedidolote.created_by ` : ""} 
             WHERE pedidolote.is_deleted = false 
                  AND pedidolote.lote_idlote = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND pedidolote.created_by = ?` : ""}`
        keys = [idLote];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedidolote encontrad@' });
    });
};

Pedidolote.findByIdPedido = (idPedido, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT pedidolote.*, _pedido_idpedido.idpedido as pedido_pedido_idpedido , _lote_idlote.lote as lote_lote_idlote 
             FROM pedidolote 
             INNER JOIN pedido as _pedido_idpedido ON _pedido_idpedido.idpedido = pedidolote.pedido_idpedido INNER JOIN lote as _lote_idlote ON _lote_idlote.idlote = pedidolote.lote_idlote 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = pedidolote.created_by ` : ""} 
             WHERE pedidolote.is_deleted = false 
                  AND pedidolote.pedido_idpedido = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND pedidolote.created_by = ?` : ""}`
        keys = [idPedido];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedidolote encontrad@' });
    });
};

Pedidolote.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT pedidolote.*, _pedido_idpedido.idpedido as pedido_pedido_idpedido , _lote_idlote.lote as lote_lote_idlote 
             FROM pedidolote 
             INNER JOIN pedido as _pedido_idpedido ON _pedido_idpedido.idpedido = pedidolote.pedido_idpedido INNER JOIN lote as _lote_idlote ON _lote_idlote.idlote = pedidolote.lote_idlote 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = pedidolote.created_by ` : ""} 
             WHERE pedidolote.is_deleted = false 
                  AND pedidolote.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND pedidolote.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedidolote leíd@' });
    });
};

Pedidolote.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT pedidolote.*, _pedido_idpedido.idpedido as pedido_pedido_idpedido , _lote_idlote.lote as lote_lote_idlote 
             FROM pedidolote 
             INNER JOIN pedido as _pedido_idpedido ON _pedido_idpedido.idpedido = pedidolote.pedido_idpedido INNER JOIN lote as _lote_idlote ON _lote_idlote.idlote = pedidolote.lote_idlote 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = pedidolote.created_by ` : ""} 
             WHERE pedidolote.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND pedidolote.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedidolote leíd@' });
    });
};

Pedidolote.findById = (idPedidolote, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT pedidolote.*, _pedido_idpedido.idpedido as pedido_pedido_idpedido , _lote_idlote.lote as lote_lote_idlote 
             FROM pedidolote 
             INNER JOIN pedido as _pedido_idpedido ON _pedido_idpedido.idpedido = pedidolote.pedido_idpedido INNER JOIN lote as _lote_idlote ON _lote_idlote.idlote = pedidolote.lote_idlote 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = pedidolote.created_by ` : ""} 
             WHERE pedidolote.is_deleted = false 
                  AND idpedidolote = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND pedidolote.created_by = ?` : ""}`
        keys = [idPedidolote];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedidolote encontrad@' });
    });
};

Pedidolote.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idpedidolote) AS count FROM pedidolote`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Pedidolote contabilizad@' });
    });
};

Pedidolote.exist = (idPedidolote, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM pedidolote WHERE idpedidolote = ?) AS exist`;
    keys = [idPedidolote];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Pedidolote verificad@' });
    });
};

Pedidolote.insert = (Pedidolote, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO pedidolote SET ?`;
    keys = [Pedidolote];

    connection.query(query, keys, (error, result) => {

        if ( error ) {
            // WARNING: To take effect, user table must have the email field as unique column
            if (error.code === 'ER_DUP_ENTRY') {
                return next( null, {
                    success: false,
                    error: error,
                    message: 'Este lote ya fue asignado al pedido.'
                });
            } else
                return next({ success: false, error: error });
        } else {

            // FECHA DE PROCESO LÓGICA, SOLO EL PRIMER PEDIDOLOTE ESTABLECE FECHA DE PROCESO
            query = `SELECT COUNT(lote_idlote) AS count FROM pedidolote WHERE pedido_idpedido = ?`;
            keys = [Pedidolote.pedido_idpedido];

            connection.query(query, keys, (error, result) => {
                if(error) 
                    return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leía el registro pedidolote' });
                else {
                    const count = result[0].count;

                    if (count > 1) {

                        // SI ENCUENTRA MAS DE UN LOTE ASIGNADO A UN PEDIDO DA SALIDA SI SOLO ES UNO...
                        return next(null, { success: true, result: result, message: 'Pedidolote creado' });
                    } else if (count === 1) {
                        
                        // EDITA EL PEDIDO CON LA FECHA DE HOY PARA FECHA DE PROCESO
                        var fechaproceso = new Date();
                        query = `UPDATE pedido SET fechaproceso = ? WHERE idpedido = ?`;
                        keys = [fechaproceso, Pedidolote.pedido_idpedido];

                        connection.query(query, keys, (error, result) => {
                            if(error) 
                                return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se editaba el registro pedido' });
                            else {

                                return next(null, { success: true, result: result, message: 'Pedidolote creado' });
                            }
                        });
                    }
                }
            });
        }
    });
};

Pedidolote.update = (Pedidolote, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE pedidolote SET ? WHERE idpedidolote = ? AND created_by = ?`;
        keys = [Pedidolote, Pedidolote.idpedidolote, created_by];
    } else {
        query = `UPDATE pedidolote SET ? WHERE idpedidolote = ?`;
        keys = [Pedidolote, Pedidolote.idpedidolote];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedidolote actualizad@' });
    });
};

Pedidolote.remove = (idpedidolote, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM pedidolote WHERE idpedidolote = ? AND created_by = ?`;
        keys = [idpedidolote, created_by];
    } else {
        query = `DELETE FROM pedidolote WHERE idpedidolote = ?`;
        keys = [idpedidolote];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedidolote eliminad@' });
    });
};

Pedidolote.logicRemove = (idpedidolote, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE pedidolote SET is_deleted = 1 WHERE idpedidolote = ? AND created_by = ?`;
        keys = [idpedidolote, created_by];
    } else {
        query = `UPDATE pedidolote SET is_deleted = 1 WHERE idpedidolote = ?`;
        keys = [idpedidolote];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedidolote eliminad@' });
    });
};

Pedidolote.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Pedidolote;
