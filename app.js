const express = require('express');
const connection = require('./config/db-connection');
const bodyParser = require('body-parser');
const cors = require('cors');
const morgan = require('morgan');
const passport = require('passport');
const http = require('http');
const compression = require('compression');
const dotenv = require('dotenv');
var CronJob = require('cron').CronJob;
var fs = require('fs-extra');

dotenv.config();

//Route importation.

const acopio = require('./routes/acopios');
const catalogoincidencia = require('./routes/catalogoincidencias');
const catproceso = require('./routes/catprocesos');
const catproceso_rol = require('./routes/catproceso_rols');
const cliente = require('./routes/clientes');
const dano = require('./routes/danos');
const departamento = require('./routes/departamentos');
const destino = require('./routes/destinos');
const documento = require('./routes/documentos');
const empresacorte = require('./routes/empresacortes');
const estado = require('./routes/estados');
const evidencia = require('./routes/evidencias');
const huerta = require('./routes/huertas');
const incidencia = require('./routes/incidencias');
const lote = require('./routes/lotes');
const materiaseca = require('./routes/materiasecas');
const monitoreopeso = require('./routes/monitoreopesos');
const muestrasdano = require('./routes/muestrasdanos');
const muestreolote = require('./routes/muestreolotes');
const municipio = require('./routes/municipios');
const pedido = require('./routes/pedidos');
const pedidolote = require('./routes/pedidolotes');
const peso = require('./routes/pesos');
const plantilla = require('./routes/plantillas');
const plantilla_catproceso = require('./routes/plantilla_catprocesos');
const plantilla_subcatproceso = require('./routes/plantilla_subcatprocesos');
const plantilla_subsubcatproceso = require('./routes/plantilla_subsubcatprocesos');
const recepcionacopio = require('./routes/recepcionacopios');
const reportegenerado = require('./routes/reportegenerados');
const si_alerta = require('./routes/si_alertas');
const si_device = require('./routes/si_devices');
const si_log = require('./routes/si_logs');
const si_modulo = require('./routes/si_modulos');
const si_permiso = require('./routes/si_permisos');
const si_rol = require('./routes/si_rols');
const si_rol_permiso = require('./routes/si_rol_permisos');
const si_sesion = require('./routes/si_sesions');
const si_sesionestado = require('./routes/si_sesionestados');
const si_user = require('./routes/si_users');
const si_user_rol = require('./routes/si_user_rols');
const subcatproceso = require('./routes/subcatprocesos');
const subcatproceso_rol = require('./routes/subcatproceso_rols');
const subsubcatproceso = require('./routes/subsubcatprocesos');
const subsubcatproceso_rol = require('./routes/subsubcatproceso_rols');
const calibre = require('./routes/calibres');
const appModel = require('./routes/apps');
/* const stripe = require('./routes/stripe'); */

const subdomain = '';
// const subdomain = '/';

// Express Instance
const app = express();

app.use(function (req, res, next) {
    req.mysql = connection;
    next();
});
// Stripe here because bodyParser is intefering with the body raw format
/* app.use(subdomain + '/api/stripe', stripe); */

// Middlewares
app.use(bodyParser.urlencoded({
    limit: '1000mb',
    extended: false
}));
app.use(bodyParser.json({limit: '1000mb'}));
app.use(express.json());
app.use(cors());
app.use(express.static('./public'));
app.use(compression());
app.use(morgan('dev'));
app.use(passport.initialize());

const _cors = {
    origin: ['http://localhost:4200', 'http://localhost:8000', 'http://127.0.0.1:8000', 'https://calidad.avotrack.com']
}
app.all('*', function(req, res, next) {
    console.log('req.headers.origin', req.headers.origin);
    let origin = req.headers.origin;
    if (_cors.origin.indexOf(origin) >= 0) {
        res.header('Access-Control-Allow-Origin', '*');
        res.header('Access-Control-Allow-Methods', 'POST, PUT, GET, OPTIONS, DELETE, PATCH');
    }
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    next();
});

// Call passport Strategy
require('./config/passport')(passport);


