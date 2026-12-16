# 💸 App para gastos personales y Lector de QR de comprobantes de banco pichincha

![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-4285F4?style=for-the-badge&logo=google&logoColor=white)
![Google Sheets](https://img.shields.io/badge/Google%20Sheets-34A853?style=for-the-badge&logo=google-sheets&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

Aplicación web ligera desarrollada con **Google Apps Script** que permite registrar gastos personales automáticamente en **Google Sheets** mediante el escaneo o lectura de códigos QR de comprobantes digitales del **Banco Pichincha** (Ecuador).

Mira el video:https://youtu.be/1pAKMQMn9Q0


## ✨ Características principales

*   📷 **Escaneo rápido desde el navegador:** Lee códigos QR directamente usando la cámara del teléfono o subiendo una captura de pantalla del comprobante.
*   ⚡ **Extracción automática de datos:** Procesa la información contenida en el QR del Banco Pichincha (monto, fecha, comercio/beneficiario y número de comprobante).
*   📊 **Base de datos en Google Sheets:** Guarda cada transacción de forma ordenada en tu propia hoja de cálculo sin necesidad de servidores externos ni bases de datos complejas.
*   🛡️ **Control de duplicados:** Valida el número de comprobante para evitar registrar dos veces el mismo pago.
*   📱 **Diseño responsivo:** Interfaz web optimizada para usarse desde el celular como una aplicación móvil (PWA-friendly).

---

## 🛠️ Tecnologías utilizadas

*   **Backend:** Google Apps Script (GAS)
*   **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
*   **Lector QR:** [html5-qrcode](https://github.com/mebjas/html5-qrcode) *(ajusta si usaste jsQR u otra librería)*
*   **Almacenamiento:** Google Sheets API / SpreadsheetApp

---

## 🚀 Instalación y configuración

Sigue estos pasos para desplegar tu propia instancia en menos de 5 minutos:

### 1. Preparar Google Sheets
1. Crea una nueva hoja de cálculo en [Google Sheets](https://sheets.google.com).
2. Renombra la primera pestaña como `Pagos`.
3. Agrega los siguientes encabezados en la primera fila:
   `Registrado` | `Fecha pago` | `Hora` | `Monto` | `Tipo` | `Banco` | `Ordenante` | `Destinatario` | `comprobante` | `concepto`
4. Crea una hoja llamada cuentas, aquí ingresa el nombre completo de tu(s) cuenta(s) que recibe las transferencias a partir de la celda a1 hacia abajo 
				
### 2. Configurar Google Apps Script
1. En tu hoja de cálculo, ve al menú superior: **Extensiones > Apps Script**.
2. Copia el contenido de los archivos de este repositorio (`Code.gs`, `Index.html`, etc.) dentro del editor de Apps Script. para index.html debes crear un
   nuevo archivo 
4. Guarda el proyecto con `Ctrl + S`.

### 3. Desplegar como Aplicación Web
1. Haz clic en el botón azul **Implementar > Nueva implementación**.
2. Selecciona el tipo **Aplicación web**.
3. Configura los permisos:
   *   **Ejecutar como:** `Yo (tu correo)`
   *   **Quién tiene acceso:** selecciona cualquier usuario para usarlo desde cualquier dispositivo sin iniciar sesión en google o `Solo yo` *(para uso personal)*.
4. Haz clic en **Implementar**, autoriza los permisos solicitados y copia la **URL de la aplicación web**.

> 💡 **Tip:** Abre esa URL en el navegador de tu celular y selecciona *"Añadir a la pantalla de inicio"* para usarla como una app nativa.

---

## 🗺️ Mejoras futuras (Roadmap)

*   [ ] Clasificación automática de gastos por categoría según el nombre del comercio.
*   [ ] Nuevos gráficos estadísticas (número de clientes, clientes frecuentes, etc) en Google Sheets.
*   [ ] Soporte para leer comprobantes de otros bancos.
*   [ ] Notificaciones o resumen semanal por correo electrónico.

---

## 🤝 Contribuciones

Las contribuciones, reportes de errores y sugerencias son bienvenidos. Si deseas mejorar el proyecto:

1. Haz un **Fork** del repositorio.
2. Crea una rama para tu mejora (`git checkout -b feature/nueva-funcion`).
3. Haz commit de tus cambios (`git commit -m 'Agrega nueva función'`).
4. Haz push a la rama (`git push origin feature/nueva-funcion`).
5. Abre un **Pull Request**.

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo [LICENSE](LICENSE) para más detalles.

---

Desarrollado usando ayuda de Claude, en Ecuador 🇪🇨 por **deliveringcode(https://github.com/deliveringcode)**
