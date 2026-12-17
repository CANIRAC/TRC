# CANIRAC Laguna — Catálogo de Proveedores (app web)

Sitio tipo **app** (instalable en teléfono y computadora) con:

- **Acceso controlado**: el catálogo solo se abre para personas **autorizadas**. Cada persona se registra con su
  **correo de Google**, crea y confirma una **contraseña** para esta plataforma y llena sus datos (nombre completo,
  fecha de nacimiento, restaurante y puesto). La solicitud llega al panel → **Autorizaciones de acceso**, donde
  eliges **Confirmar acceso** o **Denegar acceso**. Al confirmar, su correo y contraseña quedan habilitados de forma
  permanente (hasta que tú lo cambies). También pueden recuperar su contraseña por correo.
- **Diseño adaptable**: en teléfono se ve como app (barra inferior, menú lateral); en computadora, con menú superior,
  más columnas y pie de página. El zoom manual está desactivado.
- **Inicio**: logo, menú lateral (☰), campana de **notificaciones** (🔔), buscador, **Categorías**, **Proveedores destacados**, banner “¿Eres proveedor?” y sección “¿Por qué elegir CANIRAC Laguna?”.
- **Barra de carga**: al entrar al catálogo se muestra una barra con el mensaje “Cargando catálogo…” para que el usuario sepa que la página está trabajando.
- **Categorías**: explora los proveedores por tipo (Carnes, Bebidas, Limpieza, etc.).
- **Ficha de proveedor** (ventana emergente): datos + botón **WhatsApp** (mensaje predeterminado) + redes + **favorito** + **varias fotos y videos**.
- **Notificaciones**: los avisos que publicas en el admin aparecen en el catálogo al tocar la 🔔 (con punto rojo cuando hay avisos nuevos).
- **Favoritos**: el visitante guarda sus proveedores.
- **Contacto**: WhatsApp, Instagram, Facebook y sitio de la Cámara.
- **Barra inferior**: Inicio · Categorías · Favoritos · Contacto.
- **“¿Eres proveedor? Regístrate aquí”**: las solicitudes de proveedores llegan al **panel de administración**.
- **Panel de administración** (`admin.html`, también instalable como app): **autoriza o deniega accesos**, agrega/edita/elimina proveedores, asigna **categoría**, marca **destacados**, sube **muchas fotos y videos**, gestiona **categorías** (las existentes ya aparecen), publica **notificaciones**, y ve/exporta las solicitudes de proveedores.

Funciona con **Firebase** (nube), así los cambios se sincronizan en todos los dispositivos. Si no hay conexión, usa una copia local para no quedarse en blanco.

> Todo el diseño usa colores e íconos propios (no depende de fotos externas), por eso **siempre se ve completo**, incluso antes de que agregues fotos.

---

## Archivos (todos van juntos, en la raíz del repositorio)
```
index.html         La app (inicio, categorías, favoritos, contacto)
admin.html         Panel de administración
styles.css         Estilos
app.js             Lógica de la app
config.js          ⚙️ Firebase, usuario admin, WhatsApp, contacto
store.js           Firebase (Firestore + Storage) + respaldo local
seed.js            Los 62 proveedores con categorías
ui.js              Logo e íconos
manifest.json      Configuración de la app instalable del catálogo (PWA)
admin-manifest.json Configuración de la app instalable del panel (PWA)
sw.js              Service worker (funciona sin conexión)
pwa.js             Registro de la PWA, botón "Instalar app" y bloqueo de zoom
logo-tools.js      Editor de logos del slider: quitar fondo, varita, pincel, recorte
dinamica.html      🏆 Dinámica: Premios al Mérito Restaurantero (registro + votación)
dinamica.js        Lógica de la dinámica
dinamica.css       Estilos de la dinámica
dinamica-data.js   ⚙️ Datos del evento, especialidades, categorías y nominados
modelos/u2netp.onnx IA para quitar fondos (se carga solo al usarla)
videos/            Videos del mini curso y tráiler (MP4 + portada JPG)
firestore.rules    Reglas de seguridad de la base de datos
storage.rules      Reglas de seguridad de fotos/videos (Storage)
logo.png           Logo principal
logoapp.png        Ícono de la app
```

> **Importante:** todos los archivos van **sueltos en la raíz** del repositorio (sin carpetas `css/`, `js/` ni `assets/`), excepto las carpetas `videos/` y `modelos/`, que se suben tal cual. Así es como funciona en GitHub Pages.

---

