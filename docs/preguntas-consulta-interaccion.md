# Preguntas para llevar a consulta: corrección de interacción

Annie pidió a Codex resolver los toques sin respuesta en las preguntas de procedimientos y coordinar el cambio con Claude. Claude entregó el patch y confirmó que no editaría esos archivos simultáneamente.

## Alcance

Seis páginas, tres preguntas por página: ALIF/XLIF, Cirugía de revisión, Curvaturas y fracturas, Descompresión, Mínima invasión y Recuperación. Cada pregunta usa `details` y `summary`: se abre al tocar o con Espacio/Enter, y se cierra del mismo modo. Funciona sin JavaScript; no depende de un enlace a otra página. El título del bloque pierde el borde que lo hacía parecer botón. Los controles muestran un signo de abrir/cerrar y foco visible.

No se aplica el patch completo de Claude: no se cambian blogs, agenda, privacidad ni URLs. Fusión vertebral, Discectomía, Cuándo considerar una cirugía y Cirujano de columna CDMX siguen reservadas según el acuerdo vigente. No se presenta esta publicación como solución de todos los clics muertos del sitio.

## Respuestas y fuentes

Base: las 18 respuestas preparadas por Claude. Se precisaron seis respuestas para evitar promesas generales, simplificar el acceso quirúrgico y distinguir las señales posoperatorias que requieren contacto el mismo día de las que requieren urgencias. No consta una lectura nueva del Dr. Iván; sigue pendiente la revisión clínica posterior prevista por el flujo del sitio. Se conserva el aviso médico y la indicación de valoración individual.

Fuentes contrastadas:

- [AAOS: cirugía mínimamente invasiva](https://www.orthoinfo.org/bodypart/back/minimally-invasive-spine-surgery/).
- [NHS: descompresión lumbar](https://www.nhs.uk/tests-and-treatments/lumbar-decompression-surgery/).
- [Cambridge University Hospitals: recuperación y señales de alarma](https://www.cuh.nhs.uk/patient-information/post-operative-recovery-following-lumbar-decompression-surgery/).
- [Guy's and St Thomas': recuperación de cirugía lumbar](https://www.guysandstthomas.nhs.uk/health-information/recovering-lumbar-spine-decompression-or-discectomy).
- [AAOS: fracturas de columna](https://www.orthoinfo.org/bodypart/back/fractures-of-the-thoracic-and-lumbar-spine/).
- [NHS: escoliosis del adulto](https://www.nhs.uk/conditions/scoliosis/treatment-in-adults/).
- [HSS: ALIF](https://www.hss.edu/health-library/conditions-and-treatments/alif-surgery), [XLIF/LLIF](https://www.hss.edu/health-library/conditions-and-treatments/xlif-surgery-llif-surgery) y [cirugía de revisión](https://www.hss.edu/health-library/conditions-and-treatments/scoliosis-kyphosis-revision-surgery-spinal-deformity).

## Comprobación previa

Las 18 preguntas abren con clic/toque y cierran con Enter en móvil; en escritorio las 18 abren con Espacio y cierran con Enter. Vista previa sin scripts externos, por lo que la interacción nativa funciona aunque falle JavaScript. A 375 × 812, sin respuestas desplegadas: ALIF/XLIF 2.62 pantallas, Cirugía de revisión 2.55 antes de añadir la fuente adicional, Curvaturas y fracturas 2.64, Descompresión 2.58, Mínima invasión 2.58 y Recuperación 2.58. Sin desbordes a 375 y 1440 px. Abrir una respuesta aumenta el alto para permitir su lectura.

Publicación prevista: tema 1.5.113, armado desde el commit guardado en GitHub. La comprobación en WordPress debe registrarse después de instalarlo y sincronizar las páginas. No se promete una reducción estadística de Clarity hasta tener sesiones posteriores comparables.
