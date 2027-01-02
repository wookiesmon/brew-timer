// Ebb — textos de sincronización de salud con Atajos de Apple (español). Ver research/06-health-sync.md.
// Los valores van entre comillas ("42") a propósito: si falta una muestra, el campo queda "" y el JSON sigue siendo válido.
Object.assign((window.EBB_I18N = window.EBB_I18N || {}).es = window.EBB_I18N.es || {}, {
  sync_guide_html: "<ol class=\"tight small\">" +
    "<li>Abre la app <b>Atajos</b>, toca <b>+</b> y ponle al atajo el nombre <code>Ebb Sync</code>. Busca cada acción de abajo con la barra de búsqueda de la parte inferior.</li>" +
    "<li>Agrega <b>Fecha</b> (déjala en Fecha actual) y luego <b>Ajustar fecha</b> con <b>Obtener inicio del día (Get Start of Day)</b>. Toca su resultado y cámbiale el nombre a <code>Today</code>.</li>" +
    "<li>Agrega <b>Ajustar fecha</b>: <b>Restar</b> <code>1</code> <b>días</b> a <code>Today</code>. Cámbiale el nombre al resultado a <code>Yesterday</code>.</li>" +
    "<li>Agrega <b>Formatear fecha</b> sobre <code>Yesterday</code>: Formato de fecha <b>Personalizado</b>, cadena de formato <code>yyyy-MM-dd</code>, Formato de hora <b>Ninguno</b>.</li>" +
    "<li>Pasos: agrega <b>Buscar muestras de salud</b> donde <b>Tipo</b> es <b>Pasos</b>, <b>Fecha de inicio</b> es posterior a <code>Yesterday</code> y <b>Fecha de inicio</b> es anterior a <code>Today</code>.</li>" +
    "<li>Agrega <b>Calcular estadísticas</b> → <b>Suma</b> y luego <b>Redondear número</b> a <b>Unidades (Ones Place)</b>. Cámbiale el nombre a <code>Steps</code>.</li>" +
    "<li>Sueño: agrega <b>Buscar muestras de salud</b> donde <b>Tipo</b> es <b>Análisis del sueño</b>, <b>Fecha de finalización (End Date)</b> está en las últimas <code>12</code> <b>horas</b>, <b>Valor</b> no es <b>En cama</b> y <b>Valor</b> no es <b>Despierto</b>.</li>" +
    "<li>Agrega <b>Repetir con cada</b>. Dentro, agrega <b>Obtener detalles de la muestra de salud</b> (<b>Fecha de inicio</b>), otra igual (<b>Fecha de finalización (End Date)</b>) y luego <b>Obtener tiempo entre fechas</b> en <b>Minutos</b>.</li>" +
    "<li>Después de <b>Finalizar repetición (End Repeat)</b>, agrega <b>Calcular estadísticas</b> → <b>Suma</b> (de Resultados de repetición), <b>Calcular</b> ÷ <code>60</code> y luego <b>Redondear número</b> a <b>Décimas</b>. Cámbiale el nombre a <code>Sleep</code>.</li>" +
    "<li>VFC: <b>Buscar muestras de salud</b> donde <b>Tipo</b> es <b>Variabilidad de la frecuencia cardiaca</b> y <b>Fecha de inicio</b> está en los últimos <code>7</code> <b>días</b>, luego <b>Calcular estadísticas</b> → <b>Promedio</b> y <b>Redondear número</b>. Cámbiale el nombre a <code>HRV</code>.</li>" +
    "<li>Haz lo mismo con <b>Frecuencia cardiaca en reposo</b> y cámbiale el nombre a <code>RHR</code>.</li>" +
    "<li>Peso: <b>Buscar muestras de salud</b> donde <b>Tipo</b> es <b>Peso</b>, <b>Ordenar por</b> Fecha de inicio, <b>Orden</b> Más reciente primero, <b>Limitar</b> <code>1</code>. Agrega <b>Obtener detalles de la muestra de salud</b> → <b>Valor</b> (nombre <code>Weight</code>) y otra vez → <b>Unidad</b> (nombre <code>WeightUnit</code>).</li>" +
    "<li>Repite el paso 12 con <b>Circunferencia de la cintura</b>; cámbiales el nombre a los resultados a <code>Waist</code> y <code>WaistUnit</code>.</li>" +
    "<li>Agrega una acción <b>Texto</b> y escribe esto, insertando cada variable azul donde aparece su nombre (en un iPhone en español, Formatted Date se llama «Fecha formateada»): <code>{\"ebb\":1,\"date\":\"Formatted Date\",\"steps\":\"Steps\",\"sleep\":\"Sleep\",\"hrv\":\"HRV\",\"rhr\":\"RHR\",\"weight\":\"Weight\",\"weightUnit\":\"WeightUnit\",\"waist\":\"Waist\",\"waistUnit\":\"WaistUnit\"}</code>. Deja las comillas: si falta un valor, solo queda vacío y Ebb lo omite.</li>" +
    "<li>Agrega <b>Copiar al portapapeles</b> (entrada: Texto).</li>" +
    "<li>Agrega <b>Mostrar notificación</b> con el texto <code>Copied for Ebb</code>.</li>" +
    "<li>Toca <b>▶</b> para ejecutarlo una vez. Cuando Salud te lo pida, permite el acceso a todos los tipos de datos de la lista (o toca <b>Activar todo</b>) y luego <b>Permitir</b>.</li>" +
    "<li>Abre Ebb y toca <b>Pegar desde Atajos</b>. Si iOS muestra una burbuja de <b>Pegar</b>, tócala.</li>" +
    "</ol>",
  sync_auto_html: "<ol class=\"tight small\">" +
    "<li>Primero ejecuta <code>Ebb Sync</code> a mano una vez, para que todos los permisos de Salud ya estén concedidos.</li>" +
    "<li>En <b>Atajos</b>, abre la pestaña <b>Automatización</b> y toca <b>+</b> (o <b>Nueva automatización</b>).</li>" +
    "<li>Elige <b>Hora del día</b>, configura <code>8:30 AM</code> y <b>Diariamente</b>.</li>" +
    "<li>Selecciona <b>Ejecutar inmediatamente</b> en lugar de <b>Ejecutar tras confirmación (Run After Confirmation)</b>. Si quieres, deja activado <b>Notificar al ejecutar (Notify When Run)</b>.</li>" +
    "<li>Toca <b>Siguiente</b> y elige <code>Ebb Sync</code> en Mis atajos.</li>" +
    "<li>Cada mañana te llegará la notificación <b>Copied for Ebb</b>. Abre Ebb y toca <b>Pegar desde Atajos</b> antes de copiar cualquier otra cosa.</li>" +
    "<li>Consejo: los datos de Salud no se pueden leer mientras el iPhone está bloqueado. Si el pegado llega vacío, elige una hora en la que sueles estar usando tu celular.</li>" +
    "</ol>",
  sync_android: "En Android, ingresa a mano tus pasos, sueño, datos del corazón, peso y cintura una vez por semana; toma como un minuto. La sincronización automática con Health Connect llegará con la app nativa."
});
