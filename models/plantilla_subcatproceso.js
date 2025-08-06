const Plantilla_subcatproceso = {};

Plantilla_subcatproceso.findByIdPlantilla = (idPlantilla, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla_subcatproceso.*, _plantilla_idplantilla.nombre as plantilla_plantilla_idplantilla , _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso 
             FROM plantilla_subcatproceso 
             INNER JOIN plantilla as _plantilla_idplantilla ON _plantilla_idplantilla.idplantilla = plantilla_subcatproceso.plantilla_idplantilla INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = plantilla_subcatproceso.subcatproceso_idsubcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla_subcatproceso.created_by ` : ""} 
             WHERE plantilla_subcatproceso.is_deleted = false 
                  AND plantilla_subcatproceso.plantilla_idplantilla = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla_subcatproceso.created_by = ?` : ""}`
        keys = [idPlantilla];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subcatproceso encontrad@' });
    });
};

Plantilla_subcatproceso.findByIdSubcatproceso = (idSubcatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla_subcatproceso.*, _plantilla_idplantilla.nombre as plantilla_plantilla_idplantilla , _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso 
             FROM plantilla_subcatproceso 
             INNER JOIN plantilla as _plantilla_idplantilla ON _plantilla_idplantilla.idplantilla = plantilla_subcatproceso.plantilla_idplantilla INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = plantilla_subcatproceso.subcatproceso_idsubcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla_subcatproceso.created_by ` : ""} 
             WHERE plantilla_subcatproceso.is_deleted = false 
                  AND plantilla_subcatproceso.subcatproceso_idsubcatproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla_subcatproceso.created_by = ?` : ""}`
        keys = [idSubcatproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subcatproceso encontrad@' });
    });
};

Plantilla_subcatproceso.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla_subcatproceso.*, _plantilla_idplantilla.nombre as plantilla_plantilla_idplantilla , _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso 
             FROM plantilla_subcatproceso 
             INNER JOIN plantilla as _plantilla_idplantilla ON _plantilla_idplantilla.idplantilla = plantilla_subcatproceso.plantilla_idplantilla INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = plantilla_subcatproceso.subcatproceso_idsubcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla_subcatproceso.created_by ` : ""} 
             WHERE plantilla_subcatproceso.is_deleted = false 
                  AND plantilla_subcatproceso.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla_subcatproceso.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subcatproceso leíd@' });
    });
};

Plantilla_subcatproceso.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla_subcatproceso.*, _plantilla_idplantilla.nombre as plantilla_plantilla_idplantilla , _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso 
             FROM plantilla_subcatproceso 
             INNER JOIN plantilla as _plantilla_idplantilla ON _plantilla_idplantilla.idplantilla = plantilla_subcatproceso.plantilla_idplantilla INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = plantilla_subcatproceso.subcatproceso_idsubcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla_subcatproceso.created_by ` : ""} 
             WHERE plantilla_subcatproceso.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla_subcatproceso.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subcatproceso leíd@' });
    });
};

Plantilla_subcatproceso.findById = (idPlantilla_subcatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla_subcatproceso.*, _plantilla_idplantilla.nombre as plantilla_plantilla_idplantilla , _subcatproceso_idsubcatproceso.nombre as subcatproceso_subcatproceso_idsubcatproceso 
             FROM plantilla_subcatproceso 
             INNER JOIN plantilla as _plantilla_idplantilla ON _plantilla_idplantilla.idplantilla = plantilla_subcatproceso.plantilla_idplantilla INNER JOIN subcatproceso as _subcatproceso_idsubcatproceso ON _subcatproceso_idsubcatproceso.idsubcatproceso = plantilla_subcatproceso.subcatproceso_idsubcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla_subcatproceso.created_by ` : ""} 
             WHERE plantilla_subcatproceso.is_deleted = false 
                  AND idplantilla_subcatproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla_subcatproceso.created_by = ?` : ""}`
        keys = [idPlantilla_subcatproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subcatproceso encontrad@' });
    });
};

Plantilla_subcatproceso.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idplantilla_subcatproceso) AS count FROM plantilla_subcatproceso`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subcatproceso contabilizad@' });
    });
};

Plantilla_subcatproceso.exist = (idPlantilla_subcatproceso, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM plantilla_subcatproceso WHERE idplantilla_subcatproceso = ?) AS exist`;
    keys = [idPlantilla_subcatproceso];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subcatproceso verificad@' });
    });
};

Plantilla_subcatproceso.insert = (Plantilla_subcatproceso, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO plantilla_subcatproceso SET ?`;
    keys = [Plantilla_subcatproceso];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subcatproceso cread@' });
    });
};

Plantilla_subcatproceso.update = (Plantilla_subcatproceso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE plantilla_subcatproceso SET ? WHERE idplantilla_subcatproceso = ? AND created_by = ?`;
        keys = [Plantilla_subcatproceso, Plantilla_subcatproceso.idplantilla_subcatproceso, created_by];
    } else {
        query = `UPDATE plantilla_subcatproceso SET ? WHERE idplantilla_subcatproceso = ?`;
        keys = [Plantilla_subcatproceso, Plantilla_subcatproceso.idplantilla_subcatproceso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subcatproceso actualizad@' });
    });
};

Plantilla_subcatproceso.removeByIdPlantilla = (plantilla_idplantilla, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM plantilla_subcatproceso WHERE plantilla_idplantilla = ? AND created_by = ?`;
        keys = [plantilla_idplantilla, created_by];
    } else {
        query = `DELETE FROM plantilla_subcatproceso WHERE plantilla_idplantilla = ?`;
        keys = [plantilla_idplantilla];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subcatproceso eliminad@' });
    });
};

Plantilla_subcatproceso.remove = (idplantilla_subcatproceso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM plantilla_subcatproceso WHERE idplantilla_subcatproceso = ? AND created_by = ?`;
        keys = [idplantilla_subcatproceso, created_by];
    } else {
        query = `DELETE FROM plantilla_subcatproceso WHERE idplantilla_subcatproceso = ?`;
        keys = [idplantilla_subcatproceso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subcatproceso eliminad@' });
    });
};

Plantilla_subcatproceso.logicRemove = (idplantilla_subcatproceso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE plantilla_subcatproceso SET is_deleted = 1 WHERE idplantilla_subcatproceso = ? AND created_by = ?`;
        keys = [idplantilla_subcatproceso, created_by];
    } else {
        query = `UPDATE plantilla_subcatproceso SET is_deleted = 1 WHERE idplantilla_subcatproceso = ?`;
        keys = [idplantilla_subcatproceso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_subcatproceso eliminad@' });
    });
};

Plantilla_subcatproceso.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Plantilla_subcatproceso;
