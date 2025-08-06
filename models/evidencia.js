const Evidencia = {};


Evidencia.findByIdPedido = (idpedido, idcatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT evidencia.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso , _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso , _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso
             FROM evidencia 
             
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = evidencia.catproceso_idcatproceso 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = evidencia.subcatproceso_idsubcatproceso 
             LEFT JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = evidencia.subsubcatproceso_idsubsubcatproceso               
              
             ${user.estado_idestado ? `
             INNER JOIN si_user as _si_user ON _si_user.idsi_user = evidencia.created_by ` : ""} 
             WHERE evidencia.is_deleted = false 
                  AND evidencia.pedido_idpedido = ? 
                  ${+idcatproceso ? `AND evidencia.catproceso_idcatproceso = ?  ` : ""}
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND evidencia.created_by = ?` : ""}`
        keys = [idpedido];
        +idcatproceso ? keys.push(idcatproceso) : null;
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Evidencia encontrad@' });
    });
};

Evidencia.findByIdCatproceso = (idCatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT evidencia.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso , _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso , _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso , _pedidolote_idpedidolote.idpedidolote as pedidolote_pedidolote_idpedidolote 
             FROM evidencia 
             
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = evidencia.catproceso_idcatproceso 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = evidencia.subcatproceso_idsubcatproceso 
             LEFT JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = evidencia.subsubcatproceso_idsubsubcatproceso 
             INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = evidencia.pedidolote_idpedidolote 
              
              
             ${user.estado_idestado ? `
             INNER JOIN si_user as _si_user ON _si_user.idsi_user = evidencia.created_by ` : ""} 
             WHERE evidencia.is_deleted = false 
                  AND evidencia.catproceso_idcatproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND evidencia.created_by = ?` : ""}`
        keys = [idCatproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Evidencia encontrad@' });
    });
};

Evidencia.findByIdPedidolote = (idPedidolote, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT evidencia.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso , _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso , _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso , _pedidolote_idpedidolote.idpedidolote as pedidolote_pedidolote_idpedidolote 
             FROM evidencia 
             
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = evidencia.catproceso_idcatproceso 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = evidencia.subcatproceso_idsubcatproceso 
             LEFT JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = evidencia.subsubcatproceso_idsubsubcatproceso 
             INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = evidencia.pedidolote_idpedidolote 
              
              
             ${user.estado_idestado ? `
             INNER JOIN si_user as _si_user ON _si_user.idsi_user = evidencia.created_by ` : ""} 
             WHERE evidencia.is_deleted = false 
                  AND evidencia.pedidolote_idpedidolote = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND evidencia.created_by = ?` : ""}`
        keys = [idPedidolote];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Evidencia encontrad@' });
    });
};

Evidencia.findByIdSubcatproceso = (idSubcatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT evidencia.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso , _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso , _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso , _pedidolote_idpedidolote.idpedidolote as pedidolote_pedidolote_idpedidolote 
             FROM evidencia 
             
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = evidencia.catproceso_idcatproceso 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = evidencia.subcatproceso_idsubcatproceso 
             LEFT JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = evidencia.subsubcatproceso_idsubsubcatproceso 
             INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = evidencia.pedidolote_idpedidolote 
              
              
             ${user.estado_idestado ? `
             INNER JOIN si_user as _si_user ON _si_user.idsi_user = evidencia.created_by ` : ""} 
             WHERE evidencia.is_deleted = false 
                  AND evidencia.subcatproceso_idsubcatproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND evidencia.created_by = ?` : ""}`
        keys = [idSubcatproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Evidencia encontrad@' });
    });
};

Evidencia.findByIdSubsubcatproceso = (idSubsubcatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT evidencia.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso , _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso , _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso , _pedidolote_idpedidolote.idpedidolote as pedidolote_pedidolote_idpedidolote 
             FROM evidencia 
             
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = evidencia.catproceso_idcatproceso 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = evidencia.subcatproceso_idsubcatproceso 
             LEFT JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = evidencia.subsubcatproceso_idsubsubcatproceso 
             INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = evidencia.pedidolote_idpedidolote 
              
              
             ${user.estado_idestado ? `
             INNER JOIN si_user as _si_user ON _si_user.idsi_user = evidencia.created_by ` : ""} 
             WHERE evidencia.is_deleted = false 
                  AND evidencia.subsubcatproceso_idsubsubcatproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND evidencia.created_by = ?` : ""}`
        keys = [idSubsubcatproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Evidencia encontrad@' });
    });
};