app.use(subdomain + '/api/acopio', acopio);
app.use(subdomain + '/api/catalogoincidencia', catalogoincidencia);
app.use(subdomain + '/api/catproceso', catproceso);
app.use(subdomain + '/api/catproceso_rol', catproceso_rol);
app.use(subdomain + '/api/cliente', cliente);
app.use(subdomain + '/api/dano', dano);
app.use(subdomain + '/api/departamento', departamento);
app.use(subdomain + '/api/destino', destino);
app.use(subdomain + '/api/documento', documento);
app.use(subdomain + '/api/empresacorte', empresacorte);
app.use(subdomain + '/api/estado', estado);
app.use(subdomain + '/api/evidencia', evidencia);
app.use(subdomain + '/api/huerta', huerta);
app.use(subdomain + '/api/incidencia', incidencia);
app.use(subdomain + '/api/lote', lote);
app.use(subdomain + '/api/materiaseca', materiaseca);
app.use(subdomain + '/api/monitoreopeso', monitoreopeso);
app.use(subdomain + '/api/muestrasdano', muestrasdano);
app.use(subdomain + '/api/muestreolote', muestreolote);
app.use(subdomain + '/api/municipio', municipio);
app.use(subdomain + '/api/pedido', pedido);
app.use(subdomain + '/api/pedidolote', pedidolote);
app.use(subdomain + '/api/peso', peso);
app.use(subdomain + '/api/plantilla', plantilla);
app.use(subdomain + '/api/plantilla_catproceso', plantilla_catproceso);
app.use(subdomain + '/api/plantilla_subcatproceso', plantilla_subcatproceso);
app.use(subdomain + '/api/plantilla_subsubcatproceso', plantilla_subsubcatproceso);
app.use(subdomain + '/api/recepcionacopio', recepcionacopio);
app.use(subdomain + '/api/reportegenerado', reportegenerado);
app.use(subdomain + '/api/si_alerta', si_alerta);
app.use(subdomain + '/api/si_device', si_device);
app.use(subdomain + '/api/si_log', si_log);
app.use(subdomain + '/api/si_modulo', si_modulo);
app.use(subdomain + '/api/si_permiso', si_permiso);
app.use(subdomain + '/api/si_rol', si_rol);
app.use(subdomain + '/api/si_rol_permiso', si_rol_permiso);
app.use(subdomain + '/api/si_sesion', si_sesion);
app.use(subdomain + '/api/si_sesionestado', si_sesionestado);
app.use(subdomain + '/api/si_user', si_user);
app.use(subdomain + '/api/si_user_rol', si_user_rol);
app.use(subdomain + '/api/subcatproceso', subcatproceso);
app.use(subdomain + '/api/subcatproceso_rol', subcatproceso_rol);
app.use(subdomain + '/api/subsubcatproceso', subsubcatproceso);
app.use(subdomain + '/api/subsubcatproceso_rol', subsubcatproceso_rol);
app.use(subdomain + '/api/calibre', calibre);

app.use(subdomain + '/api/app', appModel);

// WEBSOCKET
var clients = {};

var server = http.createServer(app);
var io = require("socket.io").listen(server, { origins: '*:*'});

server.listen(process.env.PORT || 3000, () => {
    console.log(' [*] Listening on 0.0.0.0:' + (process.env.PORT));
});
io.on("connect", (socket) => {
    console.log("Connected client on port %s.");
    clients[socket.id] = socket;

    socket.on("message", (message) => {
        console.log("[server](message): %s", JSON.stringify(message));
        io.emit("message", message);
    });

    socket.on("disconnect", () => {
        console.log("Client disconnected");
    });
});

//** REMUEVE ARCHIVOS CADUCADOS
new CronJob('00 00 00 * * *', function() {
    
    var fecha = new Date();
    console.log('Job Runed Every Midnight:', fecha);

    // ELIMINAR REGISTROS VIEJOS DE LOGS Y ALERTAS
    var fechaAnterior = fecha.setDate(fecha.getDate() -60); // 2 MESES ATRÁS
    var fechaSeteada = new Date(fechaAnterior);
    let month = fechaSeteada.getMonth() + 1;
    let day = fechaSeteada.getDate();
    let year = fechaSeteada.getFullYear();
    if (+month < 10) {
        month = "0" + month.toString();
    }
    if (+day < 10) {
        day = "0" + day.toString();
    }
    var fechaformateada = `${year}-${month}-${day}`;

    // LIMPIA LOGS
    query = 'DELETE FROM si_log WHERE created_at < ?';
    keys = [fechaformateada];

    connection.query(query, keys, (error, log) => {
        if(error) 
            console.error("ERROR. Un error ha ocurrido mientras la rutina diaria se ejecutaba - ELIMINAR LOGS VIEJOS");
        else {
            console.log("Rutina diaria ejecutada - ELIMINAR LOGS VIEJOS", log);
        }
    });

    // LIMPIA ALERTAS
    query = 'DELETE FROM si_alerta WHERE created_at < ?';
    keys = [fechaformateada];

    connection.query(query, keys, (error, alerta) => {
        if(error) 
            console.error("ERROR. Un error ha ocurrido mientras la rutina diaria se ejecutaba - ELIMINAR ALERTAS VIEJAS");
        else {
            console.log("Rutina diaria ejecutada - ELIMINAR ALERTAS VIEJAS", alerta);
        }
    });

    // LIMPIA SESIONESESTADO
    query = 'DELETE FROM si_sesionestado WHERE created_at < ?';
    keys = [fechaformateada];

    connection.query(query, keys, (error, alerta) => {
        if(error) 
            console.error("ERROR. Un error ha ocurrido mientras la rutina diaria se ejecutaba - ELIMINAR ESTADOS DE SESIÓN VIEJOS");
        else {
            console.log("Rutina diaria ejecutada - ELIMINAR ESTADOS DE SESIÓN VIEJOS", alerta);
        }
    });
}, null, true, 'America/Mexico_City');

