const Plantilla_catproceso = {};

Plantilla_catproceso.findByIdCatproceso = (idCatproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla_catproceso.*, _plantilla_idplantilla.nombre as plantilla_plantilla_idplantilla , _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso 
             FROM plantilla_catproceso 
             INNER JOIN plantilla as _plantilla_idplantilla ON _plantilla_idplantilla.idplantilla = plantilla_catproceso.plantilla_idplantilla INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = plantilla_catproceso.catproceso_idcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla_catproceso.created_by ` : ""} 
             WHERE plantilla_catproceso.is_deleted = false 
                  AND plantilla_catproceso.catproceso_idcatproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla_catproceso.created_by = ?` : ""}`
        keys = [idCatproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_catproceso encontrad@' });
    });
};

Plantilla_catproceso.findByIdPlantilla = (idPlantilla, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla_catproceso.*, _plantilla_idplantilla.nombre as plantilla_plantilla_idplantilla , _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso 
             FROM plantilla_catproceso 
             INNER JOIN plantilla as _plantilla_idplantilla ON _plantilla_idplantilla.idplantilla = plantilla_catproceso.plantilla_idplantilla INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = plantilla_catproceso.catproceso_idcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla_catproceso.created_by ` : ""} 
             WHERE plantilla_catproceso.is_deleted = false 
                  AND plantilla_catproceso.plantilla_idplantilla = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla_catproceso.created_by = ?` : ""}`
        keys = [idPlantilla];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error)
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_catproceso encontrad@' });
    });
};

Plantilla_catproceso.findFromTo = (fechaDesde, fechaHasta, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla_catproceso.*, _plantilla_idplantilla.nombre as plantilla_plantilla_idplantilla , _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso 
             FROM plantilla_catproceso 
             INNER JOIN plantilla as _plantilla_idplantilla ON _plantilla_idplantilla.idplantilla = plantilla_catproceso.plantilla_idplantilla INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = plantilla_catproceso.catproceso_idcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla_catproceso.created_by ` : ""} 
             WHERE plantilla_catproceso.is_deleted = false 
                  AND plantilla_catproceso.created_at BETWEEN ? AND ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla_catproceso.created_by = ?` : ""}`
        keys = [fechaDesde, fechaHasta];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;
    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_catproceso leíd@' });
    });
};

Plantilla_catproceso.all = (user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla_catproceso.*, _plantilla_idplantilla.nombre as plantilla_plantilla_idplantilla , _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso 
             FROM plantilla_catproceso 
             INNER JOIN plantilla as _plantilla_idplantilla ON _plantilla_idplantilla.idplantilla = plantilla_catproceso.plantilla_idplantilla INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = plantilla_catproceso.catproceso_idcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla_catproceso.created_by ` : ""} 
             WHERE plantilla_catproceso.is_deleted = false 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla_catproceso.created_by = ?` : ""}`
        keys = [];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible leer registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_catproceso leíd@' });
    });
};

Plantilla_catproceso.findById = (idPlantilla_catproceso, user, only_own, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT plantilla_catproceso.*, _plantilla_idplantilla.nombre as plantilla_plantilla_idplantilla , _catproceso_idcatproceso.nombre as catproceso_catproceso_idcatproceso 
             FROM plantilla_catproceso 
             INNER JOIN plantilla as _plantilla_idplantilla ON _plantilla_idplantilla.idplantilla = plantilla_catproceso.plantilla_idplantilla INNER JOIN catproceso as _catproceso_idcatproceso ON _catproceso_idcatproceso.idcatproceso = plantilla_catproceso.catproceso_idcatproceso 
              
              
             ${user.estado_idestado ? `INNER JOIN si_user as _si_user ON _si_user.idsi_user = plantilla_catproceso.created_by ` : ""} 
             WHERE plantilla_catproceso.is_deleted = false 
                  AND idplantilla_catproceso = ? 
                  ${user.estado_idestado ? `AND _si_user.estado_idestado = ? ` : ""}
                  ${only_own ? `AND plantilla_catproceso.created_by = ?` : ""}`
        keys = [idPlantilla_catproceso];
        user.estado_idestado ? keys.push(user.estado_idestado) : null;
        only_own ? keys.push(user.idsi_user) : null;

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se encontraba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible encontrar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_catproceso encontrad@' });
    });
};

Plantilla_catproceso.count = (connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT COUNT(idplantilla_catproceso) AS count FROM plantilla_catproceso`;
    keys = [];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_catproceso contabilizad@' });
    });
};

Plantilla_catproceso.exist = (idPlantilla_catproceso, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `SELECT EXISTS(SELECT 1 FROM plantilla_catproceso WHERE idplantilla_catproceso = ?) AS exist`;
    keys = [idPlantilla_catproceso];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se leían registros' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_catproceso verificad@' });
    });
};

Plantilla_catproceso.insert = (Plantilla_catproceso, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    query = `INSERT INTO plantilla_catproceso SET ?`;
    keys = [Plantilla_catproceso];

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se creaba el registro' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_catproceso cread@' });
    });
};

Plantilla_catproceso.update = (Plantilla_catproceso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE plantilla_catproceso SET ? WHERE idplantilla_catproceso = ? AND created_by = ?`;
        keys = [Plantilla_catproceso, Plantilla_catproceso.idplantilla_catproceso, created_by];
    } else {
        query = `UPDATE plantilla_catproceso SET ? WHERE idplantilla_catproceso = ?`;
        keys = [Plantilla_catproceso, Plantilla_catproceso.idplantilla_catproceso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se actualizaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible actualizar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_catproceso actualizad@' });
    });
};

Plantilla_catproceso.removeByIdPlantilla = (plantilla_idplantilla, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM plantilla_catproceso WHERE plantilla_idplantilla = ? AND created_by = ?`;
        keys = [plantilla_idplantilla, created_by];
    } else {
        query = `DELETE FROM plantilla_catproceso WHERE plantilla_idplantilla = ?`;
        keys = [plantilla_idplantilla];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_catproceso eliminad@' });
    });
};

Plantilla_catproceso.remove = (idplantilla_catproceso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `DELETE FROM plantilla_catproceso WHERE idplantilla_catproceso = ? AND created_by = ?`;
        keys = [idplantilla_catproceso, created_by];
    } else {
        query = `DELETE FROM plantilla_catproceso WHERE idplantilla_catproceso = ?`;
        keys = [idplantilla_catproceso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_catproceso eliminad@' });
    });
};

Plantilla_catproceso.logicRemove = (idplantilla_catproceso, created_by, connection, next) => {
    if( !connection )
        return next('Connection refused');

    let query = '';
    let keys = [];
    if (created_by) {
        query = `UPDATE plantilla_catproceso SET is_deleted = 1 WHERE idplantilla_catproceso = ? AND created_by = ?`;
        keys = [idplantilla_catproceso, created_by];
    } else {
        query = `UPDATE plantilla_catproceso SET is_deleted = 1 WHERE idplantilla_catproceso = ?`;
        keys = [idplantilla_catproceso];
    }

    connection.query(query, keys, (error, result) => {
        if(error) 
            return next({ success: false, error: error, message: 'Un error ha ocurrido mientras se eliminaba el registro' });
        else if (result.affectedRows === 0)
            return next(null, { success: false, result: result, message: 'Solo es posible eliminar registros propios' });
        else
            return next(null, { success: true, result: result, message: 'Plantilla_catproceso eliminad@' });
    });
};

Plantilla_catproceso.response = (res, error, data) => {
    if ( error )
        res.status(500).json(error);
    else
        res.status(200).json(data);
};

module.exports = Plantilla_catproceso;
