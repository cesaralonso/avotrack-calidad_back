const Documento = {};

Documento.findByIdLote = (idLote, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT documento.*, _lote_idlote.lote as lote_lote_idlote, _huerta_idhuerta.nombre as huerta_huerta_idhuerta, _huerta_idhuerta.productor as huerta_productor
             FROM documento 
             INNER JOIN lote as _lote_idlote ON _lote_idlote.idlote = documento.lote_idlote 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = _lote_idlote.huerta_idhuerta 
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = documento.created_by ` : ""} 
             WHERE documento.is_deleted = false 
                  AND documento.lote_idlote = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND documento.created_by = ?` : ""}`
        keys = [idLote];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Documento encontrad@' });
    });
};

Documento.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT documento.*, _lote_idlote.lote as lote_lote_idlote 
             FROM documento 
             INNER JOIN lote as _lote_idlote ON _lote_idlote.idlote = documento.lote_idlote 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = documento.created_by ` : ""} 
             WHERE documento.is_deleted = false 
                  AND documento.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND documento.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Documento leíd@' });
    });
};

Documento.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT documento.*, _lote_idlote.lote as lote_lote_idlote, _huerta_idhuerta.nombre as huerta_huerta_idhuerta, _huerta_idhuerta.productor as huerta_productor
             FROM documento 
             INNER JOIN lote as _lote_idlote ON _lote_idlote.idlote = documento.lote_idlote 
             INNER JOIN huerta as _huerta_idhuerta ON _huerta_idhuerta.idhuerta = _lote_idlote.huerta_idhuerta 
              

             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = documento.created_by ` : ""} 
             WHERE documento.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND documento.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Documento leíd@' });
    });
};

Documento.findById = (idDocumento, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT documento.*, _lote_idlote.lote as lote_lote_idlote 
             FROM documento 
             INNER JOIN lote as _lote_idlote ON _lote_idlote.idlote = documento.lote_idlote 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = documento.created_by ` : ""} 
             WHERE iddocumento = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND documento.created_by = ?` : ""}`
        keys = [idDocumento];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Documento encontrad@' });
    });
};

Documento.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(iddocumento) AS count FROM documento`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Documento contabilizad@' });
    });
};

Documento.exist = (idDocumento, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM documento WHERE iddocumento = ?) AS exist`;
    keys = [idDocumento];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Documento verificad@' });
    });
};

Documento.insert = (Documento, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO documento SET ?`;
    keys = [Documento];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Documento cread@' });
    });
};

Documento.update = (Documento, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE documento SET ? WHERE iddocumento = ? AND created_by = ?`;
        keys = [Documento, Documento.iddocumento, created_by];
    } else {
        query = `UPDATE documento SET ? WHERE iddocumento = ?`;
        keys = [Documento, Documento.iddocumento];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Documento actualizad@' });
    });
};

Documento.remove = (iddocumento, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM documento WHERE iddocumento = ? AND created_by = ?`;
        keys = [iddocumento, created_by];
    } else {
        query = `DELETE FROM documento WHERE iddocumento = ?`;
        keys = [iddocumento];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Documento eliminad@' });
    });
};

Documento.logicRemove = (iddocumento, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE documento SET is_deleted = 1 WHERE iddocumento = ? AND created_by = ?`;
        keys = [iddocumento, created_by];
    } else {
        query = `UPDATE documento SET is_deleted = 1 WHERE iddocumento = ?`;
        keys = [iddocumento];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Documento eliminad@' });
    });
};

Documento.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Documento;
