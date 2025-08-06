const Pedido = {};

Pedido.findByIdCliente = (idCliente, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT pedido.*, _cliente_idcliente.nombre as cliente_cliente_idcliente , _destino_iddestino.nombre as destino_destino_iddestino,
                _cliente_idcliente.logo as cliente_logo 
             FROM pedido 
             INNER JOIN cliente as _cliente_idcliente ON _cliente_idcliente.idcliente = pedido.cliente_idcliente INNER JOIN destino as _destino_iddestino ON _destino_iddestino.iddestino = pedido.destino_iddestino 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = pedido.created_by ` : ""} 
             WHERE pedido.is_deleted = false 
                  AND pedido.cliente_idcliente = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND pedido.created_by = ?` : ""}`
        keys = [idCliente];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedido encontrad@' });
    });
};

Pedido.findByIdDestino = (idDestino, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT pedido.*, _cliente_idcliente.nombre as cliente_cliente_idcliente , _destino_iddestino.nombre as destino_destino_iddestino,
                _cliente_idcliente.logo as cliente_logo 
             FROM pedido 
             INNER JOIN cliente as _cliente_idcliente ON _cliente_idcliente.idcliente = pedido.cliente_idcliente INNER JOIN destino as _destino_iddestino ON _destino_iddestino.iddestino = pedido.destino_iddestino 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = pedido.created_by ` : ""} 
             WHERE pedido.is_deleted = false 
                  AND pedido.destino_iddestino = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND pedido.created_by = ?` : ""}`
        keys = [idDestino];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedido encontrad@' });
    });
};

Pedido.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT pedido.*, _cliente_idcliente.nombre as cliente_cliente_idcliente , _destino_iddestino.nombre as destino_destino_iddestino,
                _cliente_idcliente.logo as cliente_logo 
             FROM pedido 
             INNER JOIN cliente as _cliente_idcliente ON _cliente_idcliente.idcliente = pedido.cliente_idcliente INNER JOIN destino as _destino_iddestino ON _destino_iddestino.iddestino = pedido.destino_iddestino 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = pedido.created_by ` : ""} 
             WHERE pedido.is_deleted = false 
                  AND pedido.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND pedido.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedido leíd@' });
    });
};

Pedido.all = (finalizados, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT pedido.*, _cliente_idcliente.nombre as cliente_cliente_idcliente , _destino_iddestino.nombre as destino_destino_iddestino,
                _cliente_idcliente.logo as cliente_logo,

                (SELECT EXISTS(SELECT 1 a FROM pedidolote as pl 
                    INNER JOIN lote as l on l.idlote = pl.lote_idlote
                    WHERE pl.pedido_idpedido = pedido.idpedido
                            AND l.is_deleted = false 
                            AND pl.is_deleted = false
                            LIMIT 0,1
                   )) as haveLotes,
                
                (SELECT e.url FROM evidencia AS e WHERE e.pedido_idpedido = pedido.idpedido 
                    AND e.catproceso_idcatproceso = 1
                    AND e.subcatproceso_idsubcatproceso = 3
                    AND e.subsubcatproceso_idsubsubcatproceso = 1
                    LIMIT 0,1
                   ) as fechaprocesoUrl,
                   
                   (SELECT e.url FROM evidencia AS e WHERE e.pedido_idpedido = pedido.idpedido 
                    AND e.catproceso_idcatproceso = 1
                    AND e.subcatproceso_idsubcatproceso = 3
                    AND e.subsubcatproceso_idsubsubcatproceso = 2
                    LIMIT 0,1
                   ) as etaUrl,
                   
                   (SELECT e.url FROM evidencia AS e WHERE e.pedido_idpedido = pedido.idpedido 
                    AND e.catproceso_idcatproceso = 1
                    AND e.subcatproceso_idsubcatproceso = 3
                    AND e.subsubcatproceso_idsubsubcatproceso = 3
                    LIMIT 0,1
                   ) as etarealUrl,
                   
                   (SELECT e.url FROM evidencia AS e WHERE e.pedido_idpedido = pedido.idpedido 
                    AND e.catproceso_idcatproceso = 1
                    AND e.subcatproceso_idsubcatproceso = 3
                    AND e.subsubcatproceso_idsubsubcatproceso = 4
                    LIMIT 0,1
                   ) as fechaMaduracionUrl,


                   (SELECT e.idevidencia FROM evidencia AS e WHERE e.pedido_idpedido = pedido.idpedido 
                    AND e.catproceso_idcatproceso = 1
                    AND e.subcatproceso_idsubcatproceso = 3
                    AND e.subsubcatproceso_idsubsubcatproceso = 1
                    LIMIT 0,1
                   ) as fechaprocesoIdevidencia,
                   
                   (SELECT e.idevidencia FROM evidencia AS e WHERE e.pedido_idpedido = pedido.idpedido 
                    AND e.catproceso_idcatproceso = 1
                    AND e.subcatproceso_idsubcatproceso = 3
                    AND e.subsubcatproceso_idsubsubcatproceso = 2
                    LIMIT 0,1
                   ) as etaIdevidencia,
                   
                   (SELECT e.idevidencia FROM evidencia AS e WHERE e.pedido_idpedido = pedido.idpedido 
                    AND e.catproceso_idcatproceso = 1
                    AND e.subcatproceso_idsubcatproceso = 3
                    AND e.subsubcatproceso_idsubsubcatproceso = 3
                    LIMIT 0,1
                   ) as etarealIdevidencia,
                   
                   (SELECT e.idevidencia FROM evidencia AS e WHERE e.pedido_idpedido = pedido.idpedido 
                    AND e.catproceso_idcatproceso = 1
                    AND e.subcatproceso_idsubcatproceso = 3
                    AND e.subsubcatproceso_idsubsubcatproceso = 4
                    LIMIT 0,1
                   ) as fechaMaduracionIdevidencia

             FROM pedido 
             INNER JOIN cliente as _cliente_idcliente ON _cliente_idcliente.idcliente = pedido.cliente_idcliente INNER JOIN destino as _destino_iddestino ON _destino_iddestino.iddestino = pedido.destino_iddestino 
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = pedido.created_by ` : ""} 
             WHERE pedido.is_deleted = false 

                  ${(+finalizados === 1) ? "" : `AND pedido.estatus != 'FINALIZADO'`}
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND pedido.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
        
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedido leíd@' });
    });
};

