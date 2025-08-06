const Plantilla_subsubcatproceso = {};

Plantilla_subsubcatproceso.findByIdPlantilla = (idPlantilla, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla_subsubcatproceso.*, _plantilla_idplantilla.nombre as plantilla_plantilla_idplantilla , _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso 
             FROM plantilla_subsubcatproceso 
             INNER JOIN plantilla as _plantilla_idplantilla ON _plantilla_idplantilla.idplantilla = plantilla_subsubcatproceso.plantilla_idplantilla INNER JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = plantilla_subsubcatproceso.subsubcatproceso_idsubsubcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla_subsubcatproceso.created_by ` : ""} 
             WHERE plantilla_subsubcatproceso.is_deleted = false 
                  AND plantilla_subsubcatproceso.plantilla_idplantilla = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla_subsubcatproceso.created_by = ?` : ""}`
        keys = [idPlantilla];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subsubcatproceso encontrad@' });
    });
};

Plantilla_subsubcatproceso.findByIdSubsubcatproceso = (idSubsubcatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla_subsubcatproceso.*, _plantilla_idplantilla.nombre as plantilla_plantilla_idplantilla , _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso 
             FROM plantilla_subsubcatproceso 
             INNER JOIN plantilla as _plantilla_idplantilla ON _plantilla_idplantilla.idplantilla = plantilla_subsubcatproceso.plantilla_idplantilla INNER JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = plantilla_subsubcatproceso.subsubcatproceso_idsubsubcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla_subsubcatproceso.created_by ` : ""} 
             WHERE plantilla_subsubcatproceso.is_deleted = false 
                  AND plantilla_subsubcatproceso.subsubcatproceso_idsubsubcatproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla_subsubcatproceso.created_by = ?` : ""}`
        keys = [idSubsubcatproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subsubcatproceso encontrad@' });
    });
};

Plantilla_subsubcatproceso.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla_subsubcatproceso.*, _plantilla_idplantilla.nombre as plantilla_plantilla_idplantilla , _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso 
             FROM plantilla_subsubcatproceso 
             INNER JOIN plantilla as _plantilla_idplantilla ON _plantilla_idplantilla.idplantilla = plantilla_subsubcatproceso.plantilla_idplantilla INNER JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = plantilla_subsubcatproceso.subsubcatproceso_idsubsubcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla_subsubcatproceso.created_by ` : ""} 
             WHERE plantilla_subsubcatproceso.is_deleted = false 
                  AND plantilla_subsubcatproceso.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla_subsubcatproceso.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subsubcatproceso leíd@' });
    });
};

Plantilla_subsubcatproceso.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla_subsubcatproceso.*, _plantilla_idplantilla.nombre as plantilla_plantilla_idplantilla , _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso 
             FROM plantilla_subsubcatproceso 
             INNER JOIN plantilla as _plantilla_idplantilla ON _plantilla_idplantilla.idplantilla = plantilla_subsubcatproceso.plantilla_idplantilla INNER JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = plantilla_subsubcatproceso.subsubcatproceso_idsubsubcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla_subsubcatproceso.created_by ` : ""} 
             WHERE plantilla_subsubcatproceso.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla_subsubcatproceso.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subsubcatproceso leíd@' });
    });
};

Plantilla_subsubcatproceso.findById = (idPlantilla_subsubcatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla_subsubcatproceso.*, _plantilla_idplantilla.nombre as plantilla_plantilla_idplantilla , _subsubcatproceso_idsubsubcatproceso.nombre as subsubcatproceso_subsubcatproceso_idsubsubcatproceso 
             FROM plantilla_subsubcatproceso 
             INNER JOIN plantilla as _plantilla_idplantilla ON _plantilla_idplantilla.idplantilla = plantilla_subsubcatproceso.plantilla_idplantilla INNER JOIN subsubcatproceso as _subsubcatproceso_idsubsubcatproceso ON _subsubcatproceso_idsubsubcatproceso.idsubsubcatproceso = plantilla_subsubcatproceso.subsubcatproceso_idsubsubcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla_subsubcatproceso.created_by ` : ""} 
             WHERE plantilla_subsubcatproceso.is_deleted = false 
                  AND idplantilla_subsubcatproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla_subsubcatproceso.created_by = ?` : ""}`
        keys = [idPlantilla_subsubcatproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subsubcatproceso encontrad@' });
    });
};

Plantilla_subsubcatproceso.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idplantilla_subsubcatproceso) AS count FROM plantilla_subsubcatproceso`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subsubcatproceso contabilizad@' });
    });
};

Plantilla_subsubcatproceso.exist = (idPlantilla_subsubcatproceso, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM plantilla_subsubcatproceso WHERE idplantilla_subsubcatproceso = ?) AS exist`;
    keys = [idPlantilla_subsubcatproceso];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subsubcatproceso verificad@' });
    });
};

Plantilla_subsubcatproceso.insert = (Plantilla_subsubcatproceso, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO plantilla_subsubcatproceso SET ?`;
    keys = [Plantilla_subsubcatproceso];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subsubcatproceso cread@' });
    });
};

Plantilla_subsubcatproceso.update = (Plantilla_subsubcatproceso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE plantilla_subsubcatproceso SET ? WHERE idplantilla_subsubcatproceso = ? AND created_by = ?`;
        keys = [Plantilla_subsubcatproceso, Plantilla_subsubcatproceso.idplantilla_subsubcatproceso, created_by];
    } else {
        query = `UPDATE plantilla_subsubcatproceso SET ? WHERE idplantilla_subsubcatproceso = ?`;
        keys = [Plantilla_subsubcatproceso, Plantilla_subsubcatproceso.idplantilla_subsubcatproceso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subsubcatproceso actualizad@' });
    });
};

Plantilla_subsubcatproceso.removeByIdPlantilla = (plantilla_idplantilla, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM plantilla_subsubcatproceso WHERE plantilla_idplantilla = ? AND created_by = ?`;
        keys = [plantilla_idplantilla, created_by];
    } else {
        query = `DELETE FROM plantilla_subsubcatproceso WHERE plantilla_idplantilla = ?`;
        keys = [plantilla_idplantilla];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subsubcatproceso eliminad@' });
    });
};

Plantilla_subsubcatproceso.remove = (idplantilla_subsubcatproceso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM plantilla_subsubcatproceso WHERE idplantilla_subsubcatproceso = ? AND created_by = ?`;
        keys = [idplantilla_subsubcatproceso, created_by];
    } else {
        query = `DELETE FROM plantilla_subsubcatproceso WHERE idplantilla_subsubcatproceso = ?`;
        keys = [idplantilla_subsubcatproceso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subsubcatproceso eliminad@' });
    });
};

Plantilla_subsubcatproceso.logicRemove = (idplantilla_subsubcatproceso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE plantilla_subsubcatproceso SET is_deleted = 1 WHERE idplantilla_subsubcatproceso = ? AND created_by = ?`;
        keys = [idplantilla_subsubcatproceso, created_by];
    } else {
        query = `UPDATE plantilla_subsubcatproceso SET is_deleted = 1 WHERE idplantilla_subsubcatproceso = ?`;
        keys = [idplantilla_subsubcatproceso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subsubcatproceso eliminad@' });
    });
};

Plantilla_subsubcatproceso.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Plantilla_subsubcatproceso;
