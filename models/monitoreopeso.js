const Monitoreopeso = {};

Monitoreopeso.findByIdPedido = (idPedido, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT monitoreopeso.*, _pedidolote_idpedidolote.idpedidolote as pedidolote_pedidolote_idpedidolote, 

            h.productor as huerta_productor, h.ggn as huerta_ggn, h.hue as huerta_hue, h.nombre as huerta_huerta_idhuerta,
            l.lote, l.fecha, l.kg, l.tipocorte, l.municipiolibre, l.destinosliberados, 
            _empresacorte_idempresacorte.nombre as empresacorte_empresacorte_idempresacorte , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca

             FROM monitoreopeso 
             INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = monitoreopeso.pedidolote_idpedidolote   
             INNER JOIN pedido as p on p.idpedido = _pedidolote_idpedidolote.pedido_idpedido

            INNER JOIN lote as l on l.idlote = _pedidolote_idpedidolote.lote_idlote
            INNER JOIN huerta as h on h.idhuerta = l.huerta_idhuerta 
            INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = l.materiaseca_idmateriaseca 
            INNER JOIN empresacorte as _empresacorte_idempresacorte ON _empresacorte_idempresacorte.idempresacorte = l.empresacorte_idempresacorte 
                    
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = monitoreopeso.created_by ` : ""} 
             WHERE monitoreopeso.is_deleted = false 
                  AND p.idpedido = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND monitoreopeso.created_by = ?` : ""}`
        keys = [idPedido];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Monitoreopeso encontrad@' });
    });
};

Monitoreopeso.findByIdPedidolote = (idPedidolote, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT monitoreopeso.*, _pedidolote_idpedidolote.idpedidolote as pedidolote_pedidolote_idpedidolote, 

            h.productor as huerta_productor, h.ggn as huerta_ggn, h.hue as huerta_hue, h.nombre as huerta_huerta_idhuerta,
            l.lote, l.fecha, l.kg, l.tipocorte, l.municipiolibre, l.destinosliberados, 
            _empresacorte_idempresacorte.nombre as empresacorte_empresacorte_idempresacorte , _materiaseca_idmateriaseca.ms as materiaseca_materiaseca_idmateriaseca

             FROM monitoreopeso 
             INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = monitoreopeso.pedidolote_idpedidolote 
            
            INNER JOIN lote as l on l.idlote = _pedidolote_idpedidolote.lote_idlote
            INNER JOIN huerta as h on h.idhuerta = l.huerta_idhuerta 
            INNER JOIN materiaseca as _materiaseca_idmateriaseca ON _materiaseca_idmateriaseca.idmateriaseca = l.materiaseca_idmateriaseca 
            INNER JOIN empresacorte as _empresacorte_idempresacorte ON _empresacorte_idempresacorte.idempresacorte = l.empresacorte_idempresacorte 
                    
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = monitoreopeso.created_by ` : ""} 
             WHERE monitoreopeso.is_deleted = false 
                  AND monitoreopeso.pedidolote_idpedidolote = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND monitoreopeso.created_by = ?` : ""}
                  ORDER BY monitoreopeso.numero ASC
                  `
        keys = [idPedidolote];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Monitoreopeso encontrad@' });
    });
};

Monitoreopeso.findByIdPeso = (idPeso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT monitoreopeso.*, _peso_idpeso.idpeso as peso_peso_idpeso 
             FROM monitoreopeso 
             INNER JOIN peso as _peso_idpeso ON _peso_idpeso.idpeso = monitoreopeso.peso_idpeso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = monitoreopeso.created_by ` : ""} 
             WHERE monitoreopeso.is_deleted = false 
                  AND monitoreopeso.peso_idpeso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND monitoreopeso.created_by = ?` : ""}`
        keys = [idPeso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Monitoreopeso encontrad@' });
    });
};

Monitoreopeso.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT monitoreopeso.*, _peso_idpeso.idpeso as peso_peso_idpeso 
             FROM monitoreopeso 
             INNER JOIN peso as _peso_idpeso ON _peso_idpeso.idpeso = monitoreopeso.peso_idpeso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = monitoreopeso.created_by ` : ""} 
             WHERE monitoreopeso.is_deleted = false 
                  AND monitoreopeso.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND monitoreopeso.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Monitoreopeso leíd@' });
    });
};

Monitoreopeso.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT monitoreopeso.*, _peso_idpeso.idpeso as peso_peso_idpeso 
             FROM monitoreopeso 
             INNER JOIN peso as _peso_idpeso ON _peso_idpeso.idpeso = monitoreopeso.peso_idpeso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = monitoreopeso.created_by ` : ""} 
             WHERE monitoreopeso.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND monitoreopeso.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Monitoreopeso leíd@' });
    });
};

Monitoreopeso.findById = (idMonitoreopeso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT monitoreopeso.*, _peso_idpeso.idpeso as peso_peso_idpeso 
             FROM monitoreopeso 
             INNER JOIN peso as _peso_idpeso ON _peso_idpeso.idpeso = monitoreopeso.peso_idpeso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = monitoreopeso.created_by ` : ""} 
             WHERE idmonitoreopeso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND monitoreopeso.created_by = ?` : ""}`
        keys = [idMonitoreopeso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Monitoreopeso encontrad@' });
    });
};

Monitoreopeso.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idmonitoreopeso) AS count FROM monitoreopeso`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Monitoreopeso contabilizad@' });
    });
};

Monitoreopeso.exist = (idMonitoreopeso, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM monitoreopeso WHERE idmonitoreopeso = ?) AS exist`;
    keys = [idMonitoreopeso];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Monitoreopeso verificad@' });
    });
};

Monitoreopeso.insert = (Monitoreopeso, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO monitoreopeso SET ?`;
    keys = [Monitoreopeso];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Monitoreopeso cread@' });
    });
};

Monitoreopeso.update = (Monitoreopeso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE monitoreopeso SET ? WHERE idmonitoreopeso = ? AND created_by = ?`;
        keys = [Monitoreopeso, Monitoreopeso.idmonitoreopeso, created_by];
    } else {
        query = `UPDATE monitoreopeso SET ? WHERE idmonitoreopeso = ?`;
        keys = [Monitoreopeso, Monitoreopeso.idmonitoreopeso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Monitoreopeso actualizad@' });
    });
};

Monitoreopeso.remove = (idmonitoreopeso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM monitoreopeso WHERE idmonitoreopeso = ? AND created_by = ?`;
        keys = [idmonitoreopeso, created_by];
    } else {
        query = `DELETE FROM monitoreopeso WHERE idmonitoreopeso = ?`;
        keys = [idmonitoreopeso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Monitoreopeso eliminad@' });
    });
};

Monitoreopeso.logicRemove = (idmonitoreopeso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE monitoreopeso SET is_deleted = 1 WHERE idmonitoreopeso = ? AND created_by = ?`;
        keys = [idmonitoreopeso, created_by];
    } else {
        query = `UPDATE monitoreopeso SET is_deleted = 1 WHERE idmonitoreopeso = ?`;
        keys = [idmonitoreopeso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Monitoreopeso eliminad@' });
    });
};

Monitoreopeso.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Monitoreopeso;
