-- phpMyAdmin SQL Dump
-- version 5.1.0
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 30-11-2023 a las 13:42:26
-- Versión del servidor: 10.4.18-MariaDB
-- Versión de PHP: 7.3.27

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `calidadroquin3_62728a600b84d`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `acopio`
--

CREATE TABLE `acopio` (
  `idacopio` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `nombre` varchar(145) NOT NULL COMMENT '1|Nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Acopio||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `calibre`
--

CREATE TABLE `calibre` (
  `idcalibre` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `nombre` varchar(45) NOT NULL COMMENT '1|Nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Calibre||';

--
-- Volcado de datos para la tabla `calibre`
--

INSERT INTO `calibre` (`idcalibre`, `nombre`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, '36\'s', 0, 1, '2022-06-24 19:00:35', '2022-06-24 19:00:35'),
(2, '40´s', 0, 1, '2022-06-24 19:00:40', '2022-06-24 19:00:40'),
(3, 'Extra', 0, 1, '2022-06-24 19:00:45', '2022-06-24 19:00:45');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `catalogoincidencia`
--

CREATE TABLE `catalogoincidencia` (
  `idcatalogoincidencia` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `nombre` varchar(45) NOT NULL COMMENT '1|Nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Catálogo incidencia||';

--
-- Volcado de datos para la tabla `catalogoincidencia`
--

INSERT INTO `catalogoincidencia` (`idcatalogoincidencia`, `nombre`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, 'QUEMADO', 0, 1, '2022-05-04 15:58:10', '2022-05-04 15:58:10'),
(2, 'CONGELADO', 0, 1, '2022-06-30 01:19:38', '2022-06-30 01:19:38');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `catproceso`
--

CREATE TABLE `catproceso` (
  `idcatproceso` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `nombre` varchar(85) NOT NULL COMMENT '1|Nombre',
  `max` int(2) NOT NULL DEFAULT 1 COMMENT '1|Máximo de capturas',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Categoria proceso-evidencia||';

--
-- Volcado de datos para la tabla `catproceso`
--

INSERT INTO `catproceso` (`idcatproceso`, `nombre`, `max`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, 'SEGUIMIENTO', 1, 0, 1, '2022-05-04 16:15:28', '2022-06-09 17:07:47'),
(2, 'PREENFRIADOS', 1, 0, 1, '2022-06-09 17:07:17', '2022-06-09 17:07:17'),
(3, 'LIBERACIÓN DE CARGA', 1, 0, 1, '2022-06-09 17:07:42', '2022-06-09 17:07:42');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `catproceso_rol`
--

CREATE TABLE `catproceso_rol` (
  `idcatproceso_rol` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `catproceso_idcatproceso` int(10) UNSIGNED NOT NULL COMMENT '1|Categoría|nombre',
  `si_rol_idsi_rol` int(10) UNSIGNED NOT NULL COMMENT '1|Rol |nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Categoria proceso-evidencia - Rol||';

--
-- Volcado de datos para la tabla `catproceso_rol`
--

INSERT INTO `catproceso_rol` (`idcatproceso_rol`, `catproceso_idcatproceso`, `si_rol_idsi_rol`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, 1, 1, 0, 1, '2022-05-04 16:15:49', '2022-05-04 16:15:49'),
(2, 2, 1, 0, 1, '2022-06-17 02:38:11', '2022-06-17 02:38:11'),
(3, 3, 1, 0, 1, '2022-06-17 02:40:56', '2022-06-17 02:40:56'),
(4, 1, 2, 1, 1, '2022-06-17 15:06:38', '2022-06-17 15:06:55'),
(5, 2, 2, 0, 1, '2022-06-17 15:06:49', '2022-06-17 15:06:49');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `cliente`
--

CREATE TABLE `cliente` (
  `idcliente` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `nombre` varchar(145) DEFAULT NULL COMMENT '1|Nombre',
  `rfc` varchar(13) DEFAULT NULL COMMENT '1|RFC',
  `razonsocial` varchar(145) DEFAULT NULL COMMENT '1|Razón social',
  `codigo` varchar(12) DEFAULT NULL COMMENT '1|Código',
  `logo` varchar(350) DEFAULT NULL COMMENT '1|Logotipo',
  `direccion` varchar(350) NOT NULL DEFAULT '-' COMMENT '1|Dirección',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Cliente||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `dano`
--

CREATE TABLE `dano` (
  `iddano` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `elaboro` varchar(145) NOT NULL COMMENT '1|Elaboró',
  `reviso` varchar(145) DEFAULT NULL COMMENT '1|Revisó',
  `autorizo` varchar(145) DEFAULT NULL COMMENT '1|Autorizó',
  `cantidad` int(3) NOT NULL COMMENT '1|Cantidad',
  `calibre` varchar(35) NOT NULL COMMENT '1|Calibre',
  `presentacion` varchar(45) NOT NULL COMMENT '1|Presentación',
  `total` float NOT NULL DEFAULT 0 COMMENT '1|Total',
  `promedio` float NOT NULL DEFAULT 0 COMMENT '1|Promedio',
  `dentro` float DEFAULT NULL COMMENT '1|Dentro',
  `fuera` float DEFAULT NULL COMMENT '1|Fuera',
  `pedidolote_idpedidolote` int(10) UNSIGNED NOT NULL COMMENT '1|No. de lote|**lote lote.idlote pedidolote.lote_idlote',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Monitoreo de daños||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `departamento`
--

CREATE TABLE `departamento` (
  `iddepartamento` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `nombre` varchar(45) NOT NULL COMMENT '1|Nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Departamento||';

--
-- Volcado de datos para la tabla `departamento`
--

INSERT INTO `departamento` (`iddepartamento`, `nombre`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, 'PREENFRIADO', 0, 1, '2022-05-04 16:13:24', '2022-05-04 16:13:24'),
(2, 'FRIOS', 0, 1, '2022-06-30 01:19:58', '2022-06-30 01:19:58');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `destino`
--

CREATE TABLE `destino` (
  `iddestino` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `nombre` varchar(45) NOT NULL COMMENT '1|Nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Destino||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `documento`
--

CREATE TABLE `documento` (
  `iddocumento` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `formato` set('IMAGEN','PDF','EXCEL','TXT') NOT NULL DEFAULT 'IMAGEN' COMMENT '1|Formato de archivo',
  `nombre` set('Certificado de movilización','Pesada de Báscula','Hoja de corte','Cartilla fitosanitaria') NOT NULL COMMENT '1|Nombre del documento',
  `src` varchar(245) NOT NULL COMMENT '1|Src',
  `lote_idlote` int(10) UNSIGNED NOT NULL COMMENT '1|No. de lote|lote',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Documentos||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `empresacorte`
--

CREATE TABLE `empresacorte` (
  `idempresacorte` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `nombre` varchar(85) NOT NULL COMMENT '1|Nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Empresa corte||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `estado`
--

CREATE TABLE `estado` (
  `idestado` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `nombre` varchar(45) NOT NULL COMMENT '1|Estado',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Estado||';

--
-- Volcado de datos para la tabla `estado`
--

INSERT INTO `estado` (`idestado`, `nombre`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, 'POR DEFINIR', 0, 1, '2021-07-09 15:51:29', '2021-07-09 15:51:29'),
(3, 'JALISCO', 0, 1, '2020-07-14 06:24:01', '2020-07-14 06:24:01'),
(4, 'MICHOACAN', 0, 1, '2020-07-14 06:24:08', '2020-07-14 06:24:08'),
(5, 'NAYARIT', 0, 1, '2020-07-16 17:32:25', '2020-07-16 17:32:25'),
(6, 'ESTADO DE MEXICO', 0, 1, '2020-07-16 17:32:46', '2020-07-16 17:32:46'),
(7, 'COLIMA', 0, 1, '2020-08-17 22:13:41', '2020-08-17 22:13:41');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `evidencia`
--

CREATE TABLE `evidencia` (
  `idevidencia` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `nombre` varchar(125) NOT NULL COMMENT '1|Nombre de evidencia',
  `principal` tinyint(1) NOT NULL DEFAULT 0 COMMENT '1|Es la principal',
  `url` varchar(245) NOT NULL COMMENT '1|Url',
  `elegida` tinyint(1) NOT NULL DEFAULT 0 COMMENT '1|Imágen elegida',
  `orden` int(2) NOT NULL DEFAULT 0 COMMENT '1|Órden',
  `catproceso_idcatproceso` int(10) UNSIGNED NOT NULL COMMENT '1|Categoría|nombre',
  `subcatproceso_idsubcatproceso` int(10) UNSIGNED NOT NULL COMMENT '1|Subcategoría|nombre',
  `subsubcatproceso_idsubsubcatproceso` int(10) UNSIGNED DEFAULT NULL COMMENT '1|Sub subcategoria|nombre',
  `pedidolote_idpedidolote` int(10) UNSIGNED DEFAULT NULL COMMENT '1|No. de Lote|lote',
  `pedido_idpedido` int(10) UNSIGNED NOT NULL COMMENT '1|Pedido|idpedido',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Evidencia foto||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `huerta`
--

CREATE TABLE `huerta` (
  `idhuerta` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `nombre` varchar(45) NOT NULL COMMENT '1|Nombre',
  `productor` varchar(145) NOT NULL COMMENT '1|Productor',
  `hue` varchar(45) NOT NULL COMMENT 'Registro Sagarpa HUE',
  `ggn` varchar(45) DEFAULT NULL COMMENT '1|GGN',
  `observaciones` varchar(145) DEFAULT NULL COMMENT '1|Observaciones',
  `municipio_idmunicipio` int(10) UNSIGNED NOT NULL COMMENT '1|Municipio|nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Huerta||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `incidencia`
--

CREATE TABLE `incidencia` (
  `idincidencia` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `estatus` set('INICIADO','RESUELTO') NOT NULL COMMENT '1|Estatus',
  `semana` int(2) NOT NULL COMMENT '1|Semana',
  `fecha` date NOT NULL COMMENT '1|Fecha',
  `departamento_iddepartamento` int(10) UNSIGNED NOT NULL COMMENT '1|Departamento|nombre',
  `catalogoincidencia_idcatalogoincidencia` int(10) UNSIGNED NOT NULL COMMENT '1|Evidencia|nombre',
  `descripcion` text NOT NULL COMMENT '1|Descripción',
  `responsable` varchar(45) NOT NULL COMMENT '1|Responsable',
  `seguimiento` varchar(45) DEFAULT NULL COMMENT '1|Seguimiento',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Incidencia||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `lote`
--

CREATE TABLE `lote` (
  `idlote` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `lote` varchar(45) NOT NULL COMMENT '1|No. de lote',
  `fecha` date NOT NULL COMMENT '1|Fecha',
  `kg` int(11) NOT NULL COMMENT '1|Kg',
  `tipocorte` varchar(45) NOT NULL COMMENT '1|Tipo de corte',
  `municipiolibre` tinyint(1) DEFAULT 0 COMMENT '1|Municipio libre',
  `destinosliberados` varchar(100) DEFAULT NULL COMMENT '1|Destinos liberados',
  `huerta_idhuerta` int(10) UNSIGNED NOT NULL COMMENT '1|Huerta|nombre',
  `empresacorte_idempresacorte` int(10) UNSIGNED NOT NULL COMMENT '1|Empresa de corte|nombre',
  `materiaseca_idmateriaseca` int(10) UNSIGNED NOT NULL COMMENT '1|Materia seca|ms',
  `muestreolote_idmuestreolote` int(10) UNSIGNED NOT NULL COMMENT '1|Muestreo de lote|idmuestreolote',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Recepción lote||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `materiaseca`
--

CREATE TABLE `materiaseca` (
  `idmateriaseca` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `s1ma` float DEFAULT NULL COMMENT '1|S1-MA',
  `s2ms` float DEFAULT NULL COMMENT '1|S2-MS',
  `s3ms` float DEFAULT NULL COMMENT '1|S3-MS',
  `s4ms` float DEFAULT NULL COMMENT '1|S4-MS',
  `s5ms` float DEFAULT NULL COMMENT '1|S5-MS',
  `ms` float NOT NULL COMMENT '1|MS',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación',
  `s1mh` float DEFAULT NULL COMMENT '1|PESO',
  `s1sp` float DEFAULT NULL COMMENT '1|PESO',
  `s2peso` float DEFAULT NULL COMMENT '1|PESO',
  `s2papel` float DEFAULT NULL COMMENT '1|PESO',
  `s2mh` float DEFAULT NULL COMMENT '1|PESO',
  `s2sp` float DEFAULT NULL COMMENT '1|PESO',
  `s3peso` float DEFAULT NULL COMMENT '1|PESO',
  `s3papel` float DEFAULT NULL COMMENT '1|PESO',
  `s3mh` float DEFAULT NULL COMMENT '1|PESO',
  `s3sp` float DEFAULT NULL COMMENT '1|PESO',
  `s4peso` float DEFAULT NULL COMMENT '1|PESO',
  `s4papel` float DEFAULT NULL COMMENT '1|PESO',
  `s4mh` float DEFAULT NULL COMMENT '1|PESO',
  `s4sp` float DEFAULT NULL COMMENT '1|PESO',
  `s5peso` float DEFAULT NULL COMMENT '1|PESO',
  `s5papel` float DEFAULT NULL COMMENT '1|PESO',
  `s5mh` float DEFAULT NULL COMMENT '1|PESO',
  `s5sp` float DEFAULT NULL COMMENT '1|PESO',
  `s1peso` float DEFAULT NULL COMMENT '1|PESO',
  `s1papel` float DEFAULT NULL COMMENT '1|PESO'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Materia seca||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `monitoreopeso`
--

CREATE TABLE `monitoreopeso` (
  `idmonitoreopeso` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `numero` tinyint(1) NOT NULL COMMENT '1|No. de monitoreo',
  `calibre` varchar(35) NOT NULL COMMENT '1|Calibre',
  `rango` varchar(45) DEFAULT NULL COMMENT '1|Rango',
  `taradecaja` varchar(45) DEFAULT NULL COMMENT '1|Tara de caja',
  `pesocaja1` float DEFAULT NULL COMMENT '1|Peso caja 1',
  `pesopieza1` float DEFAULT NULL COMMENT '1|Peso pieza 1',
  `pesocaja2` float DEFAULT NULL COMMENT '1|Peso caja 2',
  `pesopieza2` float DEFAULT NULL COMMENT '1|Peso pieza 2',
  `pesocaja3` float DEFAULT NULL COMMENT '1|Peso caja 3',
  `pesopieza3` float DEFAULT NULL COMMENT '1|Peso pieza 3',
  `pesocaja4` float DEFAULT NULL COMMENT '1|Peso caja 4',
  `pesopieza4` float DEFAULT NULL COMMENT '1|Peso pieza 4',
  `pesocaja5` float DEFAULT NULL COMMENT '1|Peso caja 5',
  `pesopieza5` float DEFAULT NULL COMMENT '1|Peso pieza 5',
  `pesocaja1Url` varchar(200) DEFAULT NULL COMMENT '1|Peso caja 1',
  `pedidolote_idpedidolote` int(10) UNSIGNED NOT NULL COMMENT '1|Pedido lote|idpedidolote',
  `evidencia` varchar(255) DEFAULT NULL COMMENT '1|Evidencia Src',
  `tipo` set('BITÁCORA DE REVISIÓN DE PESO NETO','PESO POR CAJA','PESO POR PIEZA') DEFAULT 'PESO POR PIEZA' COMMENT '1|Tipo',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación',
  `pesopieza1Url` varchar(200) DEFAULT NULL COMMENT '1|Peso pieza 1 Url',
  `pesocaja2Url` varchar(200) DEFAULT NULL COMMENT '1|Peso caja 2 Url',
  `pesopieza2Url` varchar(200) DEFAULT NULL COMMENT '1|Peso pieza 2 Url',
  `pesocaja3Url` varchar(200) DEFAULT NULL COMMENT '1|Peso caja 3 Url',
  `pesopieza3Url` varchar(200) DEFAULT NULL COMMENT '1|Peso pieza 3 Url',
  `pesocaja4Url` varchar(200) DEFAULT NULL COMMENT '1|Peso caja 4 Url',
  `pesopieza4Url` varchar(200) DEFAULT NULL COMMENT '1|Peso pieza 4 Url',
  `pesocaja5Url` varchar(200) DEFAULT NULL COMMENT '1|Peso caja 5 Url',
  `pesopieza5Url` varchar(200) DEFAULT NULL COMMENT '1|Peso pieza 5 Url'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Monitoreos peso||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `muestrasdano`
--

CREATE TABLE `muestrasdano` (
  `idmuestrasdano` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `numero` tinyint(1) NOT NULL COMMENT '1|No. de muestra',
  `rona` float DEFAULT NULL COMMENT '1|Roña',
  `trips` float DEFAULT NULL COMMENT '1|Trips',
  `quemado` float DEFAULT NULL COMMENT '1|Quemado',
  `rozadura` float DEFAULT NULL COMMENT '1|Rozadura',
  `calcobre` float DEFAULT NULL COMMENT '1|Cal-cobre',
  `granizado` float DEFAULT NULL COMMENT '1|Granizado',
  `jaspeado` float DEFAULT NULL COMMENT '1|Jaspeado',
  `fumagina` float DEFAULT NULL COMMENT '1|Fumagina',
  `patadegalllo` float DEFAULT NULL COMMENT '1|Pata de gallo',
  `varicela` float DEFAULT NULL COMMENT '1|Varicela',
  `viruela` float DEFAULT NULL COMMENT '1|Viruela',
  `escama` float DEFAULT NULL COMMENT '1|Escama',
  `rajeteado` float DEFAULT NULL COMMENT '1|Rajeteado',
  `mecanico` float DEFAULT NULL COMMENT '1|Mecánico',
  `destupado` float DEFAULT NULL COMMENT '1|Destupado',
  `deshidratado` float DEFAULT NULL COMMENT '1|Deshidratado',
  `dano_iddano` int(10) UNSIGNED NOT NULL COMMENT '1|Daño - Maestro|iddano',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Muestras daño||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `muestreolote`
--

CREATE TABLE `muestreolote` (
  `idmuestreolote` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `superporc` int(3) DEFAULT NULL COMMENT '1|% SUPER',
  `extporc` int(3) DEFAULT NULL COMMENT '1|% EXT',
  `primeraporc` int(3) DEFAULT NULL COMMENT '1|% 1RA',
  `segundaporc` int(3) DEFAULT NULL COMMENT '1|% 2DA',
  `terceraporc` int(3) DEFAULT NULL COMMENT '1|% 3RA',
  `canicaporc` int(3) DEFAULT NULL COMMENT '1|% CANICA',
  `totalporc` int(3) DEFAULT NULL COMMENT '1|% TOTAL',
  `superkg` int(4) DEFAULT NULL COMMENT '1|SUPER Kg',
  `extkg` int(4) DEFAULT NULL COMMENT '1|EXT Kg',
  `primerakg` int(4) DEFAULT NULL COMMENT '1|1RA Kg',
  `segundakg` int(4) DEFAULT NULL COMMENT '1|2DA Kg',
  `tercerakg` int(4) DEFAULT NULL COMMENT '1|3RA Kg',
  `canicakg` int(4) DEFAULT NULL COMMENT '1|CANICA Kg',
  `totalkg` int(4) DEFAULT NULL COMMENT '1|TOTAL Kg',
  `piezasmuestreadas` int(4) DEFAULT NULL COMMENT '1|Piezas muestreadas',
  `piezastupoporc` int(3) DEFAULT NULL COMMENT '1|% Piezas con tupo',
  `piezasdestupadasporc` int(3) DEFAULT NULL COMMENT '1|% Piezas destupadas',
  `piezastupokg` int(4) DEFAULT NULL COMMENT '1|Piezas con tupo Kg',
  `piezasdestupadaskg` int(4) DEFAULT NULL COMMENT '1|Piezs destupadas Kg',
  `exportacionporc` int(3) DEFAULT NULL COMMENT '1|% Exportación',
  `nacionalporc` int(3) DEFAULT NULL COMMENT '1|% Nacional',
  `frutabporc` int(3) DEFAULT NULL COMMENT '1|% Fruta B',
  `exportacionkg` int(4) DEFAULT NULL COMMENT '1|Exportación Kg',
  `nacionalkg` int(4) DEFAULT NULL COMMENT '1|Nacional Kg',
  `frutabkg` int(4) DEFAULT NULL COMMENT '1|Fruta B Kg',
  `observaciones` varchar(445) DEFAULT NULL COMMENT '1|Observaciones',
  `japon` varchar(145) DEFAULT NULL COMMENT '1|Japón src',
  `nacional` varchar(145) DEFAULT NULL COMMENT '1|Nacional src',
  `frutab` varchar(145) DEFAULT NULL COMMENT '1|B src',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Muestreo de lotes||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `municipio`
--

CREATE TABLE `municipio` (
  `idmunicipio` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `nombre` varchar(45) NOT NULL COMMENT '1|Nombre',
  `estado_idestado` int(10) UNSIGNED NOT NULL COMMENT '1|Estado|nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Municipio||';

--
-- Volcado de datos para la tabla `municipio`
--

INSERT INTO `municipio` (`idmunicipio`, `nombre`, `estado_idestado`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, 'POR DEFINIR', 1, 0, 1, '2021-07-10 01:51:39', '2021-07-10 01:51:39'),
(4, 'ZAPOTLÁN EL GRANDE', 3, 0, 1, '2020-07-14 16:24:20', '2020-07-14 16:24:20'),
(5, 'LA PIEDAD', 4, 1, 1, '2020-07-14 16:24:27', '2020-07-17 03:33:44'),
(6, 'CONCEPCION DE BUENOS AIRES', 3, 0, 1, '2020-07-17 03:33:16', '2020-07-17 03:33:16'),
(7, 'TANCITARO', 4, 0, 1, '2020-07-17 03:34:00', '2020-07-17 03:34:00'),
(8, 'PERIBAN', 4, 0, 1, '2020-07-17 03:34:19', '2020-07-17 03:34:19'),
(9, 'LOS REYES', 4, 0, 1, '2020-07-17 03:34:37', '2020-07-17 03:34:37'),
(10, 'TONILA', 3, 0, 1, '2020-07-17 03:35:20', '2020-07-17 03:35:20'),
(11, 'ZAPOTILTIC', 3, 0, 1, '2020-07-17 03:35:46', '2020-07-17 03:35:46'),
(12, 'TUXPAN', 3, 0, 1, '2020-07-17 03:36:16', '2020-07-17 03:36:16'),
(13, 'ARANDAS', 3, 0, 1, '2020-07-17 03:36:35', '2020-07-17 03:36:35'),
(14, 'MAZAMITLA', 3, 0, 1, '2020-07-17 03:36:56', '2020-07-17 03:36:56'),
(15, 'LA MANZANILLA DE LA PAZ', 3, 0, 1, '2020-07-17 03:37:18', '2020-07-17 03:37:18'),
(16, 'SAN GABRIEL', 3, 0, 1, '2020-07-17 03:37:40', '2020-07-17 03:37:40'),
(17, 'SAYULA', 3, 0, 1, '2020-07-17 03:37:52', '2020-07-17 03:37:52'),
(18, 'TAMAZULA', 3, 0, 1, '2020-07-17 03:42:58', '2020-07-17 03:42:58'),
(19, 'GOMEZ FARIAS', 3, 0, 1, '2020-07-25 07:45:35', '2020-07-25 07:45:35'),
(20, 'TINGUINDIN', 4, 0, 1, '2020-08-01 05:24:38', '2020-08-01 05:24:38'),
(21, 'TEPATITLAN', 3, 0, 1, '2020-08-04 03:50:19', '2020-08-04 03:50:19'),
(22, 'ZAPOTLANEJO', 3, 0, 1, '2020-08-04 03:50:34', '2020-08-04 03:50:34'),
(23, 'SAN IGNACIO CERRO GORDO', 3, 0, 1, '2020-08-04 03:51:04', '2020-08-04 03:51:04'),
(24, 'CAPILLA DE GUADALUPE', 3, 0, 1, '2020-08-04 03:51:17', '2020-08-04 03:51:17'),
(25, 'QUITUPAN ', 3, 0, 1, '2020-08-07 05:49:58', '2020-08-07 05:49:58'),
(26, 'TACAMBARO', 4, 0, 1, '2020-08-11 04:57:55', '2020-08-11 04:57:55'),
(27, 'ARIO DE ROSALES', 4, 0, 1, '2020-08-11 04:58:09', '2020-08-11 04:58:09'),
(28, 'URUAPAN', 4, 0, 1, '2020-08-11 04:58:44', '2020-08-11 04:58:44'),
(29, 'SAN JUAN NUEVO', 4, 0, 1, '2020-08-11 04:59:02', '2020-08-11 04:59:02'),
(30, 'XALISCO', 5, 0, 1, '2020-08-18 03:08:37', '2020-08-18 03:08:37'),
(31, 'ZACOALCO', 3, 0, 1, '2020-08-18 08:13:10', '2020-08-18 08:13:10'),
(32, 'QUESERIA', 7, 0, 1, '2020-08-18 08:13:56', '2020-08-18 08:13:56'),
(33, 'COMALA', 7, 0, 1, '2020-08-18 08:14:09', '2020-08-18 08:14:09'),
(34, 'CUAUHTEMOC', 7, 0, 1, '2020-08-18 08:14:37', '2020-08-18 08:14:37'),
(35, 'MINATITLAN', 7, 0, 1, '2020-08-18 08:14:49', '2020-08-18 08:14:49'),
(36, 'ZIRACUARETIRO', 4, 0, 1, '2020-08-19 05:07:11', '2020-08-19 05:07:11'),
(37, 'COTIJA', 4, 0, 1, '2020-08-20 02:38:56', '2020-08-20 02:38:56'),
(38, 'ZAPOTITLAN DE VADILLO', 3, 0, 1, '2020-08-26 03:01:36', '2020-08-26 03:01:36'),
(39, 'TANGAMANDAPIO', 4, 0, 1, '2020-08-29 09:25:07', '2020-08-29 09:25:07'),
(40, 'TEOCUITATLAN', 3, 0, 1, '2020-09-15 04:13:37', '2020-09-15 04:13:37'),
(41, 'TAPALPA', 3, 0, 1, '2020-09-15 04:14:30', '2020-09-15 04:14:30'),
(42, 'QUITUPAN', 3, 1, 1, '2021-02-13 06:56:07', '2021-03-09 11:55:16'),
(43, 'QUITUPAN', 3, 1, 1, '2021-02-13 06:56:27', '2021-03-09 11:55:13'),
(44, 'QUITUPAN', 3, 1, 1, '2021-02-13 06:57:30', '2021-03-09 11:55:10'),
(45, 'QUITUPAN', 3, 1, 1, '2021-03-09 11:52:38', '2021-03-09 11:55:01'),
(46, 'URUAPAN', 4, 0, 1, '2021-04-20 01:26:27', '2021-04-20 01:26:27'),
(47, 'URUAPAN', 4, 0, 1, '2021-04-20 01:26:57', '2021-04-20 01:26:57'),
(48, 'ACUITZIO', 4, 0, 1, '2021-04-27 04:50:50', '2021-04-27 04:50:50'),
(49, 'COATEPEC HARINAS', 6, 0, 1, '2021-05-13 02:58:06', '2021-05-13 02:58:06'),
(50, 'TANGAMANDAPIO', 4, 0, 1, '2021-06-10 08:48:30', '2021-06-10 08:48:30'),
(51, 'CANTERA', 4, 0, 1, '2021-06-10 08:48:42', '2021-06-10 08:48:42'),
(52, 'TANGAMANDAPIO', 4, 0, 1, '2021-06-10 08:56:06', '2021-06-10 08:56:06'),
(53, 'APATZINGAN', 4, 0, 1, '2021-06-11 07:43:23', '2021-06-11 07:43:23'),
(54, 'ACUITZIO', 4, 0, 1, '2021-06-11 07:43:34', '2021-06-11 07:43:34'),
(55, 'AGANGUEO', 4, 0, 1, '2021-06-11 07:43:50', '2021-06-11 07:43:50'),
(56, 'ARIO', 4, 0, 1, '2021-06-11 07:44:01', '2021-06-11 07:44:01'),
(57, 'CHARAPAN', 4, 0, 1, '2021-06-11 07:44:11', '2021-06-11 07:44:11'),
(58, 'CHARO', 4, 0, 1, '2021-06-11 07:44:25', '2021-06-11 07:44:25'),
(59, 'CHURUMUCO', 4, 0, 1, '2021-06-11 07:44:37', '2021-06-11 07:44:37'),
(60, 'ERONGARICUARO', 4, 0, 1, '2021-06-11 07:44:52', '2021-06-11 07:44:52'),
(61, 'GABRIEL ZAMORA', 4, 0, 1, '2021-06-11 07:45:06', '2021-06-11 07:45:06'),
(62, 'HIDALGO', 4, 0, 1, '2021-06-11 07:45:20', '2021-06-11 07:45:20'),
(63, 'HUIRAMBA', 4, 0, 1, '2021-06-11 07:46:43', '2021-06-11 07:46:43'),
(64, 'IRIMBO', 4, 0, 1, '2021-06-11 07:46:53', '2021-06-11 07:46:53'),
(65, 'JIMENEZ', 4, 0, 1, '2021-06-11 07:47:07', '2021-06-11 07:47:07'),
(66, 'JIMENEZ', 4, 0, 1, '2021-06-11 07:47:21', '2021-06-11 07:47:21'),
(67, 'MADERO', 4, 0, 1, '2021-06-11 07:47:37', '2021-06-11 07:47:37'),
(68, 'MORELIA', 4, 0, 1, '2021-06-11 07:47:47', '2021-06-11 07:47:47'),
(69, 'MORELOS', 4, 0, 1, '2021-06-11 07:48:02', '2021-06-11 07:48:02'),
(70, 'NUEVO URECHO', 4, 0, 1, '2021-06-11 07:48:15', '2021-06-11 07:48:15'),
(71, 'OCAMPO', 4, 0, 1, '2021-06-11 07:48:27', '2021-06-11 07:48:27'),
(72, 'PARACUARO', 4, 0, 1, '2021-06-11 07:48:38', '2021-06-11 07:48:38'),
(73, 'PATZCUARO', 4, 0, 1, '2021-06-11 07:48:52', '2021-06-11 07:48:52'),
(74, 'PUREPERO', 4, 0, 1, '2021-06-11 07:49:04', '2021-06-11 07:49:04'),
(75, 'QUIROGA', 4, 0, 1, '2021-06-11 07:49:16', '2021-06-11 07:49:16'),
(76, 'SALVADOR ESCALANTE', 4, 0, 1, '2021-06-11 07:49:32', '2021-06-11 07:49:32'),
(77, 'TACAMBARO', 4, 0, 1, '2021-06-11 07:49:55', '2021-06-11 07:49:55'),
(78, 'TANCITARO', 4, 0, 1, '2021-06-11 07:50:11', '2021-06-11 07:50:11'),
(79, 'TANGANCICUARO', 4, 0, 1, '2021-06-11 07:52:23', '2021-06-11 07:52:23'),
(80, 'TARETAN', 4, 0, 1, '2021-06-11 07:52:33', '2021-06-11 07:52:33'),
(81, 'TINGAMBATO', 4, 0, 1, '2021-06-11 07:52:49', '2021-06-11 07:52:49'),
(82, 'TLAZAZALCA', 4, 0, 1, '2021-06-11 07:53:11', '2021-06-11 07:53:11'),
(83, 'TOCUMBO', 4, 0, 1, '2021-06-11 07:53:23', '2021-06-11 07:53:23'),
(84, 'TURICATO', 4, 0, 1, '2021-06-11 07:53:34', '2021-06-11 07:53:34'),
(85, 'TURICATO', 4, 0, 1, '2021-06-11 07:53:47', '2021-06-11 07:53:47'),
(86, 'TUXPAN', 4, 0, 1, '2021-06-11 07:53:56', '2021-06-11 07:53:56'),
(87, 'TZINZUNZAN', 4, 0, 1, '2021-06-11 07:54:09', '2021-06-11 07:54:09'),
(88, 'URUAPAN', 4, 0, 1, '2021-06-11 07:54:24', '2021-06-11 07:54:24'),
(89, 'ZACAPU', 4, 0, 1, '2021-06-11 07:54:34', '2021-06-11 07:54:34'),
(90, 'ZIRACUARETIRO', 4, 0, 1, '2021-06-11 07:54:47', '2021-06-11 07:54:47'),
(91, 'ZITACUARO', 4, 0, 1, '2021-06-11 07:54:55', '2021-06-11 07:54:55');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedido`
--

CREATE TABLE `pedido` (
  `idpedido` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `estatus` set('INICIADO','EN PROCESO','SE CARGÓ','SE EMBARCÓ','LLEGÓ A SU DESTINO','FINALIZADO') DEFAULT NULL COMMENT '1|Estatus',
  `pallets` int(3) NOT NULL COMMENT '1|# Pallets',
  `fecha` date DEFAULT NULL COMMENT '1|Fecha',
  `semana` int(2) NOT NULL COMMENT '1|Semana',
  `categoria` set('MARITIMO','TERRESTRE','NACIONAL','AEREO') NOT NULL COMMENT '1|Categoria',
  `fechaconfirmacion` date NOT NULL COMMENT '1|Fecha de confirmación de pedido',
  `fechacarga` date NOT NULL COMMENT '1|Fecha de carga',
  `fechazarpe` date DEFAULT NULL COMMENT '1|Fecha de zarpe',
  `eta` date NOT NULL COMMENT '1|ETA',
  `fecharealeta` date DEFAULT NULL COMMENT '1|Fecha real ETA',
  `booking` varchar(45) DEFAULT NULL COMMENT '1|Booking',
  `barco` varchar(45) DEFAULT NULL COMMENT '1|Barco',
  `naviera` varchar(45) DEFAULT NULL COMMENT '1|Naviera',
  `po` varchar(45) DEFAULT NULL COMMENT '1|PO',
  `lineatransportista` varchar(45) DEFAULT NULL COMMENT '1|Línea transportista',
  `fechavuelo` date DEFAULT NULL COMMENT '1|Fecha de vuelo',
  `cliente_idcliente` int(10) UNSIGNED NOT NULL COMMENT '1|Cliente|nombre',
  `destino_iddestino` int(10) UNSIGNED NOT NULL COMMENT '1|Destino|nombre',
  `fechaproceso` date DEFAULT NULL COMMENT '1|Fecha de proceso',
  `fechamaduracion` date DEFAULT NULL COMMENT '1|Fecha de maduración',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Pedido||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedidolote`
--

CREATE TABLE `pedidolote` (
  `idpedidolote` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `pedido_idpedido` int(10) UNSIGNED NOT NULL COMMENT '1|Pedido|idpedido',
  `lote_idlote` int(10) UNSIGNED NOT NULL COMMENT '1|Lote|lote',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Pedido lote||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `peso`
--

CREATE TABLE `peso` (
  `idpeso` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `pedidolote_idpedidolote` int(10) UNSIGNED NOT NULL COMMENT '1|No. de lote|**lote lote.idlote pedidolote.lote_idlote',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Pesos neto||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `plantilla`
--

CREATE TABLE `plantilla` (
  `idplantilla` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `nombre` varchar(45) NOT NULL COMMENT '1|Nombre',
  `cliente_idcliente` int(10) UNSIGNED DEFAULT NULL COMMENT '1|Cliente|nombre',
  `destino_iddestino` int(10) UNSIGNED NOT NULL COMMENT '1|Destino|nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Plantilla||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `plantilla_catproceso`
--

CREATE TABLE `plantilla_catproceso` (
  `idplantilla_catproceso` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `plantilla_idplantilla` int(10) UNSIGNED NOT NULL COMMENT '1|Plantilla|nombre',
  `catproceso_idcatproceso` int(10) UNSIGNED NOT NULL COMMENT '1|Categoría proceso|nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Plantilla categoría proceso||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `plantilla_subcatproceso`
--

CREATE TABLE `plantilla_subcatproceso` (
  `idplantilla_subcatproceso` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `plantilla_idplantilla` int(10) UNSIGNED NOT NULL COMMENT '1|Plantilla|nombre',
  `subcatproceso_idsubcatproceso` int(10) UNSIGNED NOT NULL COMMENT '1|Sub categoría proceso|nombre',
  `col` int(1) DEFAULT 4 COMMENT '1|Columnas 2-6',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Plantilla subcategoría proceso||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `plantilla_subsubcatproceso`
--

CREATE TABLE `plantilla_subsubcatproceso` (
  `idplantilla_subsubcatproceso` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `plantilla_idplantilla` int(10) UNSIGNED NOT NULL COMMENT '1|Plantilla|nombre',
  `subsubcatproceso_idsubsubcatproceso` int(10) UNSIGNED NOT NULL COMMENT '1|Sub sub categoría proceso|nombre',
  `col` int(1) DEFAULT 4 COMMENT '1|Columnas 2-6',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Plantilla sub sub categoría proceso||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `recepcionacopio`
--

CREATE TABLE `recepcionacopio` (
  `idrecepcionacopio` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `fecha` date NOT NULL COMMENT '1|Fecha',
  `status` set('INCOMPLETO','COMPLETO') NOT NULL DEFAULT 'INCOMPLETO' COMMENT '1|Estatus',
  `variedad` set('HASS','MENDEZ','LOCA','FLOR DE MARIA','MARCENA','CRIOLLO','AVENTAJADO','OTRO') NOT NULL COMMENT '1|Variedad',
  `huerta_idhuerta` int(10) UNSIGNED NOT NULL COMMENT '1|Huerta|nombre',
  `acopio_idacopio` int(10) UNSIGNED NOT NULL COMMENT '1|Acopio|nombre',
  `materiaseca_idmateriaseca` int(10) UNSIGNED NOT NULL COMMENT '1|Materia seca|ms',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Recepción Acopios||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `reportegenerado`
--

CREATE TABLE `reportegenerado` (
  `idreportegenerado` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `pedido_idpedido` int(10) UNSIGNED NOT NULL COMMENT '1|Idpedido|idpedido',
  `nombre` varchar(45) NOT NULL COMMENT '1|Nombre',
  `url` varchar(145) NOT NULL COMMENT '1|Url',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Reporte Calidad||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `si_alerta`
--

CREATE TABLE `si_alerta` (
  `idsi_alerta` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `si_user_idsi_user` int(4) UNSIGNED NOT NULL COMMENT '1|Usuario del Sistema|email',
  `tipoAlerta` set('ALERTA','AVISO','CHAT','TRACKING','OTRO') NOT NULL DEFAULT 'ALERTA' COMMENT '1|Tipo de Alerta',
  `emailRemitente` varchar(150) DEFAULT NULL COMMENT '1|Email Remitente',
  `emailDestinatario` varchar(150) DEFAULT NULL COMMENT '1|Email Destinatario',
  `mensaje` varchar(345) NOT NULL COMMENT '1|Mensaje',
  `vista` tinyint(1) DEFAULT NULL COMMENT '1|Vista',
  `leida` tinyint(1) DEFAULT NULL COMMENT '1|Leida',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Alerta||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `si_device`
--

CREATE TABLE `si_device` (
  `idsi_device` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `descripcion` varchar(45) COLLATE utf8_bin DEFAULT NULL COMMENT '0|Descripción',
  `token` text COLLATE utf8_bin NOT NULL COMMENT '1|Token',
  `si_user_idsi_user` int(10) UNSIGNED NOT NULL COMMENT '1|Usuario|email',
  `si_rol_idsi_rol` int(10) UNSIGNED NOT NULL COMMENT '1|Rol|nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='1|1|Device||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `si_log`
--

CREATE TABLE `si_log` (
  `idsi_log` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `si_modulo_idsi_modulo` int(10) UNSIGNED NOT NULL COMMENT '1|Módulo|nombre',
  `accion` varchar(150) NOT NULL COMMENT '1|Acción',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Logs||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `si_modulo`
--

CREATE TABLE `si_modulo` (
  `idsi_modulo` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `descripcion` varchar(45) COLLATE utf8_bin DEFAULT NULL COMMENT '0|Descripción',
  `nombre` varchar(50) COLLATE utf8_bin NOT NULL COMMENT '1|Nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='1|1|Módulo||';

--
-- Volcado de datos para la tabla `si_modulo`
--

INSERT INTO `si_modulo` (`idsi_modulo`, `descripcion`, `nombre`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, NULL, 'acopio', 0, 0, '2022-05-04 15:48:58', '2022-05-04 15:48:58'),
(2, NULL, 'catalogoincidencia', 0, 0, '2022-05-04 15:48:58', '2022-05-04 15:48:58'),
(3, NULL, 'catproceso', 0, 0, '2022-05-04 15:48:59', '2022-05-04 15:48:59'),
(4, NULL, 'catproceso_rol', 0, 0, '2022-05-04 15:48:59', '2022-05-04 15:48:59'),
(5, NULL, 'cliente', 0, 0, '2022-05-04 15:49:00', '2022-05-04 15:49:00'),
(6, NULL, 'dano', 0, 0, '2022-05-04 15:49:01', '2022-05-04 15:49:01'),
(7, NULL, 'departamento', 0, 0, '2022-05-04 15:49:01', '2022-05-04 15:49:01'),
(8, NULL, 'destino', 0, 0, '2022-05-04 15:49:02', '2022-05-04 15:49:02'),
(9, NULL, 'documento', 0, 0, '2022-05-04 15:49:02', '2022-05-04 15:49:02'),
(10, NULL, 'empresacorte', 0, 0, '2022-05-04 15:49:03', '2022-05-04 15:49:03'),
(11, NULL, 'estado', 0, 0, '2022-05-04 15:49:04', '2022-05-04 15:49:04'),
(12, NULL, 'evidencia', 0, 0, '2022-05-04 15:49:04', '2022-05-04 15:49:04'),
(13, NULL, 'huerta', 0, 0, '2022-05-04 15:49:05', '2022-05-04 15:49:05'),
(14, NULL, 'incidencia', 0, 0, '2022-05-04 15:49:05', '2022-05-04 15:49:05'),
(15, NULL, 'lote', 0, 0, '2022-05-04 15:49:06', '2022-05-04 15:49:06'),
(16, NULL, 'materiaseca', 0, 0, '2022-05-04 15:49:07', '2022-05-04 15:49:07'),
(17, NULL, 'monitoreopeso', 0, 0, '2022-05-04 15:49:07', '2022-05-04 15:49:07'),
(18, NULL, 'muestrasdano', 0, 0, '2022-05-04 15:49:08', '2022-05-04 15:49:08'),
(19, NULL, 'muestreolote', 0, 0, '2022-05-04 15:49:08', '2022-05-04 15:49:08'),
(20, NULL, 'municipio', 0, 0, '2022-05-04 15:49:09', '2022-05-04 15:49:09'),
(21, NULL, 'pedido', 0, 0, '2022-05-04 15:49:10', '2022-05-04 15:49:10'),
(22, NULL, 'pedidolote', 0, 0, '2022-05-04 15:49:10', '2022-05-04 15:49:10'),
(23, NULL, 'peso', 0, 0, '2022-05-04 15:49:11', '2022-05-04 15:49:11'),
(24, NULL, 'plantilla', 0, 0, '2022-05-04 15:49:11', '2022-05-04 15:49:11'),
(25, NULL, 'plantilla_catproceso', 0, 0, '2022-05-04 15:49:12', '2022-05-04 15:49:12'),
(26, NULL, 'plantilla_subcatproceso', 0, 0, '2022-05-04 15:49:12', '2022-05-04 15:49:12'),
(27, NULL, 'plantilla_subsubcatproceso', 0, 0, '2022-05-04 15:49:13', '2022-06-16 16:37:35'),
(28, NULL, 'recepcionacopio', 0, 0, '2022-05-04 15:49:14', '2022-05-04 15:49:14'),
(29, NULL, 'reportegenerado', 0, 0, '2022-05-04 15:49:14', '2022-05-04 15:49:14'),
(30, NULL, 'si_alerta', 0, 0, '2022-05-04 15:49:15', '2022-05-04 15:49:15'),
(31, NULL, 'si_device', 0, 0, '2022-05-04 15:49:15', '2022-05-04 15:49:15'),
(32, NULL, 'si_log', 0, 0, '2022-05-04 15:49:16', '2022-05-04 15:49:16'),
(33, NULL, 'si_modulo', 0, 0, '2022-05-04 15:49:17', '2022-05-04 15:49:17'),
(34, NULL, 'si_permiso', 0, 0, '2022-05-04 15:49:17', '2022-05-04 15:49:17'),
(35, NULL, 'si_rol', 0, 0, '2022-05-04 15:49:18', '2022-05-04 15:49:18'),
(36, NULL, 'si_rol_permiso', 0, 0, '2022-05-04 15:49:18', '2022-05-04 15:49:18'),
(37, NULL, 'si_sesion', 0, 0, '2022-05-04 15:49:19', '2022-05-04 15:49:19'),
(38, NULL, 'si_sesionestado', 0, 0, '2022-05-04 15:49:20', '2022-05-04 15:49:20'),
(39, NULL, 'si_user', 0, 0, '2022-05-04 15:49:20', '2022-05-04 15:49:20'),
(40, NULL, 'si_user_rol', 0, 0, '2022-05-04 15:49:21', '2022-05-04 15:49:21'),
(41, NULL, 'subcatproceso', 0, 0, '2022-05-04 15:49:21', '2022-05-04 15:49:21'),
(42, NULL, 'subcatproceso_rol', 0, 0, '2022-05-04 15:49:22', '2022-05-04 15:49:22'),
(43, NULL, 'subsubcatproceso', 0, 0, '2022-05-04 15:49:23', '2022-05-04 15:49:23'),
(44, NULL, 'subsubcatproceso_rol', 0, 0, '2022-05-04 15:49:23', '2022-05-04 15:49:23'),
(45, NULL, 'dashboard', 0, 1, '2022-06-17 15:05:49', '2022-06-17 15:05:49'),
(46, NULL, 'calibre', 0, 1, '2022-06-24 18:59:01', '2022-06-24 18:59:01');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `si_permiso`
--

CREATE TABLE `si_permiso` (
  `idsi_permiso` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `descripcion` varchar(45) COLLATE utf8_bin DEFAULT NULL COMMENT '0|Descripción',
  `nombre` varchar(45) COLLATE utf8_bin NOT NULL COMMENT '1|Nombre',
  `si_modulo_idsi_modulo` int(10) UNSIGNED NOT NULL COMMENT '1|Módulo|nombre',
  `acceso` tinyint(1) DEFAULT 0 COMMENT '1|Acceso',
  `readable` tinyint(1) DEFAULT 0 COMMENT '1|Lectura',
  `writeable` tinyint(1) DEFAULT 0 COMMENT '1|Escritura',
  `updateable` tinyint(1) DEFAULT 0 COMMENT '1|Edición',
  `deleteable` tinyint(1) DEFAULT 0 COMMENT '1|Eliminación',
  `read_own` tinyint(1) DEFAULT 0 COMMENT '1|Leer Propios',
  `write_own` tinyint(1) DEFAULT 0 COMMENT '1|Escribir Propios',
  `update_own` tinyint(1) DEFAULT 0 COMMENT '1|Editar Propios',
  `delete_own` tinyint(1) DEFAULT 0 COMMENT '1|Eliminar Propios',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='1|1|Permiso||';

--
-- Volcado de datos para la tabla `si_permiso`
--

INSERT INTO `si_permiso` (`idsi_permiso`, `descripcion`, `nombre`, `si_modulo_idsi_modulo`, `acceso`, `readable`, `writeable`, `updateable`, `deleteable`, `read_own`, `write_own`, `update_own`, `delete_own`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, 'ACOPIO', 'acopio acceso total', 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:24', '2022-06-13 17:02:06'),
(2, 'CATALOGOINCIDENCIA', 'catalogoincidencia', 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:24', '2022-05-04 15:49:24'),
(3, 'CATPROCESO', 'catproceso', 3, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:25', '2022-05-04 15:49:25'),
(4, 'CATPROCESO_ROL', 'catproceso_rol', 4, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:26', '2022-05-04 15:49:26'),
(5, 'CLIENTE', 'cliente', 5, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:26', '2022-05-04 15:49:26'),
(6, 'DANO', 'dano', 6, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:27', '2022-05-04 15:49:27'),
(7, 'DEPARTAMENTO', 'departamento', 7, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:27', '2022-05-04 15:49:27'),
(8, 'DESTINO', 'destino', 8, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:28', '2022-05-04 15:49:28'),
(9, 'DOCUMENTO', 'documento', 9, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:28', '2022-05-04 15:49:28'),
(10, 'EMPRESACORTE', 'empresacorte', 10, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:29', '2022-05-04 15:49:29'),
(11, 'ESTADO', 'estado', 11, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:30', '2022-05-04 15:49:30'),
(12, 'EVIDENCIA', 'evidencia', 12, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:30', '2022-05-04 15:49:30'),
(13, 'HUERTA', 'huerta', 13, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:31', '2022-05-04 15:49:31'),
(14, 'INCIDENCIA', 'incidencia', 14, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:31', '2022-05-04 15:49:31'),
(15, 'LOTE', 'lote', 15, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:32', '2022-05-04 15:49:32'),
(16, 'MATERIASECA', 'materiaseca', 16, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:33', '2022-05-04 15:49:33'),
(17, 'MONITOREOPESO', 'monitoreopeso', 17, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:33', '2022-05-04 15:49:33'),
(18, 'MUESTRASDANO', 'muestrasdano', 18, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:34', '2022-05-04 15:49:34'),
(19, 'MUESTREOLOTE', 'muestreolote', 19, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:34', '2022-05-04 15:49:34'),
(20, 'MUNICIPIO', 'municipio', 20, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:35', '2022-05-04 15:49:35'),
(21, 'PEDIDO', 'pedido', 21, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:36', '2022-05-04 15:49:36'),
(22, 'PEDIDOLOTE', 'pedidolote', 22, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:36', '2022-05-04 15:49:36'),
(23, 'PESO', 'peso', 23, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:37', '2022-05-04 15:49:37'),
(24, 'PLANTILLA', 'plantilla', 24, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:37', '2022-05-04 15:49:37'),
(25, 'PLANTILLA_CATPROCESO', 'plantilla_catproceso', 25, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:38', '2022-05-04 15:49:38'),
(26, 'PLANTILLA_SUBCATPROCESO', 'plantilla_subcatproceso', 26, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:39', '2022-05-04 15:49:39'),
(27, 'PLANTILLA_SUBSUBCATPROCESO', 'plantilla_subsubcatproceso', 27, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:39', '2022-05-04 15:49:39'),
(28, 'RECEPCIONACOPIO', 'recepcionacopio', 28, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:40', '2022-05-04 15:49:40'),
(29, 'REPORTEGENERADO', 'reportegenerado', 29, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:40', '2022-05-04 15:49:40'),
(30, 'SI_ALERTA', 'si_alerta', 30, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:41', '2022-05-04 15:49:41'),
(31, 'SI_DEVICE', 'si_device', 31, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:41', '2022-05-04 15:49:41'),
(32, 'SI_LOG', 'si_log', 32, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:42', '2022-05-04 15:49:42'),
(33, 'SI_MODULO', 'si_modulo', 33, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:43', '2022-05-04 15:49:43'),
(34, 'SI_PERMISO', 'si_permiso', 34, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:43', '2022-05-04 15:49:43'),
(35, 'SI_ROL', 'si_rol', 35, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:44', '2022-05-04 15:49:44'),
(36, 'SI_ROL_PERMISO', 'si_rol_permiso', 36, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:44', '2022-05-04 15:49:44'),
(37, 'SI_SESION', 'si_sesion', 37, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:45', '2022-05-04 15:49:45'),
(38, 'SI_SESIONESTADO', 'si_sesionestado', 38, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:46', '2022-05-04 15:49:46'),
(39, 'SI_USER', 'si_user', 39, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:46', '2022-05-04 15:49:46'),
(40, 'SI_USER_ROL', 'si_user_rol', 40, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:47', '2022-05-04 15:49:47'),
(41, 'SUBCATPROCESO', 'subcatproceso', 41, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:47', '2022-05-04 15:49:47'),
(42, 'SUBCATPROCESO_ROL', 'subcatproceso_rol', 42, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:48', '2022-05-04 15:49:48'),
(43, 'SUBSUBCATPROCESO', 'subsubcatproceso', 43, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:49', '2022-05-04 15:49:49'),
(44, 'SUBSUBCATPROCESO_ROL', 'subsubcatproceso_rol', 44, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 1, '2022-05-04 15:49:49', '2022-05-04 15:49:49'),
(45, NULL, 'Dashboard acceso', 45, 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 0, 1, '2022-06-17 15:06:12', '2022-06-17 15:06:12'),
(46, NULL, 'calibre', 46, 1, 1, 1, 1, 1, NULL, NULL, NULL, NULL, 0, 1, '2022-06-24 18:59:31', '2022-06-24 18:59:31');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `si_rol`
--

CREATE TABLE `si_rol` (
  `idsi_rol` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `descripcion` varchar(45) COLLATE utf8_bin DEFAULT NULL COMMENT '0|Descripción',
  `nombre` varchar(45) COLLATE utf8_bin NOT NULL COMMENT '1|Nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='1|1|Roles||';

--
-- Volcado de datos para la tabla `si_rol`
--

INSERT INTO `si_rol` (`idsi_rol`, `descripcion`, `nombre`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, 'Administrador', 'Administrador', 0, 0, '2022-05-03 23:57:09', '2022-05-03 23:57:09'),
(2, NULL, 'PREENFRIADO', 0, 1, '2022-06-17 14:59:39', '2022-06-17 14:59:39');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `si_rol_permiso`
--

CREATE TABLE `si_rol_permiso` (
  `idsi_rol_permiso` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `descripcion` varchar(45) COLLATE utf8_bin DEFAULT NULL COMMENT '0|Descripción',
  `si_rol_idsi_rol` int(10) UNSIGNED NOT NULL COMMENT '1|Rol|nombre',
  `si_permiso_idsi_permiso` int(10) UNSIGNED NOT NULL COMMENT '1|Permiso|nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='1|1|Rol Permiso||';

--
-- Volcado de datos para la tabla `si_rol_permiso`
--

INSERT INTO `si_rol_permiso` (`idsi_rol_permiso`, `descripcion`, `si_rol_idsi_rol`, `si_permiso_idsi_permiso`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, NULL, 1, 1, 0, 1, '2022-06-13 16:59:45', '2022-06-13 16:59:45'),
(2, NULL, 2, 45, 0, 1, '2022-06-17 15:07:19', '2022-06-17 15:07:19'),
(3, NULL, 2, 21, 0, 1, '2022-06-17 15:07:34', '2022-06-17 15:07:34'),
(4, NULL, 2, 12, 0, 1, '2022-06-17 15:08:01', '2022-06-17 15:08:01');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `si_sesion`
--

CREATE TABLE `si_sesion` (
  `idsi_sesion` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `descripcion` varchar(45) COLLATE utf8_bin DEFAULT NULL COMMENT '0|Descripción',
  `tipo` set('APPUSER','ADMINISTRADOR') COLLATE utf8_bin NOT NULL DEFAULT 'APPUSER' COMMENT '1|Tipo',
  `si_user_idsi_user` int(10) UNSIGNED NOT NULL COMMENT '1|Usuario|email',
  `estado` set('CONSESION','SINSESION','CONECTADO','DISPONIBLE','NODISPONIBLE','OCUPADO','DESCONECTADO') COLLATE utf8_bin DEFAULT NULL COMMENT '1|Estado',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='1|1|Registro de accesos a la app||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `si_sesionestado`
--

CREATE TABLE `si_sesionestado` (
  `idsi_sesionestado` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `si_sesion_idsi_sesion` int(10) UNSIGNED NOT NULL COMMENT '1|Sesion|idsi_sesion',
  `estado` set('CONSESION','SINSESION','CONECTADO','DISPONIBLE','NODISPONIBLE','OCUPADO','DESCONECTADO') DEFAULT NULL COMMENT '1|Estado',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='0|1|Sesión Usuario Estado||';

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `si_user`
--

CREATE TABLE `si_user` (
  `idsi_user` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `descripcion` varchar(45) COLLATE utf8_bin DEFAULT NULL COMMENT '0|Descripción',
  `email` varchar(45) COLLATE utf8_bin NOT NULL COMMENT '1|Email para acceso',
  `usuario` varchar(45) COLLATE utf8_bin NOT NULL COMMENT '1|Nombre',
  `password` binary(60) NOT NULL COMMENT '1|Password',
  `status` set('NOVALIDADO','ACTIVO','PENDIENTE','SUSPENDIDO') COLLATE utf8_bin NOT NULL DEFAULT 'NOVALIDADO' COMMENT '0|Status',
  `code` varchar(20) COLLATE utf8_bin NOT NULL COMMENT '0|Código verificación',
  `code_at` timestamp NULL DEFAULT current_timestamp() COMMENT '0|Fecha de generación de código',
  `super` tinyint(1) DEFAULT 0 COMMENT '0|',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='1|1|Usuarios de App|si_user_rol.si_user_idsi_user.si_rol_idsi_rol.si_rol.idsi_rol.nombre.Roles|';

--
-- Volcado de datos para la tabla `si_user`
--

INSERT INTO `si_user` (`idsi_user`, `descripcion`, `email`, `usuario`, `password`, `status`, `code`, `code_at`, `super`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, 'Admin', 'admin@calidadroquin.com', 'Administrador', 0x243261243130246362766c3943474b4d525146327a564a4a577945747549676c4f4651384f5056517951436c4c6d344e50314e386e4d4a6175476b47, 'ACTIVO', '', '2022-04-05 16:30:12', 1, 0, 1, '2022-04-05 16:30:12', '2022-06-09 04:27:23'),
(2, NULL, 'preenfriados1@calidadroquin.com', 'PANCHO', 0x243262243130244e597664437a2e70534a4e623562544d4a6c385048655962664f50482e77545a436f592f41492e612e42635339706e6a616f63344b, 'NOVALIDADO', 'f0694fyd8fwsg6pwiglk', '2022-06-17 14:59:44', 0, 0, 1, '2022-06-17 14:59:44', '2022-06-17 14:59:44');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `si_user_rol`
--

CREATE TABLE `si_user_rol` (
  `idsi_user_rol` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `descripcion` varchar(45) COLLATE utf8_bin DEFAULT NULL COMMENT '0|Descripción',
  `si_user_idsi_user` int(10) UNSIGNED NOT NULL COMMENT '1|Usuario|email',
  `si_rol_idsi_rol` int(10) UNSIGNED NOT NULL COMMENT '1|Rol|nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_bin COMMENT='1|1|Usuario Rol||';

--
-- Volcado de datos para la tabla `si_user_rol`
--

INSERT INTO `si_user_rol` (`idsi_user_rol`, `descripcion`, `si_user_idsi_user`, `si_rol_idsi_rol`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, NULL, 1, 1, 0, 1, '2022-05-04 16:12:44', '2022-05-04 16:12:44'),
(2, NULL, 1, 1, 1, 1, '2022-06-09 04:23:47', '2022-06-09 04:23:51'),
(3, NULL, 2, 2, 0, 1, '2022-06-17 14:59:44', '2022-06-17 14:59:44');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `subcatproceso`
--

CREATE TABLE `subcatproceso` (
  `idsubcatproceso` int(10) UNSIGNED NOT NULL,
  `nombre` varchar(85) DEFAULT NULL COMMENT '1|Nombre',
  `max` int(2) NOT NULL DEFAULT 1 COMMENT '1|Máximo de capturas',
  `catproceso_idcatproceso` int(10) UNSIGNED NOT NULL COMMENT '1|Categoría evidencia|nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|SubCategoria proceso-evidencia||';

--
-- Volcado de datos para la tabla `subcatproceso`
--

INSERT INTO `subcatproceso` (`idsubcatproceso`, `nombre`, `max`, `catproceso_idcatproceso`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, 'LIBERACIÓN DE ETIQUETA', 3, 1, 0, 1, '2022-05-04 21:19:38', '2022-06-09 17:08:34'),
(2, 'PRODUCTO TERMINADO', 10, 1, 0, 1, '2022-06-09 16:48:45', '2022-06-09 17:09:02'),
(3, 'MUESTRAS TESTIGO', 4, 1, 0, 1, '2022-06-09 17:09:28', '2022-06-09 17:09:28'),
(4, 'TEMPERATURAS', 10, 2, 0, 1, '2022-06-09 17:13:36', '2022-06-09 17:13:36'),
(5, 'LIBERACIÓN POR PALLET', 25, 3, 0, 1, '2022-06-09 17:17:28', '2022-06-09 17:17:28'),
(6, 'CARGA DE CONTENEDOR', 15, 3, 0, 1, '2022-06-09 17:17:56', '2022-06-09 17:17:56');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `subcatproceso_rol`
--

CREATE TABLE `subcatproceso_rol` (
  `idsubcatproceso_rol` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `subcatproceso_idsubcatproceso` int(10) UNSIGNED NOT NULL COMMENT '1|SubCategoria|nombre',
  `si_rol_idsi_rol` int(10) UNSIGNED NOT NULL COMMENT '1|Rol|nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|SubCategoria proceso-evidencia - Rol||';

--
-- Volcado de datos para la tabla `subcatproceso_rol`
--

INSERT INTO `subcatproceso_rol` (`idsubcatproceso_rol`, `subcatproceso_idsubcatproceso`, `si_rol_idsi_rol`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, 1, 1, 0, 1, '2022-05-04 21:19:54', '2022-05-04 21:19:54');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `subsubcatproceso`
--

CREATE TABLE `subsubcatproceso` (
  `idsubsubcatproceso` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `nombre` varchar(45) NOT NULL COMMENT '1|Nombre',
  `max` int(2) NOT NULL DEFAULT 1 COMMENT '1|Máximo de capturas',
  `subcatproceso_idsubcatproceso` int(10) UNSIGNED NOT NULL COMMENT '1|Sub categoría evidencia|nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Sub SubCategoria proceso-evidencia||';

--
-- Volcado de datos para la tabla `subsubcatproceso`
--

INSERT INTO `subsubcatproceso` (`idsubsubcatproceso`, `nombre`, `max`, `subcatproceso_idsubcatproceso`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, 'FECHA DE PROCESO', 1, 3, 0, 1, '2022-05-04 22:29:35', '2022-06-09 17:14:23'),
(2, 'ETA TEÓRICA', 1, 3, 0, 1, '2022-06-09 17:14:39', '2022-06-09 17:14:39'),
(3, 'ETA REAL', 1, 3, 0, 1, '2022-06-09 17:14:52', '2022-06-09 17:14:52'),
(4, 'MADURACIÓN', 1, 3, 0, 1, '2022-06-09 17:15:14', '2022-06-09 17:15:14'),
(5, 'SET POINT', 1, 6, 0, 1, '2022-06-09 17:20:17', '2022-06-09 17:20:17'),
(6, 'TEMPERATURA INTERNA CONTENEDOR', 1, 6, 0, 1, '2022-06-09 17:20:32', '2022-06-09 17:20:32'),
(7, 'CONTENEDOR', 1, 6, 0, 1, '2022-06-09 17:21:07', '2022-06-09 17:21:07'),
(8, 'TERMOGRAFICADOR 1', 1, 6, 0, 1, '2022-06-09 17:21:21', '2022-06-09 17:21:21'),
(9, 'TERMOGRAFICADOR 2', 1, 6, 0, 1, '2022-06-09 17:21:32', '2022-06-09 17:21:32'),
(10, 'TERMOGRAFICADOR 3', 1, 6, 0, 1, '2022-06-09 17:21:45', '2022-06-09 17:21:45'),
(11, 'PALLET 1', 1, 6, 0, 1, '2022-06-09 17:21:58', '2022-06-09 17:21:58'),
(12, 'PALLET 2', 1, 6, 0, 1, '2022-06-09 17:22:09', '2022-06-09 17:22:09'),
(13, 'PALLET 3', 1, 6, 0, 1, '2022-06-09 17:22:17', '2022-06-09 17:22:17'),
(14, 'PALLET 4', 1, 6, 0, 1, '2022-06-09 17:22:25', '2022-06-09 17:22:25'),
(15, 'PALLET 5', 1, 6, 0, 1, '2022-06-09 17:22:31', '2022-06-09 17:22:31'),
(16, 'CONTENEDOR CON CORTINA', 1, 6, 0, 1, '2022-06-09 17:22:47', '2022-06-09 17:22:47'),
(17, 'SELLO DE CONTENEDOR', 1, 6, 0, 1, '2022-06-09 17:23:01', '2022-06-09 17:23:01'),
(18, 'TERMÓMETRO', 1, 5, 0, 1, '2022-06-20 22:23:28', '2022-06-20 22:23:28'),
(19, 'PAPELETA', 1, 5, 0, 1, '2022-06-20 22:23:35', '2022-06-20 22:23:35'),
(20, 'ETIQUETA', 1, 5, 0, 1, '2022-06-20 22:23:42', '2022-06-20 22:23:42'),
(21, 'MALLA', 1, 5, 0, 1, '2022-06-20 22:23:50', '2022-06-20 22:23:50'),
(22, 'PLU', 1, 5, 0, 1, '2022-06-20 22:23:59', '2022-06-20 22:23:59'),
(23, 'ETIQUETA MALLA', 1, 5, 0, 1, '2022-06-20 22:24:11', '2022-06-20 22:24:11'),
(24, 'PRODUCTO TERMINADO', 1, 5, 0, 1, '2022-06-20 22:24:22', '2022-06-20 22:24:22'),
(25, 'PALLET COMPLETO', 1, 5, 0, 1, '2022-06-20 22:24:32', '2022-06-20 22:24:32');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `subsubcatproceso_rol`
--

CREATE TABLE `subsubcatproceso_rol` (
  `idsubsubcatproceso_rol` int(10) UNSIGNED NOT NULL COMMENT '0|',
  `subsubcatproceso_idsubsubcatproceso` int(10) UNSIGNED NOT NULL COMMENT '1|Sub subCategoria|nombre',
  `si_rol_idsi_rol` int(10) UNSIGNED NOT NULL COMMENT '1|Rol|nombre',
  `is_deleted` tinyint(1) NOT NULL DEFAULT 0 COMMENT '0|Eliminado',
  `created_by` int(10) NOT NULL COMMENT '0|Creado por',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp() COMMENT '0|Fecha de creación',
  `modified_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '0|Fecha de modificación'
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COMMENT='1|1|Sub SubCategoria proceso-evidencia - Rol||';

--
-- Volcado de datos para la tabla `subsubcatproceso_rol`
--

INSERT INTO `subsubcatproceso_rol` (`idsubsubcatproceso_rol`, `subsubcatproceso_idsubsubcatproceso`, `si_rol_idsi_rol`, `is_deleted`, `created_by`, `created_at`, `modified_at`) VALUES
(1, 1, 1, 0, 1, '2022-06-09 17:04:44', '2022-06-09 17:04:44');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `acopio`
--
ALTER TABLE `acopio`
  ADD PRIMARY KEY (`idacopio`),
  ADD UNIQUE KEY `idacopio_UNIQUE` (`idacopio`);

--
-- Indices de la tabla `calibre`
--
ALTER TABLE `calibre`
  ADD PRIMARY KEY (`idcalibre`),
  ADD UNIQUE KEY `idcalibre_UNIQUE` (`idcalibre`);

--
-- Indices de la tabla `catalogoincidencia`
--
ALTER TABLE `catalogoincidencia`
  ADD PRIMARY KEY (`idcatalogoincidencia`),
  ADD UNIQUE KEY `idcatalogoevidencia_UNIQUE` (`idcatalogoincidencia`);

--
-- Indices de la tabla `catproceso`
--
ALTER TABLE `catproceso`
  ADD PRIMARY KEY (`idcatproceso`),
  ADD UNIQUE KEY `idcatproceso_UNIQUE` (`idcatproceso`);

--
-- Indices de la tabla `catproceso_rol`
--
ALTER TABLE `catproceso_rol`
  ADD PRIMARY KEY (`idcatproceso_rol`),
  ADD UNIQUE KEY `idcatproceso_rol_UNIQUE` (`idcatproceso_rol`),
  ADD KEY `fk_catproceso_has_rol_rol1_idx` (`si_rol_idsi_rol`),
  ADD KEY `fk_catproceso_has_rol_catproceso1_idx` (`catproceso_idcatproceso`);

--
-- Indices de la tabla `cliente`
--
ALTER TABLE `cliente`
  ADD PRIMARY KEY (`idcliente`),
  ADD UNIQUE KEY `idcliente_UNIQUE` (`idcliente`);

--
-- Indices de la tabla `dano`
--
ALTER TABLE `dano`
  ADD PRIMARY KEY (`iddano`),
  ADD UNIQUE KEY `iddanos_UNIQUE` (`iddano`),
  ADD KEY `fk_dano_pedidolote1_idx` (`pedidolote_idpedidolote`);

--
-- Indices de la tabla `departamento`
--
ALTER TABLE `departamento`
  ADD PRIMARY KEY (`iddepartamento`),
  ADD UNIQUE KEY `iddepartamento_UNIQUE` (`iddepartamento`);

--
-- Indices de la tabla `destino`
--
ALTER TABLE `destino`
  ADD PRIMARY KEY (`iddestino`),
  ADD UNIQUE KEY `iddestino_UNIQUE` (`iddestino`);

--
-- Indices de la tabla `documento`
--
ALTER TABLE `documento`
  ADD PRIMARY KEY (`iddocumento`),
  ADD UNIQUE KEY `iddocumento_UNIQUE` (`iddocumento`),
  ADD KEY `fk_documento_lote1_idx` (`lote_idlote`);

--
-- Indices de la tabla `empresacorte`
--
ALTER TABLE `empresacorte`
  ADD PRIMARY KEY (`idempresacorte`),
  ADD UNIQUE KEY `idempresacorte_UNIQUE` (`idempresacorte`);

--
-- Indices de la tabla `estado`
--
ALTER TABLE `estado`
  ADD PRIMARY KEY (`idestado`),
  ADD UNIQUE KEY `idestado_UNIQUE` (`idestado`);

--
-- Indices de la tabla `evidencia`
--
ALTER TABLE `evidencia`
  ADD PRIMARY KEY (`idevidencia`),
  ADD UNIQUE KEY `idevidencia_UNIQUE` (`idevidencia`),
  ADD KEY `fk_evidencia_subcatproceso1_idx` (`subcatproceso_idsubcatproceso`),
  ADD KEY `fk_evidencia_catproceso1_idx` (`catproceso_idcatproceso`),
  ADD KEY `fk_evidencia_pedidolote1_idx` (`pedidolote_idpedidolote`),
  ADD KEY `fk_evidencia_subsubcatproceso1_idx` (`subsubcatproceso_idsubsubcatproceso`),
  ADD KEY `fk_evidencia_pedido1` (`pedido_idpedido`);

--
-- Indices de la tabla `huerta`
--
ALTER TABLE `huerta`
  ADD PRIMARY KEY (`idhuerta`),
  ADD UNIQUE KEY `idhuerto_UNIQUE` (`idhuerta`),
  ADD KEY `fk_huerta_municipio1_idx` (`municipio_idmunicipio`);

--
-- Indices de la tabla `incidencia`
--
ALTER TABLE `incidencia`
  ADD PRIMARY KEY (`idincidencia`),
  ADD UNIQUE KEY `idincidencia_UNIQUE` (`idincidencia`),
  ADD KEY `fk_incidencia_departamento1_idx` (`departamento_iddepartamento`),
  ADD KEY `fk_incidencia_catalogoincidencia1_idx` (`catalogoincidencia_idcatalogoincidencia`);

--
-- Indices de la tabla `lote`
--
ALTER TABLE `lote`
  ADD PRIMARY KEY (`idlote`),
  ADD UNIQUE KEY `idlote_UNIQUE` (`idlote`),
  ADD KEY `fk_lote_muestreolote1_idx` (`muestreolote_idmuestreolote`),
  ADD KEY `fk_lote_materiaseca1_idx` (`materiaseca_idmateriaseca`),
  ADD KEY `fk_lote_empresacorte1_idx` (`empresacorte_idempresacorte`),
  ADD KEY `fk_lote_huerto1_idx` (`huerta_idhuerta`);

--
-- Indices de la tabla `materiaseca`
--
ALTER TABLE `materiaseca`
  ADD PRIMARY KEY (`idmateriaseca`),
  ADD UNIQUE KEY `idmateriaseca_UNIQUE` (`idmateriaseca`);

--
-- Indices de la tabla `monitoreopeso`
--
ALTER TABLE `monitoreopeso`
  ADD PRIMARY KEY (`idmonitoreopeso`),
  ADD UNIQUE KEY `idmonitoreopeso_UNIQUE` (`idmonitoreopeso`),
  ADD KEY `fk_monitoreopeso_pedidolote1` (`pedidolote_idpedidolote`);

--
-- Indices de la tabla `muestrasdano`
--
ALTER TABLE `muestrasdano`
  ADD PRIMARY KEY (`idmuestrasdano`),
  ADD UNIQUE KEY `idmuestrasdano_UNIQUE` (`idmuestrasdano`),
  ADD KEY `fk_muestrasdano_dano1_idx` (`dano_iddano`);

--
-- Indices de la tabla `muestreolote`
--
ALTER TABLE `muestreolote`
  ADD PRIMARY KEY (`idmuestreolote`),
  ADD UNIQUE KEY `idmuestreolote_UNIQUE` (`idmuestreolote`);

--
-- Indices de la tabla `municipio`
--
ALTER TABLE `municipio`
  ADD PRIMARY KEY (`idmunicipio`),
  ADD UNIQUE KEY `idmunicipio_UNIQUE` (`idmunicipio`),
  ADD KEY `fk_municipio_estado1_idx` (`estado_idestado`);

--
-- Indices de la tabla `pedido`
--
ALTER TABLE `pedido`
  ADD PRIMARY KEY (`idpedido`),
  ADD UNIQUE KEY `idpedido_UNIQUE` (`idpedido`),
  ADD KEY `fk_pedido_cliente_idx` (`cliente_idcliente`),
  ADD KEY `fk_pedido_destino1_idx` (`destino_iddestino`);

--
-- Indices de la tabla `pedidolote`
--
ALTER TABLE `pedidolote`
  ADD PRIMARY KEY (`idpedidolote`),
  ADD UNIQUE KEY `idpedidolote_UNIQUE` (`idpedidolote`),
  ADD UNIQUE KEY `pedidolote_unique` (`pedido_idpedido`,`lote_idlote`),
  ADD KEY `fk_pedido_has_lote_lote1_idx` (`lote_idlote`),
  ADD KEY `fk_pedido_has_lote_pedido1_idx` (`pedido_idpedido`);

--
-- Indices de la tabla `peso`
--
ALTER TABLE `peso`
  ADD PRIMARY KEY (`idpeso`),
  ADD UNIQUE KEY `idpeso_UNIQUE` (`idpeso`),
  ADD KEY `fk_peso_pedidolote1_idx` (`pedidolote_idpedidolote`);

--
-- Indices de la tabla `plantilla`
--
ALTER TABLE `plantilla`
  ADD PRIMARY KEY (`idplantilla`),
  ADD UNIQUE KEY `idplantilla_UNIQUE` (`idplantilla`),
  ADD KEY `fk_cliente_has_destino_destino1_idx` (`destino_iddestino`),
  ADD KEY `fk_cliente_has_destino_cliente1_idx` (`cliente_idcliente`);

--
-- Indices de la tabla `plantilla_catproceso`
--
ALTER TABLE `plantilla_catproceso`
  ADD PRIMARY KEY (`idplantilla_catproceso`),
  ADD UNIQUE KEY `idplantilla_catproceso_UNIQUE` (`idplantilla_catproceso`),
  ADD KEY `fk_plantilla_has_catproceso_catproceso1_idx` (`catproceso_idcatproceso`),
  ADD KEY `fk_plantilla_has_catproceso_plantilla1_idx` (`plantilla_idplantilla`);

--
-- Indices de la tabla `plantilla_subcatproceso`
--
ALTER TABLE `plantilla_subcatproceso`
  ADD PRIMARY KEY (`idplantilla_subcatproceso`),
  ADD UNIQUE KEY `idplantilla_subcatproceso_UNIQUE` (`idplantilla_subcatproceso`),
  ADD KEY `fk_plantilla_has_subcatproceso_subcatproceso1_idx` (`subcatproceso_idsubcatproceso`),
  ADD KEY `fk_plantilla_has_subcatproceso_plantilla1_idx` (`plantilla_idplantilla`);

--
-- Indices de la tabla `plantilla_subsubcatproceso`
--
ALTER TABLE `plantilla_subsubcatproceso`
  ADD PRIMARY KEY (`idplantilla_subsubcatproceso`),
  ADD UNIQUE KEY `idplantilla_subsubcatproceso_UNIQUE` (`idplantilla_subsubcatproceso`),
  ADD KEY `fk_plantilla_has_subsubcatproceso_subsubcatproceso1_idx` (`subsubcatproceso_idsubsubcatproceso`),
  ADD KEY `fk_plantilla_has_subsubcatproceso_plantilla1_idx` (`plantilla_idplantilla`);

--
-- Indices de la tabla `recepcionacopio`
--
ALTER TABLE `recepcionacopio`
  ADD PRIMARY KEY (`idrecepcionacopio`),
  ADD UNIQUE KEY `idrecepcionacopio_UNIQUE` (`idrecepcionacopio`),
  ADD KEY `fk_recepcionacopio_huerta1_idx` (`huerta_idhuerta`),
  ADD KEY `fk_recepcionacopio_acopio1_idx` (`acopio_idacopio`),
  ADD KEY `fk_recepcionacopio_materiaseca1_idx` (`materiaseca_idmateriaseca`);

--
-- Indices de la tabla `reportegenerado`
--
ALTER TABLE `reportegenerado`
  ADD PRIMARY KEY (`idreportegenerado`),
  ADD UNIQUE KEY `idreportegenerado_UNIQUE` (`idreportegenerado`),
  ADD KEY `fk_reportegenerado_pedido1_idx` (`pedido_idpedido`);

--
-- Indices de la tabla `si_alerta`
--
ALTER TABLE `si_alerta`
  ADD PRIMARY KEY (`idsi_alerta`),
  ADD UNIQUE KEY `idsi_alerta_UNIQUE` (`idsi_alerta`),
  ADD KEY `fk_alerta_si_user1_idx` (`si_user_idsi_user`);

--
-- Indices de la tabla `si_device`
--
ALTER TABLE `si_device`
  ADD PRIMARY KEY (`idsi_device`),
  ADD UNIQUE KEY `idsi_device_UNIQUE` (`idsi_device`),
  ADD UNIQUE KEY `SIUSER_UNIQUE` (`si_user_idsi_user`),
  ADD KEY `fk_device_user1_idx` (`si_user_idsi_user`),
  ADD KEY `fk_device_si_rol1_idx` (`si_rol_idsi_rol`);

--
-- Indices de la tabla `si_log`
--
ALTER TABLE `si_log`
  ADD PRIMARY KEY (`idsi_log`),
  ADD UNIQUE KEY `idsi_log_UNIQUE` (`idsi_log`),
  ADD KEY `fk_Log_Modulo1_idx` (`si_modulo_idsi_modulo`);

--
-- Indices de la tabla `si_modulo`
--
ALTER TABLE `si_modulo`
  ADD PRIMARY KEY (`idsi_modulo`),
  ADD UNIQUE KEY `idsi_modulo_UNIQUE` (`idsi_modulo`);

--
-- Indices de la tabla `si_permiso`
--
ALTER TABLE `si_permiso`
  ADD PRIMARY KEY (`idsi_permiso`),
  ADD UNIQUE KEY `idsi_permiso_UNIQUE` (`idsi_permiso`),
  ADD KEY `fk_permiso_modulo1_idx` (`si_modulo_idsi_modulo`);

--
-- Indices de la tabla `si_rol`
--
ALTER TABLE `si_rol`
  ADD PRIMARY KEY (`idsi_rol`),
  ADD UNIQUE KEY `idsi_rol_UNIQUE` (`idsi_rol`);

--
-- Indices de la tabla `si_rol_permiso`
--
ALTER TABLE `si_rol_permiso`
  ADD PRIMARY KEY (`idsi_rol_permiso`),
  ADD UNIQUE KEY `idsi_rol_permisos_UNIQUE` (`idsi_rol_permiso`),
  ADD KEY `fk_rol_permiso_permiso1_idx` (`si_permiso_idsi_permiso`),
  ADD KEY `fk_rol_permiso_rol1_idx` (`si_rol_idsi_rol`);

--
-- Indices de la tabla `si_sesion`
--
ALTER TABLE `si_sesion`
  ADD PRIMARY KEY (`idsi_sesion`),
  ADD UNIQUE KEY `idsi_sesion_UNIQUE` (`idsi_sesion`),
  ADD UNIQUE KEY `iduser_unique` (`si_user_idsi_user`),
  ADD KEY `fk_sesion_user1_idx` (`si_user_idsi_user`);

--
-- Indices de la tabla `si_sesionestado`
--
ALTER TABLE `si_sesionestado`
  ADD PRIMARY KEY (`idsi_sesionestado`),
  ADD UNIQUE KEY `idsi_sesion_UNIQUE` (`idsi_sesionestado`),
  ADD KEY `fk_sesionestado_sesion1_idx` (`si_sesion_idsi_sesion`);

--
-- Indices de la tabla `si_user`
--
ALTER TABLE `si_user`
  ADD PRIMARY KEY (`idsi_user`),
  ADD UNIQUE KEY `iduser_UNIQUE` (`idsi_user`);

--
-- Indices de la tabla `si_user_rol`
--
ALTER TABLE `si_user_rol`
  ADD PRIMARY KEY (`idsi_user_rol`),
  ADD UNIQUE KEY `idsi_user_rol_UNIQUE` (`idsi_user_rol`),
  ADD KEY `fk_user_rol_rol1_idx` (`si_rol_idsi_rol`),
  ADD KEY `fk_user_rol_user1_idx` (`si_user_idsi_user`);

--
-- Indices de la tabla `subcatproceso`
--
ALTER TABLE `subcatproceso`
  ADD PRIMARY KEY (`idsubcatproceso`),
  ADD UNIQUE KEY `idsubcatproceso_UNIQUE` (`idsubcatproceso`),
  ADD KEY `fk_subcatproceso_catproceso1_idx` (`catproceso_idcatproceso`);

--
-- Indices de la tabla `subcatproceso_rol`
--
ALTER TABLE `subcatproceso_rol`
  ADD PRIMARY KEY (`idsubcatproceso_rol`),
  ADD UNIQUE KEY `idsubcatproceso_rol_UNIQUE` (`idsubcatproceso_rol`),
  ADD KEY `fk_subcatproceso_has_rol_rol1_idx` (`si_rol_idsi_rol`),
  ADD KEY `fk_subcatproceso_has_rol_subcatproceso1_idx` (`subcatproceso_idsubcatproceso`);

--
-- Indices de la tabla `subsubcatproceso`
--
ALTER TABLE `subsubcatproceso`
  ADD PRIMARY KEY (`idsubsubcatproceso`),
  ADD UNIQUE KEY `idsubsubcatproceso_UNIQUE` (`idsubsubcatproceso`),
  ADD KEY `fk_subsubcatproceso_subcatproceso1_idx` (`subcatproceso_idsubcatproceso`);

--
-- Indices de la tabla `subsubcatproceso_rol`
--
ALTER TABLE `subsubcatproceso_rol`
  ADD PRIMARY KEY (`idsubsubcatproceso_rol`),
  ADD UNIQUE KEY `idsubsubcatproceso_rol_UNIQUE` (`idsubsubcatproceso_rol`),
  ADD KEY `fk_subsubcatproceso_has_rol_rol1_idx` (`si_rol_idsi_rol`),
  ADD KEY `fk_subsubcatproceso_has_rol_subsubcatproceso1_idx` (`subsubcatproceso_idsubsubcatproceso`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `acopio`
--
ALTER TABLE `acopio`
  MODIFY `idacopio` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `calibre`
--
ALTER TABLE `calibre`
  MODIFY `idcalibre` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `catalogoincidencia`
--
ALTER TABLE `catalogoincidencia`
  MODIFY `idcatalogoincidencia` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `catproceso`
--
ALTER TABLE `catproceso`
  MODIFY `idcatproceso` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `catproceso_rol`
--
ALTER TABLE `catproceso_rol`
  MODIFY `idcatproceso_rol` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT de la tabla `cliente`
--
ALTER TABLE `cliente`
  MODIFY `idcliente` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `dano`
--
ALTER TABLE `dano`
  MODIFY `iddano` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `departamento`
--
ALTER TABLE `departamento`
  MODIFY `iddepartamento` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `destino`
--
ALTER TABLE `destino`
  MODIFY `iddestino` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `documento`
--
ALTER TABLE `documento`
  MODIFY `iddocumento` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `empresacorte`
--
ALTER TABLE `empresacorte`
  MODIFY `idempresacorte` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `estado`
--
ALTER TABLE `estado`
  MODIFY `idestado` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT de la tabla `evidencia`
--
ALTER TABLE `evidencia`
  MODIFY `idevidencia` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `huerta`
--
ALTER TABLE `huerta`
  MODIFY `idhuerta` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `incidencia`
--
ALTER TABLE `incidencia`
  MODIFY `idincidencia` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `lote`
--
ALTER TABLE `lote`
  MODIFY `idlote` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `materiaseca`
--
ALTER TABLE `materiaseca`
  MODIFY `idmateriaseca` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `monitoreopeso`
--
ALTER TABLE `monitoreopeso`
  MODIFY `idmonitoreopeso` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `muestrasdano`
--
ALTER TABLE `muestrasdano`
  MODIFY `idmuestrasdano` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `muestreolote`
--
ALTER TABLE `muestreolote`
  MODIFY `idmuestreolote` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `municipio`
--
ALTER TABLE `municipio`
  MODIFY `idmunicipio` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=92;

--
-- AUTO_INCREMENT de la tabla `pedido`
--
ALTER TABLE `pedido`
  MODIFY `idpedido` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `pedidolote`
--
ALTER TABLE `pedidolote`
  MODIFY `idpedidolote` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `peso`
--
ALTER TABLE `peso`
  MODIFY `idpeso` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `plantilla`
--
ALTER TABLE `plantilla`
  MODIFY `idplantilla` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `plantilla_catproceso`
--
ALTER TABLE `plantilla_catproceso`
  MODIFY `idplantilla_catproceso` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `plantilla_subcatproceso`
--
ALTER TABLE `plantilla_subcatproceso`
  MODIFY `idplantilla_subcatproceso` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `plantilla_subsubcatproceso`
--
ALTER TABLE `plantilla_subsubcatproceso`
  MODIFY `idplantilla_subsubcatproceso` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `recepcionacopio`
--
ALTER TABLE `recepcionacopio`
  MODIFY `idrecepcionacopio` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `reportegenerado`
--
ALTER TABLE `reportegenerado`
  MODIFY `idreportegenerado` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `si_alerta`
--
ALTER TABLE `si_alerta`
  MODIFY `idsi_alerta` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `si_device`
--
ALTER TABLE `si_device`
  MODIFY `idsi_device` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `si_log`
--
ALTER TABLE `si_log`
  MODIFY `idsi_log` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `si_modulo`
--
ALTER TABLE `si_modulo`
  MODIFY `idsi_modulo` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=47;

--
-- AUTO_INCREMENT de la tabla `si_permiso`
--
ALTER TABLE `si_permiso`
  MODIFY `idsi_permiso` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=47;

--
-- AUTO_INCREMENT de la tabla `si_rol`
--
ALTER TABLE `si_rol`
  MODIFY `idsi_rol` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `si_rol_permiso`
--
ALTER TABLE `si_rol_permiso`
  MODIFY `idsi_rol_permiso` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `si_sesion`
--
ALTER TABLE `si_sesion`
  MODIFY `idsi_sesion` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `si_sesionestado`
--
ALTER TABLE `si_sesionestado`
  MODIFY `idsi_sesionestado` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|';

--
-- AUTO_INCREMENT de la tabla `si_user`
--
ALTER TABLE `si_user`
  MODIFY `idsi_user` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `si_user_rol`
--
ALTER TABLE `si_user_rol`
  MODIFY `idsi_user_rol` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `subcatproceso`
--
ALTER TABLE `subcatproceso`
  MODIFY `idsubcatproceso` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT de la tabla `subcatproceso_rol`
--
ALTER TABLE `subcatproceso_rol`
  MODIFY `idsubcatproceso_rol` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `subsubcatproceso`
--
ALTER TABLE `subsubcatproceso`
  MODIFY `idsubsubcatproceso` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT de la tabla `subsubcatproceso_rol`
--
ALTER TABLE `subsubcatproceso_rol`
  MODIFY `idsubsubcatproceso_rol` int(10) UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '0|', AUTO_INCREMENT=2;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `catproceso_rol`
--
ALTER TABLE `catproceso_rol`
  ADD CONSTRAINT `fk_catproceso_has_rol_catproceso1` FOREIGN KEY (`catproceso_idcatproceso`) REFERENCES `catproceso` (`idcatproceso`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_catproceso_has_rol_rol1` FOREIGN KEY (`si_rol_idsi_rol`) REFERENCES `si_rol` (`idsi_rol`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `dano`
--
ALTER TABLE `dano`
  ADD CONSTRAINT `fk_dano_pedidolote1` FOREIGN KEY (`pedidolote_idpedidolote`) REFERENCES `pedidolote` (`idpedidolote`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `documento`
--
ALTER TABLE `documento`
  ADD CONSTRAINT `fk_documento_lote1` FOREIGN KEY (`lote_idlote`) REFERENCES `lote` (`idlote`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `evidencia`
--
ALTER TABLE `evidencia`
  ADD CONSTRAINT `fk_evidencia_catproceso1` FOREIGN KEY (`catproceso_idcatproceso`) REFERENCES `catproceso` (`idcatproceso`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_evidencia_pedido1` FOREIGN KEY (`pedido_idpedido`) REFERENCES `pedido` (`idpedido`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_evidencia_subcatproceso1` FOREIGN KEY (`subcatproceso_idsubcatproceso`) REFERENCES `subcatproceso` (`idsubcatproceso`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `huerta`
--
ALTER TABLE `huerta`
  ADD CONSTRAINT `fk_huerta_municipio1` FOREIGN KEY (`municipio_idmunicipio`) REFERENCES `municipio` (`idmunicipio`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `incidencia`
--
ALTER TABLE `incidencia`
  ADD CONSTRAINT `fk_incidencia_catalogoincidencia1` FOREIGN KEY (`catalogoincidencia_idcatalogoincidencia`) REFERENCES `catalogoincidencia` (`idcatalogoincidencia`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_incidencia_departamento1` FOREIGN KEY (`departamento_iddepartamento`) REFERENCES `departamento` (`iddepartamento`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `lote`
--
ALTER TABLE `lote`
  ADD CONSTRAINT `fk_lote_empresacorte1` FOREIGN KEY (`empresacorte_idempresacorte`) REFERENCES `empresacorte` (`idempresacorte`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_lote_huerto1` FOREIGN KEY (`huerta_idhuerta`) REFERENCES `huerta` (`idhuerta`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_lote_materiaseca1` FOREIGN KEY (`materiaseca_idmateriaseca`) REFERENCES `materiaseca` (`idmateriaseca`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_lote_muestreolote1` FOREIGN KEY (`muestreolote_idmuestreolote`) REFERENCES `muestreolote` (`idmuestreolote`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `monitoreopeso`
--
ALTER TABLE `monitoreopeso`
  ADD CONSTRAINT `fk_monitoreopeso_pedidolote1` FOREIGN KEY (`pedidolote_idpedidolote`) REFERENCES `pedidolote` (`idpedidolote`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `muestrasdano`
--
ALTER TABLE `muestrasdano`
  ADD CONSTRAINT `fk_muestrasdano_dano1` FOREIGN KEY (`dano_iddano`) REFERENCES `dano` (`iddano`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `municipio`
--
ALTER TABLE `municipio`
  ADD CONSTRAINT `fk_municipio_estado1` FOREIGN KEY (`estado_idestado`) REFERENCES `estado` (`idestado`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `pedido`
--
ALTER TABLE `pedido`
  ADD CONSTRAINT `fk_pedido_cliente` FOREIGN KEY (`cliente_idcliente`) REFERENCES `cliente` (`idcliente`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_pedido_destino1` FOREIGN KEY (`destino_iddestino`) REFERENCES `destino` (`iddestino`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `pedidolote`
--
ALTER TABLE `pedidolote`
  ADD CONSTRAINT `fk_pedido_has_lote_lote1` FOREIGN KEY (`lote_idlote`) REFERENCES `lote` (`idlote`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_pedido_has_lote_pedido1` FOREIGN KEY (`pedido_idpedido`) REFERENCES `pedido` (`idpedido`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `peso`
--
ALTER TABLE `peso`
  ADD CONSTRAINT `fk_peso_pedidolote1` FOREIGN KEY (`pedidolote_idpedidolote`) REFERENCES `pedidolote` (`idpedidolote`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `plantilla`
--
ALTER TABLE `plantilla`
  ADD CONSTRAINT `fk_cliente_has_destino_cliente1` FOREIGN KEY (`cliente_idcliente`) REFERENCES `cliente` (`idcliente`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_cliente_has_destino_destino1` FOREIGN KEY (`destino_iddestino`) REFERENCES `destino` (`iddestino`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `plantilla_catproceso`
--
ALTER TABLE `plantilla_catproceso`
  ADD CONSTRAINT `fk_plantilla_has_catproceso_catproceso1` FOREIGN KEY (`catproceso_idcatproceso`) REFERENCES `catproceso` (`idcatproceso`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_plantilla_has_catproceso_plantilla1` FOREIGN KEY (`plantilla_idplantilla`) REFERENCES `plantilla` (`idplantilla`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `plantilla_subcatproceso`
--
ALTER TABLE `plantilla_subcatproceso`
  ADD CONSTRAINT `fk_plantilla_has_subcatproceso_plantilla1` FOREIGN KEY (`plantilla_idplantilla`) REFERENCES `plantilla` (`idplantilla`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_plantilla_has_subcatproceso_subcatproceso1` FOREIGN KEY (`subcatproceso_idsubcatproceso`) REFERENCES `subcatproceso` (`idsubcatproceso`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `plantilla_subsubcatproceso`
--
ALTER TABLE `plantilla_subsubcatproceso`
  ADD CONSTRAINT `fk_plantilla_has_subsubcatproceso_plantilla1` FOREIGN KEY (`plantilla_idplantilla`) REFERENCES `plantilla` (`idplantilla`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_plantilla_has_subsubcatproceso_subsubcatproceso1` FOREIGN KEY (`subsubcatproceso_idsubsubcatproceso`) REFERENCES `subsubcatproceso` (`idsubsubcatproceso`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `recepcionacopio`
--
ALTER TABLE `recepcionacopio`
  ADD CONSTRAINT `fk_recepcionacopio_acopio1` FOREIGN KEY (`acopio_idacopio`) REFERENCES `acopio` (`idacopio`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_recepcionacopio_huerta1` FOREIGN KEY (`huerta_idhuerta`) REFERENCES `huerta` (`idhuerta`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_recepcionacopio_materiaseca1` FOREIGN KEY (`materiaseca_idmateriaseca`) REFERENCES `materiaseca` (`idmateriaseca`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `reportegenerado`
--
ALTER TABLE `reportegenerado`
  ADD CONSTRAINT `fk_reportegenerado_pedido1` FOREIGN KEY (`pedido_idpedido`) REFERENCES `pedido` (`idpedido`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `si_alerta`
--
ALTER TABLE `si_alerta`
  ADD CONSTRAINT `fk_alerta_si_user1` FOREIGN KEY (`si_user_idsi_user`) REFERENCES `si_user` (`idsi_user`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `si_device`
--
ALTER TABLE `si_device`
  ADD CONSTRAINT `fk_device_si_rol1` FOREIGN KEY (`si_rol_idsi_rol`) REFERENCES `si_rol` (`idsi_rol`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_device_user1` FOREIGN KEY (`si_user_idsi_user`) REFERENCES `si_user` (`idsi_user`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `si_log`
--
ALTER TABLE `si_log`
  ADD CONSTRAINT `fk_Log_Modulo1` FOREIGN KEY (`si_modulo_idsi_modulo`) REFERENCES `si_modulo` (`idsi_modulo`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `si_permiso`
--
ALTER TABLE `si_permiso`
  ADD CONSTRAINT `fk_permiso_modulo1` FOREIGN KEY (`si_modulo_idsi_modulo`) REFERENCES `si_modulo` (`idsi_modulo`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `si_rol_permiso`
--
ALTER TABLE `si_rol_permiso`
  ADD CONSTRAINT `fk_rol_permiso_permiso1` FOREIGN KEY (`si_permiso_idsi_permiso`) REFERENCES `si_permiso` (`idsi_permiso`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_rol_permiso_rol1` FOREIGN KEY (`si_rol_idsi_rol`) REFERENCES `si_rol` (`idsi_rol`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `si_sesion`
--
ALTER TABLE `si_sesion`
  ADD CONSTRAINT `fk_sesion_user1` FOREIGN KEY (`si_user_idsi_user`) REFERENCES `si_user` (`idsi_user`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `si_user_rol`
--
ALTER TABLE `si_user_rol`
  ADD CONSTRAINT `fk_user_rol_rol1` FOREIGN KEY (`si_rol_idsi_rol`) REFERENCES `si_rol` (`idsi_rol`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_user_rol_user1` FOREIGN KEY (`si_user_idsi_user`) REFERENCES `si_user` (`idsi_user`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `subcatproceso`
--
ALTER TABLE `subcatproceso`
  ADD CONSTRAINT `fk_subcatproceso_catproceso1` FOREIGN KEY (`catproceso_idcatproceso`) REFERENCES `catproceso` (`idcatproceso`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `subcatproceso_rol`
--
ALTER TABLE `subcatproceso_rol`
  ADD CONSTRAINT `fk_subcatproceso_has_rol_rol1` FOREIGN KEY (`si_rol_idsi_rol`) REFERENCES `si_rol` (`idsi_rol`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_subcatproceso_has_rol_subcatproceso1` FOREIGN KEY (`subcatproceso_idsubcatproceso`) REFERENCES `subcatproceso` (`idsubcatproceso`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `subsubcatproceso`
--
ALTER TABLE `subsubcatproceso`
  ADD CONSTRAINT `fk_subsubcatproceso_subcatproceso1` FOREIGN KEY (`subcatproceso_idsubcatproceso`) REFERENCES `subcatproceso` (`idsubcatproceso`) ON DELETE NO ACTION ON UPDATE NO ACTION;

--
-- Filtros para la tabla `subsubcatproceso_rol`
--
ALTER TABLE `subsubcatproceso_rol`
  ADD CONSTRAINT `fk_subsubcatproceso_has_rol_rol1` FOREIGN KEY (`si_rol_idsi_rol`) REFERENCES `si_rol` (`idsi_rol`) ON DELETE NO ACTION ON UPDATE NO ACTION,
  ADD CONSTRAINT `fk_subsubcatproceso_has_rol_subsubcatproceso1` FOREIGN KEY (`subsubcatproceso_idsubsubcatproceso`) REFERENCES `subsubcatproceso` (`idsubsubcatproceso`) ON DELETE NO ACTION ON UPDATE NO ACTION;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