## Configurar Firebase (una vez, ~10 min)
Proyecto ya conectado: **canirac-2f1a4** (consola: https://console.firebase.google.com/).

**A. Base de datos**
1. Firestore Database → **Crear base de datos** → modo producción → crear.
2. Pestaña **Reglas** → pega el contenido de `firestore.rules` → **Publicar**.

**B. Acceso admin y de usuarios del catálogo**
1. Authentication → **Comenzar** → activa **Correo electrónico/contraseña** (lo usan el admin
   **y** los usuarios del catálogo para entrar con la contraseña que crean).
2. En la misma pantalla de métodos, activa también **Google** (con esa cuenta se registran y se
   verifica que el correo sea real). Guarda.
3. **Users → Agregar usuario**: el correo del administrador `canirac@caniraclaguna.mx` con su contraseña.
   (Al entrar al panel escribes usuario **canirac** y esa contraseña. Si cambias el correo,
   actualízalo en `config.js` **y** en `firestore.rules` / `storage.rules`.)
4. *(Opcional)* Authentication → **Templates** → “Restablecimiento de contraseña”: cambia el idioma a
   **Español** para el correo de “¿Olvidaste tu contraseña?”.

> **Importante:** publica las reglas nuevas de `firestore.rules` (paso A.2). Son las que impiden que
> alguien sin autorización lea el catálogo: sin ellas, el bloqueo sería solo visual.
>
> Ningún usuario del catálogo puede modificar nada: las reglas solo permiten escribir al administrador.
> Ya **no existe** la entrada como invitado.

**Cómo funciona el acceso (con 15 días de prueba)**
1. La persona abre el catálogo → **Solicítalo aquí** → **Registrarme con Google**.
2. Llena nombre completo, fecha de nacimiento, restaurante, puesto, y **crea y confirma su contraseña**.
3. **Entra de inmediato** con **15 días de prueba** (ve una barra “te quedan N días”). Los días los cuenta
   el servidor: nadie puede alargarlos.
4. En el panel → **Autorizaciones de acceso** aparece como **Pendiente · En prueba (quedan N días)**,
   con un globo rojo en la pestaña, y te llega una **notificación** (ver “Avisos de solicitudes” abajo).
5. **Confirmar acceso** → su acceso queda **permanente** con **correo + contraseña** (o Google).
   **Denegar acceso** → se le cierra el catálogo al instante, aunque siga en prueba.
6. Si pasan los 15 días sin que decidas, la persona ve “Terminó tu periodo de prueba” hasta que la confirmes.
7. Puedes cambiar la decisión cuando quieras. **Eliminar** un registro le permite volver a solicitarlo
   (y empezar otra prueba).

> Para cambiar los 15 días: `PRUEBA_DIAS` en `config.js` **y** el número 15 en `firestore.rules`
> (función `enPrueba`, aparece dos veces).

**Avisos de solicitudes al administrador**
- **Sin instalar nada:** con el panel abierto (aunque esté en otra pestaña) verás un aviso por cada solicitud nueva.
- **Aunque el panel esté cerrado (recomendado):** se publica una pequeña función de Firebase una sola vez,
  desde una computadora con Node.js y `firebase-tools` (ver `GUIA-PUSH.md`, Parte 2):
  ```
  firebase use canirac-2f1a4
  npm install --prefix functions-accesos
  firebase deploy --only functions:accesos
  ```
  Esto **no** toca tu otra función de avisos. Después, en el panel → **Autorizaciones de acceso** →
  **Activar** (en cada teléfono o computadora donde quieras recibirlos). En iPhone, primero instala el panel
  como app y ábrelo desde el ícono.

**Instalar como app (mini tutorial)**
- Botón **📲 Cómo instalar la app** en la pantalla de inicio de sesión y en el menú (☰) del catálogo, y
  **📲 Instalar app** en la barra del panel. Muestra los pasos para iPhone, Android y computadora, y en
  Android/computadora incluye el botón **Instalar ahora**.

**C. Almacenamiento de fotos y videos (Storage)** — *necesario para subir muchas fotos/videos*
1. En la consola de Firebase entra a **Build → Storage** → **Comenzar / Get started**.
2. Firebase te pedirá activar el **plan Blaze** (pago por uso). Como vas a pagar el espacio,
   elige **Blaze** y confirma. (Puedes poner un **presupuesto/alerta** para no gastar de más.)
3. Elige la ubicación del bucket (deja la que sugiere) y termina.
4. Pestaña **Reglas / Rules** de Storage → pega el contenido de `storage.rules` → **Publicar**.
   - Estas reglas permiten que **cualquiera VEA** las fotos/videos (para el catálogo) y que
     **solo el administrador** (con sesión) pueda **subir o borrar**.

> Si NO activas Storage, la app sigue funcionando: las fotos se guardan comprimidas dentro de la
> base de datos y los videos solo por enlace (YouTube/Vimeo/enlace directo). Con Storage activado
> puedes subir **muchas** fotos y videos pesados directamente desde el panel.

**D. Dominios autorizados**
Authentication → Settings → **Authorized domains → Add domain**: agrega
`canirac.github.io` **y** `proveedores-caniraclaguna.com` (tu dominio).

---

## Publicar
1. Sube **todos los archivos** (sueltos, en la raíz) a tu repositorio (reemplaza los anteriores).
2. GitHub → Settings → Pages (rama `main`).
3. Abre tu sitio. En `admin.html` inicia sesión (**canirac**) y, si la nube está vacía, haz clic en
   **“Completar lista inicial (62)”**. Solo agrega los que falten: **nunca** borra ni cambia los que ya editaste.
4. Para ver el catálogo como administrador, entra en `index.html` con el correo
   `canirac@caniraclaguna.mx` (o el usuario `canirac`) y tu contraseña.

---

## 🏆 Dinámica: Premios al Mérito Restaurantero (`dinamica.html`)
Página aparte del catálogo de proveedores, con la misma imagen (colores, letras y logo). Junta los dos
formularios de Google en uno solo:
1. **Especialidad del restaurante** — elige su especialidad, colaborador con más de 15 años y si asistirá
   a la ceremonia (con cuántas personas; calcula la cuota de recuperación).
2. **Votación** — 21 categorías. En cada una se elige un favorito **pequeño** y uno **grande** (dos ganadores por
   categoría), con buscador y revisión antes de enviar.

**Nominados (panel → 🏆 Dinámica → Nominados)**
- Elige la categoría, marca cada restaurante como **Pequeño** o **Grande**, agrega o quita, y toca **Guardar nominados**.
- **Traer registrados** agrega los restaurantes que eligieron esa categoría como especialidad.
- La votación **se abre sola cuando todos los nominados tienen tamaño** (y el interruptor Votación está en Abierto).
  Mientras tanto, la gente ve la introducción con el aviso "abrirán pronto".
- Las listas iniciales son las de la edición anterior, repartidas en las categorías nuevas: hay que revisarlas.

**Cómo funciona el acceso**
- Cada persona entra con **su cuenta de Google** y escribe su nombre, restaurante, puesto y WhatsApp.
- Queda **pendiente** hasta que en el panel (pestaña **🏆 Dinámica**) le das **Confirmar acceso**
  (o **Denegar acceso**). Su pantalla se actualiza sola.
- Cada parte se responde **una sola vez**. Si se equivocó, toca **"Me equivoqué, quiero volver a responder"**,
  que abre WhatsApp con el mensaje listo (su nombre, restaurante y cuenta de Google).
- En el panel usas **Restablecer respuesta** (Especialidad, Votación o Todo) y la persona puede volver a contestar.
- En el panel también: abrir/cerrar el registro y la votación, **resultados por categoría**, especialidades y
  asistentes, aviso si **la misma marca votó dos veces** (en resultados cuenta solo el voto más reciente) y
  **Exportar CSV**.

**Modo demostración (para enseñarlo al cliente):** abre `dinamica.html?demo=1` y `admin.html?demo=1` en el
mismo navegador (dos pestañas). Se entra con cualquier correo de prueba, sin Google ni contraseña, y los datos
se guardan solo en ese navegador. Lo que confirmes o restablezcas en el panel se ve al instante en la otra pestaña.

**Para usarlo de verdad:** publica las reglas nuevas de `firestore.rules` (colecciones `dinamica` y
`dinamicaConfig`). Ellas garantizan en el servidor que nadie responda dos veces ni se apruebe solo.
El evento, la fecha, la cuota y las categorías se cambian en `dinamica-data.js`; los nominados, en el panel.

## Videos: presentación y mini curso
En la carpeta `videos/` hay 11 videos (MP4) con su portada (JPG):
- **Presentación (tráiler):** `intro-trailer.mp4` — horizontal, para mostrar el sistema a socios, en juntas o redes.
- **Usuarios (5, formato celular):** instalar la app · crear cuenta e iniciar sesión · conocer la app ·
  buscar y favoritos · activar avisos. Están en el catálogo: menú ☰ → **Tutoriales en video**.
- **Administrador (5, formato computadora):** el panel · autorizaciones · proveedores · categorías y slider ·
  avisos y apariencia. Están en el panel: pestaña **🎓 Mini curso**.

Los 5 videos de usuarios tienen **voz en español (México)**, **música de fondo original** (sin derechos de
autor; baja sola cuando habla la voz) y subtítulos en pantalla. Los textos con tiempos están en
`videos-guiones/` (`.srt`). Esa carpeta es solo para ti (no se sube al sitio).

## Slider de logos (editor para quitar el fondo, estilo remove.bg)
En el panel → **Slider** → **＋ Subir logo…** (o ✎ en un logo ya guardado) se abre un editor que:
- **Quita el fondo solo al abrir** (como remove.bg). Tres modos:
  - **✨ Automático** (ideal para logos): borra el fondo liso, con degradado o con sombra, **incluido el
    fondo dentro de las letras** (el centro de la «O», «A», «D»…). Bordes suaves y sin halo.
  - **🧠 Con IA**: para fotos o fondos difíciles. La IA (U²-Net-p, licencia Apache 2.0, archivo
    `modelos/u2netp.onnx`, 4.6 MB) corre en el navegador: la imagen **no se envía a ningún servidor**.
  - **Sin quitar**: deja el fondo original.
- **Retoques**: 🪄 **Varita** (toca un color para borrarlo, o en toda la imagen), 🧽 **Borrar** y
  🖌️ **Restaurar** con pincel (dedo o mouse), **Deshacer** y **Empezar de nuevo**.
- Vista previa sobre **cuadros / blanco / oscuro** y botón **Ver original** para comparar.
- **Recorta los márgenes vacíos**, **Tamaño dentro del recuadro** (50–100 %, recomendado 90 %) y vista
  previa exacta en celular y computadora.
- Avisa si el logo es chico, vertical o si una parte blanca no se verá sobre el recuadro blanco.
Medida recomendada para pedir a los proveedores: **800 × 400 px** (mínimo 600 × 300), horizontal,
**PNG con fondo transparente**. En la lista puedes editar (✎), cambiar el orden (◀ ▶) o quitar cada logo.
> Los logos agregados por **URL de otra página** solo se pueden editar si esa página lo permite; si no,
> descárgalo y súbelo con «＋ Subir logo…».

## Diseño, logo y fotos
El color principal por defecto es el naranja CANIRAC **#EE7623** (se cambia en *Apariencia → Color principal*).
- **Logo del inicio** (el de arriba del carrusel): *Apariencia → Logo del inicio*. Ajusta el **tamaño**
  (40–220 px, con vista previa) y el **estilo**: blanco sin fondo (recomendado) o colores originales sin fondo.
  Al bajar en el celular, el encabezado se compacta solo para dejar espacio.
- Si subes un logo propio, se guarda en **PNG** para conservar la transparencia (sin fondo).
- **Foto de cada categoría**: *Categorías* → editar → “Foto de la categoría”.
- **Foto de portada y ubicación de cada proveedor**: *Proveedores* → editar.

Si la app instalada se ve rara o desactualizada: menú ☰ → **Actualizar** (o jala la pantalla hacia abajo).
En el panel: botón **↻ Actualizar** arriba.

## Cómo usar las funciones nuevas del panel

**Categorías** (pestaña *Categorías* del admin)
- Las categorías **ya existentes** aparecen automáticamente con cuántos proveedores tiene cada una.
- Puedes editar su **nombre**, **color**, ponerle un **emoji** o una **imagen**, y asignar proveedores.

**Notificaciones** (pestaña *Notificaciones* del admin)
- Escribe un **título**, un **mensaje**, opcionalmente un **enlace** y una **imagen**, y **publica**.
- El aviso aparece en el catálogo al tocar la 🔔 (los visitantes ven un punto rojo cuando hay algo nuevo).

**Fotos y videos por proveedor** (al editar un proveedor)
- **Fotos**: puedes subir **varias** (botón de agregar fotos, admite selección múltiple).
- **Videos**: agrega **varios** por enlace (YouTube/Vimeo/enlace directo `.mp4`) o subiéndolos a Storage.
- Todo se muestra en la ficha del proveedor dentro del catálogo.

---

## Cambiar textos, colores o logo
- **Color principal**: en `styles.css`, variable `--primary` (actual `#1877E6`).
  Para usar el **teal de tu marca**, cámbialo a `#00758D`.
- **WhatsApp / Instagram / Facebook / contraseña**: `config.js`.
- **Logo**: reemplaza `logo.png` (y `logoapp.png` para el ícono de la app) por tus archivos.
- **Categorías**: las editas desde el panel (pestaña *Categorías*). La lista base está en `seed.js`.
