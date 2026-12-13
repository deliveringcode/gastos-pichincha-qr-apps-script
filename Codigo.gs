/**
 * CONFIGURACIÓN (Proyecto > Configuración > Propiedades de la secuencia de comandos):
 *   SHEET_ID           = ID de tu Google Sheet (la parte larga de la URL)
 *   SHEET_NAME         = nombre de la pestaña (ej: "Pagos")
 */


const ENCABEZADOS = [
  'Registrado', 'Fecha pago', 'Hora', 'Monto','Tipo', 'Banco / Plataforma',
  'Ordenante', 'Destinatario', 'comprobante'
];

function props_() {
  return PropertiesService.getScriptProperties();
}

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index').setTitle('Dashboard Pagos')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function obtenerDatos() {
  //const hoja = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("pagos");

  const filas = hoja.getDataRange().getDisplayValues();
  filas.shift(); 

  return filas.reverse().map(fila => ({
    fecha: fila[1],
    monto: fila[3],
    tipo: fila[4],
    de: fila[6],
    para: fila[7],
    comprobante: fila[8],
    concepto: fila[9],
    estado: fila[10]
  }));
}

function obtenerCuentas() {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("cuentas");
  const filas = hoja.getDataRange().getDisplayValues();
  return filas.reverse().map(fila => ({
    cuenta: fila[0]   
  }));
}

function guardarDatos(datos) {
  console.log(datos);
  
  const modo = datos.modo;
  let msj = "";
  const ss = SpreadsheetApp.openById(props_().getProperty('SHEET_ID'));
    const nombre = props_().getProperty('SHEET_NAME');
    const hoja = ss.getSheetByName(nombre) || ss.insertSheet(nombre);
    if (hoja.getLastRow() === 0) hoja.appendRow(ENCABEZADOS);
  const ahora = new Date();

  //según el modo enviado desde el formulario se guarda según la información de cada qr escaneado
  if( modo == 'qr' ){
    const arr_codigoQR = datos.codigoQR;
    let registrados = 0;
    let duplicados = 0;
    
    //obtener cuentas origen
    //a veces se necesita trabajar con dos o tres cuentas para el negocio, asegúrate de tener el nombre completo de la cuenta
    //a la que se transfiere tal y como aparece en los comprobantes, caso contrario no se podrá clasificar como tipo ingreso
    const hojaCuentas = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("cuentas");

    let cuentasPersonales = hojaCuentas.getDataRange().getDisplayValues();
    cuentasPersonales = cuentasPersonales.map(fila => fila[0].toLowerCase());
    //log_('cuentasPersonales',cuentasPersonales);

    for (const codigoQR of arr_codigoQR) {
        const arr = codigoQR.split(":");
        
        const monto=arr[8];
        const banco=arr[2];
        const ordenante=arr[3].toLowerCase();
        const destinatario=arr[6].toLowerCase();
        const comprobante=arr[11];
        const fecha=new Date(arr[9] * 1000);;
        
        const dia = String(fecha.getDate()).padStart(2, '0');
        const mes = String(fecha.getMonth() + 1).padStart(2, '0'); // Los meses van de 0 a 11
        const anio = fecha.getFullYear();
      
        const horas = String(fecha.getHours()).padStart(2, '0');
        const minutos = String(fecha.getMinutes()).padStart(2, '0');

        const fechaFormateada = `${dia}/${mes}/${anio}`;
        const horaFormateada =   `${horas}:${minutos}`;
        const tipoPago = cuentasPersonales.includes(destinatario)?"Ingreso":"Gasto";
        log_('destinatario-tipo',destinatario+'--'+tipoPago);
   
        if (comprobante && existe_(hoja, 'comprobante', comprobante)){ 
          duplicados++;
        }
        else{

          hoja.appendRow([
            ahora,fechaFormateada, horaFormateada, monto,tipoPago, banco, ordenante,destinatario,
            comprobante , '', '',
            '', '', codigoQR
          ]);
          registrados++;
        }
    }
    
    msj = "Se registraron "+registrados+" de "+arr_codigoQR.length+" comprobantes";
    msj+=duplicados>0?". se descartaron "+duplicados+" duplicados":"";
  }
  else{
    

    const horas = ahora.getHours();       
    const minutos = ahora.getMinutes();   
    const segundos = ahora.getSeconds(); 

    let hora = horas+":"+minutos+":"+segundos;
     hoja.appendRow([
            ahora,new Date(), hora, datos.monto,datos.tipo, "", "Caja chica","",
            "" , datos.concepto, '',
            '', '', ""
          ]);
      msj = "Se registró el movimiento con monto:"+datos.monto;
  }
  return msj;
}

function log_(paso, detalle) {
  try {
    const ss = SpreadsheetApp.openById(props_().getProperty('SHEET_ID'));
    const h = ss.getSheetByName('Log') || ss.insertSheet('Log');
    h.appendRow([new Date(), paso, String(detalle).slice(0, 1000)]);
  } catch (e) {}
}
function existe_(hoja, encabezado, valor) {
  const ult = hoja.getLastRow();
  if (ult < 2 || !valor) return false;
  const col = ENCABEZADOS.indexOf(encabezado) + 1;
  if( encabezado == 'comprobante')
  log_('compro col', col+'-'+valor);
  return hoja.getRange(2, col, ult - 1, 1)
    .createTextFinder(String(valor)).matchEntireCell(true).findNext() !== null;
}

