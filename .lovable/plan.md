# Coherencia de las estadísticas por país, sector y edad

## Objetivo
Permitir ordenar las tres D en cualquier período y explicar qué muestra representa cada cifra, sin cambiar el estilo visual ni modificar las respuestas guardadas.

## Criterios elegidos
Como se omitieron las dos preguntas, propongo conservar los períodos disponibles y habilitar el ordenamiento de las muestras pequeñas. Se mantendrán separadas de los grupos con 30 o más respuestas, con una advertencia visible; ordenar no equivale a convertirlas en un ranking fiable.

## Situación comprobada
- Las tres páginas separan los grupos con n≥30 de los grupos pequeños.
- La tabla compartida de muestras pequeñas fuerza el orden alfabético y no tiene controles de ordenamiento. Por eso desaparece la posibilidad de ordenar las D cuando todos los grupos quedan por debajo del umbral.
- País no muestra la columna n en la tabla principal y cuenta todos los países; sector y edad cuentan solo los grupos con datos suficientes.
- Sector y edad calculan los promedios con todos los grupos, pero la aclaración dice que solo muestran grupos con al menos 30 respuestas.
- El selector ofrece trimestre y todo, mientras que el contenido prerenderizado y los datos estructurados describen un corte de 12 meses.
- Los enlaces entre las tres páginas no conservan el período elegido.

## Cambios propuestos

### 1. Ordenamiento en ambas tablas
- Mantener las dos secciones: n≥30 y muestra pequeña n<30.
- Permitir ordenar la tabla pequeña por nombre, Dinero, Desarrollo, Diversión y n, en ambos sentidos.
- Mantenerla sin columna de promedio general y usar inicialmente orden alfabético; en edad, el orden natural de los rangos.
- Mostrar indicador de dirección y controles que también se puedan accionar con teclado.
- Reemplazar la explicación por: “Menos de 30 respuestas por grupo. Podés ordenar los valores para explorarlos; la muestra es insuficiente para sacar conclusiones comparativas.”
- Mantener independientes los órdenes de las dos tablas.

### 2. Unificar cantidades y aclaraciones
- Añadir n a la tabla principal por país, también ordenable.
- Usar el mismo resumen en las tres páginas: cantidad total de grupos, cantidad con n≥30 y cantidad con muestra pequeña.
- Identificar los promedios como los del período seleccionado y del conjunto con país, sector o edad declarado, respectivamente.
- Mostrar el total de respuestas usado en esos promedios y aclarar que incluye los grupos pequeños. No cambiar la fórmula ponderada.
- Explicar que los totales pueden diferir porque sector y edad son opcionales.
- Cuando solo haya muestras pequeñas, mostrar una única aclaración junto a esa tabla, no un segundo cartel que sugiera ausencia de datos.
- Mostrar el estado “No hay respuestas en este período” únicamente cuando realmente no haya filas; no confundirlo con un error de carga.
- Mantener el umbral y la representación del mapa, sin cambios de colores ni criterios.

### 3. Períodos coherentes sin añadir opciones
- Conservar los dos períodos y el valor inicial actual.
- Verificar las funciones de cálculo para confirmar el intervalo real de cada opción antes de cambiar sus textos.
- Si se confirma el intervalo móvil de tres meses, reemplazar “Último trimestre” por “Últimos 3 meses”; reemplazar “Todo” por “Todo el historial”.
- Conservar la compatibilidad con enlaces que usan `periodo=trimestre`.
- Reflejar la selección en la dirección de la página y conservarla al navegar entre país, sector y edad, también al retroceder o avanzar en el navegador.
- No transmitir ese filtro a Comentarios ni a las páginas de detalle, que tienen otros universos.

### 4. Distinguir la consulta interactiva del corte publicado
- Aclarar que las páginas de detalle y el corpus para buscadores/LLMs utilizan el corte fechado de los últimos 12 meses, mientras la tabla interactiva permite consultar otros períodos.
- Identificar claramente el corte de 12 meses al que se refieren los datos estructurados y el contenido prerenderizado, evitando presentarlo como el historial o los tres meses seleccionados.
- Mantener el corte canónico y sus cifras, sin regenerar ni ampliar el corpus como parte de este arreglo.

## Detalles técnicos
- Extender `BelowThresholdTable` con ordenamiento reutilizable y soporte de orden natural para edades.
- Compartir la definición y lectura del período entre las tres páginas y `StatsNav`, sin reorganizar módulos ajenos a estadísticas.
- Aplicar las mismas reglas de resumen, estados vacíos y actualización de fecha en `StatsPage`, `SectorStatsPage` y `AgeStatsPage`.
- Revisar las consultas de lectura y las funciones de actualización de Lovable Cloud para verificar períodos y fechas. No se prevén migraciones ni cambios en registros o permisos.

## Verificación
- Añadir pruebas pequeñas para orden ascendente/descendente, orden natural de edades, separación en el límite n=29/n=30 y compatibilidad del parámetro de período.
- Comprobar en el navegador las tres páginas con ambos períodos, particularmente sector con solo muestras pequeñas: cada D debe cambiar el orden al pulsar su encabezado y revertirlo al pulsar otra vez.
- Comprobar navegación entre páginas, retroceso, cantidades y ausencia de mensajes vacíos contradictorios.
- Contrastar promedios y cantidades con los datos de lectura y verificar que no se mezclan los universos de historial, tres meses y corte publicado.
- Comprobar que se conserva el estilo en escritorio y móvil y que no aparecen errores nuevos.

## Fuera de alcance
No modificar respuestas, incorporar nuevos períodos, bajar el umbral de 30, rediseñar el mapa ni cambiar el flujo de responder las 3D.
