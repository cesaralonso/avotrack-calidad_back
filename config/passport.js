const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const connection = require('./db-connection');

module.exports = passport => {
    var opts = {};
    opts.jwtFromRequest = ExtractJwt.fromAuthHeaderWithScheme('jwt');
    opts.secretOrKey = process.env.SECRET_PASSWORD || 'mysecretpassword';
    
    passport.use(new JwtStrategy(opts, function(jwt_payload, done) {

        if ( !connection )
            return done('Connection refused');

            connection.query(`SELECT si_user.*
                                FROM si_user 
                                WHERE si_user.idsi_user = ? 
                                HAVING si_user.is_deleted IS NULL OR si_user.is_deleted = false`, [jwt_payload.idsi_user], (error, result) => {

                if ( error ) {
                    return done(error);
                }
                if (result[0]) {

                    let user = result[0];

                    user.idsi_sesion = jwt_payload.idsesion || 0;

                    let _super = user.super;
                    let _query = '';

                    if (!_super) {
                        _query = `SELECT r.nombre as rol, m.nombre, p.acceso, m.is_deleted, p.writeable, p.deleteable, p.readable, p.updateable, p.write_own, p.delete_own, p.read_own, p.update_own
                        FROM si_user as u 
                        INNER JOIN si_user_rol as ur ON ur.si_user_idsi_user = u.idsi_user 
                        INNER JOIN si_rol as r ON r.idsi_rol = ur.si_rol_idsi_rol 
                        INNER JOIN si_rol_permiso as rp ON rp.si_rol_idsi_rol = r.idsi_rol 
                        INNER JOIN si_permiso as p ON p.idsi_permiso = rp.si_permiso_idsi_permiso 
                        INNER JOIN si_modulo as m ON m.idsi_modulo = p.si_modulo_idsi_modulo 
                        WHERE u.idsi_user = ? HAVING m.is_deleted IS NULL OR m.is_deleted = false`;
                    } else {
                        _query = `SELECT m.nombre FROM si_modulo as m`;
                    }

                    connection.query(_query, [jwt_payload.idsi_user], (error, modules) => {

                        if ( error ) {
                            return done(error);
                        }

                        if (_super) {
                            modules.forEach(element => {
                                element.acceso = 1;
                                element.writeable = 1;
                                element.deleteable = 1;
                                element.readable = 1;
                                element.updateable = 1;
                                element.write_own = 0;
                                element.delete_own = 0;
                                element.read_own = 0;
                                element.update_own = 0;
                            });
                        }
                        
                        if ( modules.length > 0 ) {   
                            return done(null, {
                                success: true,
                                message: 'Autenticación correcta',
                                user: user,
                                modules: modules,
                                super: _super || 0
                            });
                        } else {
                            return done(null, {
                                success: false,
                                message: 'Sin permiso de acceso',
                                user: {},
                                modules: [],
                                super: 0
                            });
                        }

                    })
                } else {
                   return done(null, {
                                success: false,
                                message: 'Autenticación fallida',
                                user: {},
                                modules: [],
                                super: 0
                            });
                }
        })
    }));
}