Evidencia.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT evidencia.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso , _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso , _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso , _pedidolote_idpedidolote.idpedidolote as pedidolote_pedidolote_idpedidolote 
             FROM evidencia 
             
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = evidencia.catproceso_idcatproceso 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = evidencia.subcatproceso_idsubcatproceso 
             LEFT JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = evidencia.subsubcatproceso_idsubsubcatproceso 
             INNER JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = evidencia.pedidolote_idpedidolote 
              
              
             ${user.estado_idestado ? `
             INNER JOIN si_user as _si_user ON _si_user.idsi_user = evidencia.created_by ` : ""} 
             WHERE evidencia.is_deleted = false 
                  AND evidencia.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND evidencia.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Evidencia leíd@' });
    });
};

Evidencia.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT evidencia.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso , _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso , _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso , _pedidolote_idpedidolote.idpedidolote as pedidolote_pedidolote_idpedidolote 
             FROM evidencia 
             
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = evidencia.catproceso_idcatproceso 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = evidencia.subcatproceso_idsubcatproceso 
             LEFT JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = evidencia.subsubcatproceso_idsubsubcatproceso 
             LEFT JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = evidencia.pedidolote_idpedidolote 
              
              
             ${user.estado_idestado ? `
             INNER JOIN si_user as _si_user ON _si_user.idsi_user = evidencia.created_by ` : ""} 
             WHERE evidencia.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND evidencia.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Evidencia leíd@' });
    });
};

Evidencia.findById = (idEvidencia, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT evidencia.*, _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso , _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso , _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso , _pedidolote_idpedidolote.idpedidolote as pedidolote_pedidolote_idpedidolote 
             FROM evidencia 
             
             INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = evidencia.catproceso_idcatproceso 
             INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = evidencia.subcatproceso_idsubcatproceso 
             LEFT JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = evidencia.subsubcatproceso_idsubsubcatproceso 
             LEFT JOIN pedidolote as _pedidolote_idpedidolote ON _pedidolote_idpedidolote.idpedidolote = evidencia.pedidolote_idpedidolote 
              
              
             ${user.estado_idestado ? `
             INNER JOIN si_user as _si_user ON _si_user.idsi_user = evidencia.created_by ` : ""} 
             WHERE idevidencia = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND evidencia.created_by = ?` : ""}`
        keys = [idEvidencia];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Evidencia encontrad@' });
    });
};

Evidencia.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idevidencia) AS count FROM evidencia`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Evidencia contabilizad@' });
    });
};

Evidencia.exist = (idEvidencia, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM evidencia WHERE idevidencia = ?) AS exist`;
    keys = [idEvidencia];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Evidencia verificad@' });
    });
};

Evidencia.insert = (Evidencia, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO evidencia SET ?`;
    keys = [Evidencia];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else {
            console.log('Evidencia', Evidencia);
            // LÓGICA PARA SI ES FECHA MADURACIÓN - SEGUIMIENTO - MUESTRAS TESTIGO SE FINALIZE EL PEDIDO Y SE ESTABLESCA FECHA DE MADURACIÓN
            if (+Evidencia.catproceso_idcatproceso === 1 &&
                +Evidencia.subcatproceso_idsubcatproceso === 3 &&
                +Evidencia.subsubcatproceso_idsubsubcatproceso === 4
                ) {
                    const fechamaduracion = new Date();

                    query = `UPDATE pedido SET estatus = 'FINALIZADO', fechamaduracion = ? WHERE idpedido = ?`;
                    keys = [fechamaduracion, Evidencia.pedido_idpedido];
                
                    connection.query(query, keys, (error, result) => {
                        if(error) 
                            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
                        else {   
                            return next(null, { success: true, result: result, message: 'Evidencia creada y pedido finalizado' });
                        }
                    });
            } else {
                return next(null, { success: true, result: result, message: 'Evidencia creada' });
            }
        }
    });
};

Evidencia.update = (Evidencia, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE evidencia SET ? WHERE idevidencia = ? AND created_by = ?`;
        keys = [Evidencia, Evidencia.idevidencia, created_by];
    } else {
        query = `UPDATE evidencia SET ? WHERE idevidencia = ?`;
        keys = [Evidencia, Evidencia.idevidencia];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Evidencia actualizad@' });
    });
};

Evidencia.remove = (idevidencia, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM evidencia WHERE idevidencia = ? AND created_by = ?`;
        keys = [idevidencia, created_by];
    } else {
        query = `DELETE FROM evidencia WHERE idevidencia = ?`;
        keys = [idevidencia];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Evidencia eliminad@' });
    });
};

Evidencia.logicRemove = (idevidencia, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE evidencia SET is_deleted = 1 WHERE idevidencia = ? AND created_by = ?`;
        keys = [idevidencia, created_by];
    } else {
        query = `UPDATE evidencia SET is_deleted = 1 WHERE idevidencia = ?`;
        keys = [idevidencia];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Evidencia eliminad@' });
    });
};

Evidencia.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Evidencia;
