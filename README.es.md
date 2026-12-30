# Cinta Weep EA200C

[Polski](README.md) · [English](README.en.md) · [Deutsch](README.de.md) · **Español**

Una aplicación de navegador para crear tus propios programas de entrenamiento y controlar la cinta de correr **WEEP Easy EA200C** por Bluetooth. Puedes guardar tantos programas como quieras (tramos con tiempo, velocidad e inclinación) y ejecutarlos sin la app FitShow. No necesita cuenta, servidor ni suscripción.

**Aplicación:** https://andrzejrutkowski.github.io/weep_ea200c/

También hay una guía breve en la propia aplicación, en la pestaña **Ayuda**. La aplicación está disponible en polaco, inglés, alemán y español.

La cinta tiene un módulo Bluetooth FitShow FS-BT-D2 compatible con el estándar **FTMS** (Fitness Machine Service). Por eso la aplicación debería funcionar también con otras cintas compatibles con FTMS.

---

## Índice

1. [Requisitos](#requisitos)
2. [Instalar como aplicación](#instalar-como-aplicación)
3. [Primera conexión con la cinta](#primera-conexión-con-la-cinta)
4. [Entreno](#entreno)
5. [Crear programas](#crear-programas)
6. [Dónde se guardan los programas](#dónde-se-guardan-los-programas)
7. [Historial de entrenos](#historial-de-entrenos)
8. [Ajustes](#ajustes)
9. [Solución de problemas](#solución-de-problemas)
10. [Seguridad](#seguridad)
11. [Información técnica](#información-técnica)
12. [Para desarrolladores](#para-desarrolladores)

---

## Requisitos

| Dispositivo | Navegador |
|---|---|
| Mac, Windows, Linux | **Chrome** o **Edge** |
| iPhone / iPad | **Bluefy** (gratis, en la App Store) |
| Android | Chrome |

Safari (en Mac y iPhone) **no es compatible con Web Bluetooth**, así que no puede conectarse con la cinta. El editor de programas funciona en cualquier navegador.

## Instalar como aplicación

Puedes instalar la aplicación para que tenga su propia ventana e icono, como un programa normal.

- **Chrome:** abre la dirección de la aplicación y pulsa el icono de instalación a la derecha de la barra de direcciones.
- **Edge:** menú **⋯ → Aplicaciones → Instalar este sitio como una aplicación**.
- **iPhone (Bluefy):** abre la dirección de la aplicación en Bluefy. Puedes añadir un marcador o un acceso directo en la pantalla de inicio.

Una vez instalada, la aplicación se abre también sin internet.

### Actualizaciones

La aplicación busca nuevas versiones cada vez que se abre, al volver a su ventana y cada 30 minutos. Cuando hay una nueva versión, la descarga en segundo plano y muestra abajo una barra **«Hay una nueva versión de la aplicación»**:
- **Actualizar** recarga la aplicación con la nueva versión. Los programas, el historial y los ajustes se conservan.
- **Más tarde** oculta la barra hasta la próxima vez que abras la aplicación.

Durante un entreno la barra no aparece, para que la recarga no corte la conexión con la cinta. Aparecerá al terminar el programa.

El número de la versión instalada y el botón **Buscar actualizaciones** están en **Ajustes → Aplicación**.

> Para desarrolladores: ejecuta `npm run version` antes de hacer commit. El script sube la versión en `sw.js` cuando han cambiado archivos de la aplicación (la CI vigila que no se te olvide).

## Primera conexión con la cinta

1. Enciende la cinta.
2. **Cierra la app FitShow** en el móvil. La cinta solo acepta una conexión Bluetooth a la vez.
3. Pulsa **Conectar con la cinta** y elige de la lista el dispositivo cuyo nombre empieza por `FS-` (p. ej. `FS-C7F4F0`).
4. Al conectarse aparece en la cabecera un punto verde con el nombre de la cinta.

En **Ajustes → Cinta** se ven los datos leídos de la cinta: modelo del módulo, rango de velocidad, rango de inclinación y controles disponibles.

> **Modo caminar y modo correr.** La EA200C tiene dos modos: caminar (hasta 6 km/h) y correr (hasta 12 km/h). Si la cinta indica un máximo de 6 km/h, despliega el pasamanos (modo correr). La aplicación comprueba el rango de velocidad antes de cada inicio de programa y avisa cuando el programa tiene tramos más rápidos de lo que la cinta admite en ese momento.

## Entreno

### Iniciar un programa

1. En la pestaña **Entreno** elige un programa de la lista. El gráfico muestra la velocidad (barras verdes, escala en km/h a la izquierda), la inclinación (línea azul, del nivel 0 abajo al máximo arriba) y el tiempo en el eje horizontal. Al pasar el ratón por un tramo (en el móvil: al tocarlo) aparece una ayuda con su número, nombre, duración y posición en el programa, velocidad, nivel de inclinación con %, distancia y, durante el entreno, si el tramo está hecho, en curso o por llegar.
2. Súbete a la cinta y pulsa **▶ Iniciar programa**.
3. La cinta cuenta 3 segundos y arranca. Tras un breve retardo (4 s por defecto) la aplicación ajusta la velocidad y la inclinación del primer tramo.
4. Cada tramo siguiente cambia la cinta automáticamente.

En pantalla ves:
- velocidad, inclinación (nivel y % aproximado), tiempo, distancia, calorías y pulso (si la cinta los envía),
- el tramo actual con cuenta atrás y barra de progreso,
- el tramo siguiente y el tiempo hasta el final del programa.

### Botones durante un programa

| Botón | Qué hace |
|---|---|
| **❚❚ Pausa** / **▶ Reanudar** | Detiene el tiempo del programa. Por defecto para la cinta: la cinta pone entonces la inclinación a cero, así que al reanudar la cinta arranca y la aplicación vuelve a ajustar la inclinación y la velocidad del tramo. En **Ajustes → Pausa** puedes elegir en su lugar reducir a la velocidad mínima (1 km/h): la inclinación se mantiene y la reanudación es inmediata. Las calorías se suman durante todo el entreno. |
| **■ Parar** | Para la cinta al instante y termina el programa. |
| **◀ Tramo anterior** | En los primeros 5 s de un tramo vuelve al anterior; después reinicia el actual. |
| **Tramo siguiente ▶** | Se salta el resto del tramo actual. |
| **+1 min al tramo** | Alarga el tramo actual un minuto (solo en este entreno; el programa guardado no cambia). |

La pausa y el arranque desde el **mando de la cinta** también funcionan: la aplicación los detecta y detiene o reanuda el tiempo del programa.

Al terminar aparece un resumen: tiempo, distancia y calorías.

### Control manual

- **Velocidad:** los botones interiores **−0,1 / +0,1** la cambian en 0,1 km/h y los exteriores **−0,5 / +0,5** en un paso grande (0,5 km/h por defecto, se puede cambiar en Ajustes).
- **Inclinación:** los botones **− / +** la cambian en un nivel.
- **Sin programa:** pulsa **Arrancar cinta**. La cinta arranca a la velocidad mínima y luego la controlas con los botones. **Pausar cinta** y **Parar** la detienen.

Durante un programa, un cambio manual se mantiene hasta el final del tramo actual. El tramo siguiente ajusta sus propios valores.

## Crear programas

Los programas se editan en la pestaña **Programas**.

- **+ Nuevo** crea un programa con tres tramos para editar.
- **Duplicar** copia el programa seleccionado.
- **Eliminar** borra el programa. Pulsa dos veces; la segunda confirma («¿Seguro?»).
- **Orden:** agarra el asa **⠿** junto al nombre del programa y arrástralo hacia arriba o hacia abajo (con el ratón o con el dedo). Con el teclado: selecciona el asa (Tab) y usa las flechas ↑ ↓. En el mismo orden aparecen los programas en la pestaña Entreno.

### Tramos

Cada tramo tiene:

| Campo | Descripción |
|---|---|
| **Nombre** | Opcional, p. ej. «Calentamiento». Aparece en la pantalla de entreno y en el aviso por voz. |
| **Tiempo** | Formato `m:ss` (p. ej. `1:30`), `h:mm:ss` o solo el número de minutos (p. ej. `5`). |
| **km/h** | Velocidad con precisión de 0,1 km/h. |
| **Inclinación** | **Nivel 0–15**, como en la cinta. |

Botones de cada tramo: **↑ ↓** cambian el orden, **⧉** duplica, **✕** elimina. **+ Añadir tramo** añade un tramo al final con la velocidad y la inclinación del anterior.

Encima de la lista se ven el gráfico del programa, el tiempo total y la distancia estimada. Si una velocidad o inclinación queda fuera del rango de la cinta, aparece un aviso y el valor se limitará a ese rango durante el entreno.

### Generador de intervalos

Una forma rápida de crear un entreno por intervalos. Indica el número de repeticiones, el tiempo y la velocidad de la parte rápida, el tiempo y la velocidad de la parte lenta y el nivel de inclinación, y pulsa **Añadir al final**. Ejemplo: 6 × (1:00 a 9 km/h + 2:00 a 5 km/h).

### Programas de ejemplo

La primera vez la aplicación trae tres programas (con nombres en el idioma de la aplicación):
- **Intervalos 25 min**: calentamiento, 6 intervalos y vuelta a la calma,
- **Caminata cuesta arriba 26 min**: caminata con inclinación variable,
- **Prueba de inclinación (6 min)**: caminar a 3 km/h en niveles de inclinación sucesivos, útil para comprobar cómo responde la cinta.

Puedes cambiarlos o eliminarlos a tu gusto.

## Dónde se guardan los programas

### Automáticamente en el navegador

Cada cambio se guarda solo en la memoria del navegador. No hace falta pulsar nada.

Esta memoria es distinta para cada navegador, dispositivo y dirección de la página. Los programas desaparecen si borras los datos de los sitios o usas una ventana de incógnito. Por eso conviene hacer una copia de vez en cuando.

### Exportar e importar

En **Programas → Exportar / importar**:
- **Descargar archivo .json** guarda todos los programas en un archivo,
- **Copiar JSON** los copia al portapapeles,
- **Elegir archivo** carga programas desde un archivo .json,
- **Importar del campo (añadir)** carga los programas pegados en el campo de texto.

La importación **añade** programas a los existentes y no borra nada. Así puedes pasar programas, por ejemplo, del Mac al iPhone.

## Historial de entrenos

Cada entreno iniciado desde un programa que haya durado al menos un minuto se guarda en la pestaña **Historial**. Una entrada contiene:
- fecha y hora, nombre del programa,
- tiempo activo (sin pausas), distancia, velocidad media y máxima,
- calorías (si la cinta las envía) y desnivel aproximado, calculado a partir del nivel de inclinación,
- estado:
  - **completado**: programa hasta el final,
  - **detenido**: con el botón Parar; entonces también se ve el número de tramos hechos,
  - **interrumpido**: p. ej. página cerrada o móvil sin batería. El progreso se guarda cada 10 segundos y el entreno pasa al historial la próxima vez que abras la aplicación.

Arriba en la pestaña hay un resumen de la semana actual, del mes y del total, además de un gráfico de distancia. Los botones **Días**, **Semanas** y **Meses** cambian la agrupación:
- **Días**: últimos 14 días,
- **Semanas**: últimas 8 semanas (desde el lunes),
- **Meses**: últimos 12 meses.

La elección se recuerda. En el ordenador, al pasar el ratón por una barra se ven la distancia, el número de entrenos y el tiempo total de ese periodo.

Elimina una entrada con el botón **✕** (pulsa dos veces). El historial está en la memoria del navegador, así que conviene pulsar de vez en cuando **Descargar copia del historial (.json)**. Cargar la copia en otro dispositivo solo añade los entrenos que faltan.

## Ajustes

| Ajuste | Por defecto | Descripción |
|---|---|---|
| Retardo tras arrancar la cinta | 4 s | Tiempo entre la orden de arranque y el ajuste de la velocidad del tramo. Tras arrancar, la cinta cuenta 3 s. |
| Al terminar el programa | parar la cinta | O «seguir caminando despacio»: velocidad mínima e inclinación 0. |
| Pausa | parar la cinta | O «reducir a la velocidad mínima»: la cinta va a 1 km/h, la inclinación se mantiene y se reanuda sin cuenta atrás. |
| Ángulo en el nivel de inclinación máximo | 6° | Solo sirve para convertir los niveles a %. Puedes medirlo: pon el nivel 15 y coloca el móvil sobre la cinta (iPhone: **app Medidas → Nivel**). |
| Paso grande de velocidad manual | 0,5 km/h | Cuánto cambian la velocidad los botones exteriores (el paso pequeño es siempre 0,1 km/h). |
| Pitido 3-2-1 | activado | Pitidos cortos antes de un cambio de tramo. |
| Aviso por voz | desactivado | Lee el nombre y los parámetros del nuevo tramo en el idioma de la aplicación. |
| Idioma | automático | El idioma del navegador (polaco, inglés, alemán o español; cualquier otro → inglés) o uno elegido de la lista. El cambio recarga la aplicación, por eso está bloqueado durante un entreno. |

En **Ajustes** también está el **Registro Bluetooth**. Ahí aparece cada orden enviada a la cinta con su respuesta (OK, no admitida, parámetro no válido, etc.). Es útil para buscar problemas. El registro se conserva al recargar y volver a abrir la aplicación (últimas 500 líneas, cada inicio marcado con la fecha). **Borrar registro** lo elimina. El registro está siempre en polaco, ya que es una herramienta de diagnóstico.

## Solución de problemas

**La lista de dispositivos está vacía o no se ve la cinta.**
Comprueba que la cinta está encendida y que la app FitShow (o esta aplicación en otro dispositivo) no está conectada a ella. Si la cinta ya estuvo conectada y tras una pausa larga (p. ej. el portátil entró en reposo) desapareció de la lista, recarga la aplicación (Cmd+R / Ctrl+R o el botón **Recargar aplicación** que aparece entonces). Los programas, el historial y el registro se conservan. En el Mac comprueba que el navegador tiene acceso a Bluetooth: **Ajustes del Sistema → Privacidad y seguridad → Bluetooth**. Si no ayuda, el Bluetooth de macOS se ha bloqueado: apágalo y enciéndelo en el Centro de control o ejecuta en el Terminal `sudo pkill bluetoothd` (el servicio se reinicia solo).

**El botón «Conectar con la cinta» está inactivo.**
El navegador no es compatible con Web Bluetooth. Usa Chrome o Edge, y Bluefy en el iPhone.

**La cinta no pasa de 6 km/h.**
Está en modo caminar. Despliega el pasamanos y vuelve a iniciar el programa.

**La cinta se ha desconectado.**
El programa se pone en pausa. Pulsa **Volver a conectar** y luego **▶ Reanudar**. Si la cinta no responde en 10 segundos (p. ej. estaba apagada), la aplicación abandona el intento y cambia el botón a **Conectar con la cinta**. Entonces elige la cinta de la lista otra vez.

**La velocidad no cambia tras el arranque.**
Aumenta en Ajustes el retardo tras arrancar la cinta (p. ej. a 5–6 s).

**Otra cosa no funciona.**
Abre **Ajustes → Registro Bluetooth**, pulsa **Copiar registro** y adjúntalo a tu informe del problema.

## Seguridad

- El botón **■ Parar** está siempre visible, pero **engancha siempre la llave de seguridad de la cinta**. Es la única parada de emergencia fiable, independiente del Bluetooth y del navegador.
- La aplicación cambia la velocidad y la inclinación automáticamente. Revisa el programa antes del entreno, sobre todo los tramos rápidos.
- No dejes nunca la cinta en marcha sin vigilancia.

## Información técnica

- JavaScript puro (módulos ES), HTML y CSS, sin framework y sin paso de compilación. La página funciona desde cualquier servidor estático (aquí: GitHub Pages).
- Comunicación: **Web Bluetooth** y el estándar **FTMS** (servicio `0x1826`):
  - `0x2ACD` Treadmill Data: velocidad, distancia, inclinación, calorías, pulso,
  - `0x2AD9` Fitness Machine Control Point: arranque, parada, velocidad, inclinación (la cinta acepta la orden «pausa» `08 02`, pero la cinta sigue moviéndose, por eso la pausa en la aplicación envía parada `08 01`),
  - `0x2ADA` Fitness Machine Status: reacción al mando,
  - `0x2AD4` / `0x2AD5`: rango de velocidad e inclinación,
  - `0x2ACC` Fitness Machine Feature: funciones disponibles.
- La cinta envía la inclinación en el campo FTMS pensado para porcentajes, pero en la práctica son **niveles 0–15**. La aplicación calcula el % aproximado a partir del ángulo indicado en Ajustes.
- `manifest.webmanifest` y `sw.js` permiten instalar la página como aplicación y usarla sin conexión.
- Traducciones: `js/i18n/` (diccionarios `pl.js`, `en.js`, `de.js`, `es.js` y Ayuda `help-*.js`). Los textos polacos de la interfaz están en `index.html`, con atributos `data-i18n` en los elementos. Un test unitario comprueba que cada idioma tiene todas las claves.
- Los módulos ES no funcionan desde un archivo abierto con doble clic (`file://`), por eso la aplicación se sirve desde un servidor; en local, con `npm start`.

## Para desarrolladores

Arquitectura, flujo de datos y normas (en polaco): **[docs/ARCHITEKTURA.md](docs/ARCHITEKTURA.md)**.

### Ejecutar en local

Se necesita Node.js 22+ y Chrome (para los tests e2e).

```bash
npm install          # herramientas de desarrollo: ESLint, Prettier, TypeScript, Playwright
npm start            # servidor en http://localhost:8080/ (Web Bluetooth funciona en localhost)
```

### Comandos

| Comando | Qué hace |
|---|---|
| `npm test` | tests unitarios y e2e |
| `npm run test:unit` | tests unitarios (`node:test`, sin navegador, < 1 s) |
| `npm run test:e2e` | tests de toda la aplicación en Chrome con una cinta FTMS simulada |
| `npm run lint` | ESLint |
| `npm run format` | formato del código (Prettier) |
| `npm run typecheck` | comprobación de tipos a partir de comentarios JSDoc (TypeScript, sin compilar) |
| `npm run version` | actualiza la lista de archivos y la versión en `sw.js` |
| `npm run check` | todo lo anterior a la vez: lo mismo que ejecuta la CI |

Los tests e2e buscan Chrome mediante Playwright (`channel: "chrome"`). Indica otro navegador con la variable `CHROME_PATH`.

### Normas

- Antes de hacer commit: `npm run format && npm run version && npm run check`.
- GitHub Actions ejecuta `npm run check` en cada push y pull request.
- Cada cambio en la rama `main` llega a GitHub Pages en aproximadamente un minuto, y las aplicaciones instaladas muestran la barra de actualización.
- Texto nuevo en la interfaz: en polaco en `index.html` (con el atributo `data-i18n="html.…"`) o en `js/i18n/pl.js`, y la traducción en `en.js`, `de.js` y `es.js`. Idioma nuevo: diccionario `js/i18n/xx.js`, Ayuda `help-xx.js`, una entrada en `LANGUAGES` en `js/i18n/i18n.js` y `README.xx.md`.