Pedido.findById = (idPedido, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT pedido.*, _cliente_idcliente.nombre as cliente_cliente_idcliente , _destino_iddestino.nombre as destino_destino_iddestino,
                _cliente_idcliente.logo as cliente_logo 
             FROM pedido 
             INNER JOIN cliente as _cliente_idcliente ON _cliente_idcliente.idcliente = pedido.cliente_idcliente INNER JOIN destino as _destino_iddestino ON _destino_iddestino.iddestino = pedido.destino_iddestino 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = pedido.created_by ` : ""} 
             WHERE pedido.is_deleted = false 
                  AND idpedido = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND pedido.created_by = ?` : ""}`
        keys = [idPedido];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedido encontrad@' });
    });
};

Pedido.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idpedido) AS count FROM pedido`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Pedido contabilizad@' });
    });
};

Pedido.exist = (idPedido, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM pedido WHERE idpedido = ?) AS exist`;
    keys = [idPedido];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Pedido verificad@' });
    });
};

Pedido.insert = (Pedido, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO pedido SET ?`;
    keys = [Pedido];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Pedido cread@' });
    });
};

Pedido.update = (Pedido, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE pedido SET ? WHERE idpedido = ? AND created_by = ?`;
        keys = [Pedido, Pedido.idpedido, created_by];
    } else {
        query = `UPDATE pedido SET ? WHERE idpedido = ?`;
        keys = [Pedido, Pedido.idpedido];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedido actualizad@' });
    });
};

Pedido.remove = (idpedido, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM pedido WHERE idpedido = ? AND created_by = ?`;
        keys = [idpedido, created_by];
    } else {
        query = `DELETE FROM pedido WHERE idpedido = ?`;
        keys = [idpedido];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedido eliminad@' });
    });
};

Pedido.logicRemove = (idpedido, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE pedido SET is_deleted = 1 WHERE idpedido = ? AND created_by = ?`;
        keys = [idpedido, created_by];
    } else {
        query = `UPDATE pedido SET is_deleted = 1 WHERE idpedido = ?`;
        keys = [idpedido];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Pedido eliminad@' });
    });
};

Pedido.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Pedido;
