const dotenv = require('dotenv');
dotenv.config();

const PdfService = {};

function getHtmlHead() {

    // HTML for PDF
    return `
    <head>
      <meta charset="utf-8">
      <title></title>
      <style>
      
      html, body, div, p, header,hgroup, h1, h2,article, aside, details, figcaption, figure, footer, header, hgroup, menu, nav, section {
          margin: 0;
          padding: 0;
      }
      article, aside, details, figcaption, figure, footer, header, hgroup, menu, nav, section {
          display: block;
      }
      html {
          font-size: 100%;
      }
      body {
          width: 100%;
          height:100%;
          font-size: 0.8rem;
          background-color:#fff;
          color:#333;
           font-family: "  Regular", "Helvetica", "Arial", "Verdana", "sans-serif";
          -webkit-font-smoothing: antialiased;
      }
      *, *:before, *:after {
          box-sizing: border-box;
          -webkit-box-sizing: border-box;
      }
      html {
          height: 100%;
          zoom: 0.55;
      }
      .w0 {
          width: 100%;
      }
      .h0 {
          height: 100%;
      }
      .pf {
          position: relative;
          background-color: white;
          overflow: hidden;
          margin: 0;
          border: 0;
          page-break-after: auto;
      }

      .container {
          margin: 0;
          display: -webkit-box;
          display: -moz-box;
          display: -ms-flexbox;
          display: -webkit-flex;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100%;
      }
      .header .col-sm-4, .header .col-sm-5, .header .col-sm-2, .header .col-sm-3 {
        height: 120px;
        padding: 8px 8px;
        font-size: 10px;
        text-align: center;
        display : flex;
        align-items : center;
        justify-content: center;
      }
      .title {
        padding: 7px 0;
        font-size: 8px;
        background-color: green;
        color: #fff;
        text-align: center;
        height: 22px; 
        overflow: hidden;
      }
      .imagen {
        padding: 0 0;
        background-color: white;
        color: #333;
        text-align: center;
        height: 168px;
        display : flex;
        align-items : center;
        justify-content: center;
      }

      /*---------------------------------------—--------
         Grid system
       *----------------------------------------------- */
      .row {
          display: block;
      }
      .col {
        width: 100%;
      }
      .col-sm-12, .col-sm-6, .col-sm-4, .col-sm-5, .col-sm-3, .col-sm-2  {
          position: relative;
          min-height: 1px;
          width: 100%;
          padding-right: 12px;
          padding-left: 12px;
          font-weight: 600;
      }
      [class*="col-sm-"] {
          padding-top: 12px;
          padding-bottom: 12px;
      }
      .col-sm-12 {
        width: 100.0%;
        float: left;
      }
      .col-sm-6 {
        width: 50.0%;
        float: left;
      }
      .col-sm-5 {
        width: 41.6%;
        float: left;
      }
      .col-sm-4 {
          width: 33.3%;
          float: left;
      }
      .col-sm-3 {
        width: 25%;
        float: left;
      }
      .col-sm-2 {
        width: 16.6%;
        float: left;
      }
    </style>
    </head>
      `;
}

function getColsArray(arreglo) {
  var colsArray = [];
  var lengthCols = 0;
  var chunkSizes = [];
  var colsArrayLength = 0;
  var arregloLength = arreglo.length || 0;
  var i = 0;
  
  if (arregloLength) {
    for (const element in arreglo) {
      if (arreglo.hasOwnProperty(element)) {
        var col = {
          title: arreglo[element].nombre,
          url: arreglo[element].url,
          cols: arreglo[element].cols
        };
        colsArray.push(col);
        lengthCols += +arreglo[element].cols;
        colsArrayLength++;
        i++;
        
        if (lengthCols === 36) {
          // quedó justo para llenar 3 filas de 12 columnas
          chunkSizes.push(colsArrayLength);
          // Limpia contador de total de columas para crear otro chunk
          lengthCols = 0;
          colsArrayLength = 0;
        } else if (lengthCols > 36) {
          // se pasó y debe quitar el último elemento
          chunkSizes.push(colsArrayLength - 1);
          // Limpia contador de total de columas para crear otro chunk añadiendo la anterior evidencia que se eliminó
          lengthCols = +arreglo[element].cols;
          colsArrayLength = 0;
        } else if (arregloLength === i) {
          // Ya terminó y guarda los que sobraron
          chunkSizes.push(colsArrayLength);
        }
      }
    }
  }
  return [colsArray, chunkSizes];
}

function chunkArray(colsArray, chunkSizes) {
  var pedazos = [];
  var ini = 0;
  var fin = 0;
  chunkSizes.forEach(chunkSize => {
    fin = fin + chunkSize;
    pedazos.push(colsArray.slice(ini, fin));
    ini = fin;
  });
  return pedazos;
}

PdfService.generateHtml = (evidencias, cliente_logo, tipo) => {
  var resultColsArray = getColsArray(evidencias);
  var colsArray = resultColsArray[0];
  var chunkSizes = resultColsArray[1];

  var pedazos = chunkArray(colsArray, chunkSizes);
  
  // HTML for PDF
  var html = `
  <html style="zoom: 0.55 !important;">
  ${getHtmlHead()}
  <body>`;

  for (const page in pedazos) {
    if (pedazos.hasOwnProperty(page)) {

      var evidencias = pedazos[page];

      var textoCabecera = `
        <p style="text-align: center; padding-top: 8px;">
          AVOTRACK S.A. DE C.V. <br>
          CRISTOBAL COLÓN S/N <br>
          GER 02642624S <br>
          CIUDAD GUZMÁN, JAL.
        </p>
          `;

      if (tipo === 'monitoreopeso') {
        textoCabecera = `
        <p style="text-align: center; padding-top: 18px; font-size:16px">
          MONITOREO DE PESO NETO
        </p>
        `;
      }

      html += `
      <div>
        <div class="pf w0 h0" data-page-no="${page + 1}">
          
          <div class="row header">
              <div class="col-sm-3">
              <img src="${process.env.HOST}/logo.png" width="115" height="72">
              </div>
              <div class="col-sm-4">
                  ${textoCabecera}
              </div>
              <div class="col-sm-5">
              <img src="${cliente_logo}" height="72">
              </div>
          </div>
    
          <div class="row">`;
    
          if (evidencias.length) {
            for (const element in evidencias) {
              if (evidencias.hasOwnProperty(element)) {
    
                html += `
                <div class="col-sm-${evidencias[element].cols}" *ngFor="let imagen of item.capturaevidencia">
                  <div class="row">
                      <div class="col title">
                        ${evidencias[element].title}
                      </div>
                  </div>
                  <div class="row">
                      <div class="col imagen">
                        <img src="${evidencias[element].url}" alt="" style="width: 100%; height: 168px;">
                      </div>
                  </div>
                </div>
                `;
    
              }
            }
          }
    
          html += `
          </div>
        </div>
      </div>`;
    
    }
  }

  html += `
  </body>
  </html>
    `;

  return html;
}


module.exports = PdfService;