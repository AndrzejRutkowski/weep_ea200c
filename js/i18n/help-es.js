// Pestaña Ayuda en español (HTML). La versión polaca está en index.html.

export default `
    <div class="panel">
      <h2>Cómo funciona</h2>
      <p style="margin-top:0">Creas tus propios programas (tramos con tiempo, velocidad e inclinación) y la página se conecta a la cinta por Bluetooth y la va cambiando sola de un tramo a otro. Los programas se guardan automáticamente en este navegador.</p>
      <p><b>Navegador:</b> Chrome o Edge en el ordenador, <b>Bluefy</b> en el iPhone. Safari no admite Bluetooth en páginas web.</p>
    </div>

    <details open>
      <summary>1. Conexión con la cinta</summary>
      <ol>
        <li>Enciende la cinta y <b>cierra la app FitShow</b> en el móvil. La cinta solo acepta una conexión a la vez.</li>
        <li>Pulsa <kbd>Conectar con la cinta</kbd> y elige el dispositivo cuyo nombre empieza por <b>FS-</b>.</li>
        <li>Un punto verde en la cabecera indica que la conexión funciona.</li>
      </ol>
      <p><b>Modo caminar y modo correr:</b> con el pasamanos plegado la cinta va como máximo a 6 km/h. Para desbloquear 12 km/h, despliega el pasamanos. Si un programa tiene tramos más rápidos de lo que la cinta admite en ese momento, verás un aviso antes de empezar.</p>
    </details>

    <details>
      <summary>2. Entreno</summary>
      <ol>
        <li>En la pestaña <b>Entreno</b> elige un programa de la lista. Pasa el ratón por el gráfico (en el móvil: tócalo) para ver los datos de cada tramo.</li>
        <li>Súbete a la cinta y pulsa <kbd>▶ Iniciar programa</kbd>.</li>
        <li>La cinta cuenta 3 s y arranca, y poco después la página ajusta la velocidad y la inclinación del primer tramo. Los siguientes tramos cambian solos.</li>
      </ol>
      <table>
        <tr><td><kbd>❚❚ Pausa</kbd> / <kbd>▶ Reanudar</kbd></td><td>Detiene el tiempo del programa y para la cinta o, si así lo eliges en Ajustes, la reduce a la velocidad mínima. Al reanudar vuelven la inclinación y la velocidad del tramo actual.</td></tr>
        <tr><td><kbd>■ Parar</kbd></td><td>Para la cinta al instante y termina el programa.</td></tr>
        <tr><td><kbd>◀ Tramo anterior</kbd></td><td>En los primeros 5 s vuelve al tramo anterior; después reinicia el tramo actual.</td></tr>
        <tr><td><kbd>Tramo siguiente ▶</kbd></td><td>Se salta el resto del tramo actual.</td></tr>
        <tr><td><kbd>+1 min al tramo</kbd></td><td>Alarga el tramo actual solo en este entreno.</td></tr>
      </table>
      <p>La pausa y el arranque desde el <b>mando de la cinta</b> también funcionan: la página detiene o reanuda el tiempo.</p>
      <p><b>Control manual:</b> cambias la velocidad en <kbd>0,1</kbd> o en un paso grande de <kbd>0,5</kbd> (se puede cambiar en Ajustes) y la inclinación en un nivel. Sin programa, pulsa <kbd>Arrancar cinta</kbd> y usa los botones. Durante un programa, el cambio se mantiene hasta el final del tramo actual.</p>
    </details>

    <details>
      <summary>3. Crear programas</summary>
      <p>En la pestaña <b>Programas</b>: <kbd>+ Nuevo</kbd>, <kbd>Duplicar</kbd>, <kbd>Eliminar</kbd> (pulsa dos veces para confirmar).</p>
      <p><b>Orden de los programas:</b> agarra el asa <kbd>⠿</kbd> junto al nombre y arrastra el programa hacia arriba o hacia abajo. En el ordenador también puedes pulsar el asa y usar las flechas <kbd>↑</kbd> <kbd>↓</kbd>. En este mismo orden aparecen los programas en la pestaña Entreno.</p>
      <table>
        <tr><td>Nombre</td><td>Opcional, p. ej. «Calentamiento».</td></tr>
        <tr><td>Tiempo</td><td><b>m:ss</b> (p. ej. 1:30), <b>h:mm:ss</b> o solo el número de minutos (p. ej. 5).</td></tr>
        <tr><td>km/h</td><td>Velocidad en pasos de 0,1 km/h.</td></tr>
        <tr><td>Inclinación</td><td><b>Nivel 0–15</b>, como en la cinta. Al lado se ve el % aproximado.</td></tr>
      </table>
      <p>En cada tramo: <kbd>↑</kbd> <kbd>↓</kbd> cambian el orden, <kbd>⧉</kbd> duplica, <kbd>✕</kbd> elimina.</p>
      <p>El <b>generador de intervalos</b> añade, por ejemplo, 6 × (1:00 rápido + 2:00 lento) con un clic.</p>
      <p>La velocidad o la inclinación fuera del rango de la cinta se limitarán a ese rango durante el entreno. El editor mostrará entonces un aviso.</p>
    </details>

    <details>
      <summary>4. Guardar y trasladar programas</summary>
      <ul>
        <li><b>Automáticamente:</b> cada cambio se guarda en este navegador. Otro navegador, otro dispositivo o borrar los datos del sitio significa una lista vacía.</li>
        <li><b>Copia:</b> <kbd>Descargar archivo .json</kbd> o <kbd>Copiar JSON</kbd> en la pestaña Programas.</li>
        <li><b>Traslado:</b> en el otro dispositivo carga el archivo o pega el JSON y pulsa <kbd>Importar del campo</kbd>. La importación añade programas y no borra nada.</li>
      </ul>
    </details>

    <details>
      <summary>5. Historial de entrenos</summary>
      <ul>
        <li>Cada entreno con programa de al menos un minuto se guarda en la pestaña <b>Historial</b>: fecha, programa, tiempo, distancia, velocidad media y máxima, calorías y desnivel.</li>
        <li>Estado: <b>completado</b> (programa hasta el final), <b>detenido</b> (con el botón Parar) o <b>interrumpido</b> (p. ej. página cerrada; el entreno se recupera la próxima vez que abras la aplicación).</li>
        <li>Arriba ves el resumen de la semana, del mes y del total, además de un gráfico de distancia. Con <kbd>Días</kbd>, <kbd>Semanas</kbd> y <kbd>Meses</kbd> cambias la agrupación (últimos 14 días, 8 semanas o 12 meses). En el ordenador, al pasar el ratón por una barra se ven la distancia, el número de entrenos y el tiempo.</li>
        <li>Elimina una entrada con el botón <kbd>✕</kbd> (pulsa dos veces). Haz una copia con <kbd>Descargar copia del historial</kbd> y cárgala en otro dispositivo. La importación solo añade los entrenos que faltan.</li>
        <li>El desnivel se calcula a partir del nivel de inclinación, así que es aproximado, igual que la conversión a %.</li>
      </ul>
    </details>

    <details>
      <summary>6. Ajustes</summary>
      <ul>
        <li><b>Retardo tras arrancar la cinta</b> (4 s): cuánto espera la página tras la orden de arranque antes de ajustar la velocidad.</li>
        <li><b>Al terminar el programa:</b> parar la cinta o seguir caminando despacio.</li>
        <li><b>Pausa:</b> parar la cinta o reducir a la velocidad mínima (la inclinación se mantiene y se reanuda al instante).</li>
        <li><b>Ángulo en el nivel máximo</b> (6°): solo sirve para convertir los niveles a %. Puedes medirlo con el móvil: nivel 15, móvil sobre la cinta, app Medidas → Nivel.</li>
        <li><b>Paso grande de velocidad manual</b> (el paso pequeño es siempre 0,1 km/h), <b>pitido 3-2-1</b> y <b>aviso por voz</b> al cambiar de tramo.</li>
        <li><b>Idioma:</b> automático (idioma del navegador) o elegido de la lista. El cambio recarga la aplicación.</li>
        <li><b>Actualizaciones:</b> cuando haya una nueva versión, aparecerá abajo una barra con el botón <kbd>Actualizar</kbd>. Durante un entreno la barra espera a que termine. El número de versión y el botón <kbd>Buscar actualizaciones</kbd> están en Ajustes → Aplicación.</li>
      </ul>
    </details>

    <details>
      <summary>7. Si algo no funciona</summary>
      <table>
        <tr><td>No se ve la cinta</td><td>Cierra FitShow. Si la cinta ya estuvo conectada y tras una pausa larga desapareció de la lista, recarga la aplicación (<kbd>Cmd+R</kbd> / <kbd>Ctrl+R</kbd> o el botón <kbd>Recargar aplicación</kbd> que aparece entonces). En el Mac comprueba que el navegador tiene acceso a Bluetooth (Ajustes del Sistema → Privacidad y seguridad → Bluetooth). Si no ayuda, apaga y enciende el Bluetooth en el Centro de control.</td></tr>
        <tr><td>Botón Conectar inactivo</td><td>Este navegador no admite Bluetooth. Usa Chrome, Edge o Bluefy.</td></tr>
        <tr><td>Máx. 6 km/h</td><td>La cinta está en modo caminar. Despliega el pasamanos.</td></tr>
        <tr><td>Desconexión</td><td>El programa se pone en pausa. Pulsa <kbd>Volver a conectar</kbd> y luego <kbd>▶ Reanudar</kbd>. Si la cinta no responde en 10 s, el botón cambia a <kbd>Conectar con la cinta</kbd>. Entonces elígela de nuevo en la lista.</td></tr>
        <tr><td>La velocidad no cambia tras el arranque</td><td>Aumenta el retardo tras arrancar la cinta a 5–6 s.</td></tr>
        <tr><td>Otro problema</td><td>Ajustes → Registro Bluetooth → <kbd>Copiar registro</kbd>. Ahí se ve cada orden y cada respuesta de la cinta.</td></tr>
      </table>
    </details>

    <div class="warnbox" style="margin-top:12px">
      <b>Seguridad:</b> engancha siempre la <b>llave de seguridad</b> de la cinta. Funciona con independencia del Bluetooth y del navegador. Revisa el programa antes del entreno, sobre todo los tramos rápidos, y no dejes nunca la cinta en marcha sin vigilancia.
    </div>
    <p class="hint">Manual completo: <a href="https://github.com/AndrzejRutkowski/weep_ea200c/blob/main/README.es.md" style="color:var(--accent2)">README en el repositorio</a>.</p>
`;
