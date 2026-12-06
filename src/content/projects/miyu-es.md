---
language: es
slug: miyu
title: Miyu
summary: Asistente experimental de IA con estado persistente que combina memoria, inferencia híbrida con
  modelos de lenguaje, estados conductuales gestionados por la aplicación y observabilidad en tiempo de
  ejecución.
category: Backend y sistemas de IA
status: prototype
source: private
technologies:
- Python
- SQLite
- SQLAlchemy
- PySide6 / Qt
- Groq
- Ollama
cover: &id001
  src: media/projects/miyu/miyu-dashboard.png
  alt: Panel de ejecución de Miyu con conversación, estado de proveedores y diagnósticos
showcase:
  src: media/projects/miyu/Miyu_Technical_Showcase_V3.mp4
  poster: *id001
  description: Demostración técnica grabada · V3 · 3:31. Video sin audio, con anotaciones en inglés. Interacciones
    reales de un entorno de demostración aislado, editadas para acortar los tiempos de escritura y espera.
    Los capítulos y el caso de estudio de esta página resumen los escenarios observados.
  chapters:
  - time: 00:05
    label: Inicialización y almacenamiento de memoria
  - time: 00:39
    label: Memoria persistente y corrección
  - time: 01:15
    label: Inferencia híbrida y tolerancia a fallos
  - time: 02:08
    label: Verificación de memoria entre sesiones
  - time: 02:24
    label: Modelado conductual y relacional
  - time: 03:24
    label: Resumen técnico
gallery:
- src: media/projects/miyu/architecture-es.svg
  alt: 'Arquitectura conceptual: runtime, contexto, enrutamiento, validación, persistencia y diagnósticos'
- src: media/projects/miyu/miyu-memory-updated.png
  alt: Corrección de memoria registrada de C# a Rust
- src: media/projects/miyu/miyu-fault-tolerance.png
  alt: Enrutamiento por cuota, fallo de solicitud local y reintento registrados
- src: media/projects/miyu/miyu-mood-evolution.png
  alt: Cambios numéricos registrados del estado de ánimo simulado
- src: media/projects/miyu/miyu-relationship-evolution.png
  alt: Cambios numéricos registrados del estado relacional
links: {}
featured: true
order: 5
published: true
example: false
---

## Descripción general

**Asistente de IA con estado persistente · Prototipo experimental · Backend v0.4.3**

Miyu nació como un asistente personal de escritorio pensado para mantener la continuidad de las conversaciones mientras su usuario realizaba otras tareas. Una interfaz de chat sin estado no ofrecía esa continuidad, y la inferencia local introducía latencia y competencia por recursos de hardware. Diseñé la aplicación para gestionar su propio estado persistente y utilizar modelos remotos o locales mediante una interfaz común de proveedores.

El trabajo de ingeniería se centra en la aplicación que integra modelos de lenguaje existentes, no en entrenarlos. El panel de ejecución opcional, preparado posteriormente para esta demostración, utiliza el mismo backend que la consola original.

## Aspectos técnicos destacados

### Memoria persistente y construcción de contexto

El historial de conversaciones y la memoria gestionada por la aplicación se almacenan localmente y son independientes del proveedor de modelos seleccionado. La memoria admite almacenamiento explícito y automático, recuperación léxica, correcciones, sustitución y olvido. La construcción de contexto con ámbitos definidos prioriza registros relevantes, conserva su procedencia y contexto temporal, y aplica presupuestos de tokens. La grabación muestra cómo se guarda una preferencia por C#, se recupera tras reiniciar, se corrige a Rust mediante otro proveedor y se recupera tras un segundo reinicio. No demuestra todas las operaciones de memoria ni todos los casos límite.

### Inferencia híbrida y tolerancia a fallos

La abstracción de proveedores admite modos exclusivamente local, exclusivamente remoto y con prioridad remota. Las comprobaciones preventivas de cuotas, la conmutación a un proveedor alternativo, los períodos de espera, los reintentos y el retorno a la nube ayudan a mantener la continuidad cuando cambia la disponibilidad de los proveedores. La grabación final utiliza Groq (`openai/gpt-oss-120b`) y Ollama (`gemma3:4b`); ambos son modelos existentes.

En el caso de fallo grabado, la cuota remota estimada era insuficiente. La primera solicitud local falló aproximadamente a los 120,04 segundos del turno, un reintento respondió en 4,60 segundos y el turno finalizó en 124,78 segundos. El video editado acorta la espera, pero conserva las métricas registradas. Esto demuestra la recuperación en un caso observado, no una latencia baja ni disponibilidad garantizada.

### Modelado conductual y relacional

El estado de ánimo y el estado de la relación con cada interlocutor son modelos numéricos persistentes e independientes. El primero registra valencia, energía, irritación y ansiedad; el segundo, familiaridad, confianza, afecto y valencia relacional. Las propuestas estructuradas del modelo se normalizan y evalúan mediante políticas de la aplicación antes de aceptar cambios. El estado de ánimo también retorna gradualmente hacia un valor de referencia con el tiempo; este comportamiento no se muestra por separado en el video. Los valores registrados antes y después ilustran cambios de estado simulados, no emociones reales ni mediciones psicológicas.

### Observabilidad en tiempo de ejecución

El panel presenta eventos de ejecución seleccionados, enrutamiento de proveedores, latencia de solicitudes y turnos, uso de tokens, preparación de contexto y cambios de memoria y estado. Consume el estado del runtime existente en lugar de duplicar la lógica de dominio. El entorno aislado de demostración utiliza su propia configuración, base de datos, espacio de trabajo, logs y respaldos, sin importar el historial personal. Esa separación no constituye una certificación de seguridad.

## Arquitectura y tecnologías

Un único worker serializa los comandos del runtime. Colas acotadas de comandos y eventos, futures y snapshots separan la consola y el panel del núcleo de la aplicación. La construcción de contexto consulta la memoria persistida y el historial; el enrutamiento de proveedores invoca inferencia local o remota. Las respuestas estructuradas se validan antes de que las políticas de la aplicación determinen qué cambios pueden persistirse. La recuperación, las llamadas correctivas y los diagnósticos pueden intervenir en distintas etapas; el diagrama conceptual de la galería no es un grafo literal de llamadas.

SQLite y los repositorios de SQLAlchemy almacenan conversaciones, memoria y estados del personaje y las relaciones, con migraciones de Alembic, comprobaciones de integridad, respaldos y soporte de restauración. Pydantic, JSON Schema/salidas estructuradas y la configuración TOML respaldan los contratos de la aplicación. El runtime declarado es Python 3.12; PySide6/Qt proporciona el panel opcional, pytest permite realizar pruebas y uv gestiona el entorno. El backend cuenta con herramientas restringidas de lectura del espacio de trabajo que no forman parte de la demostración grabada.

## Pruebas y validación

- Backend v0.4.3: 407 pruebas aprobadas y 4 omitidas (pruebas con proveedores reales).
- Preparación del panel: 413 pruebas aprobadas, 0 fallidas y 5 omitidas (la prueba básica de Qt y cuatro pruebas con proveedores reales).
- La validación manual con Groq y Ollama confirmó los escenarios registrados de memoria, conmutación, recuperación y cambios de estado.

Estos son resultados históricos de desarrollo y observaciones de la grabación, no una nueva ejecución de pruebas ni una medida de cobertura.

## Contribución personal y estado

Como desarrollador de este proyecto personal, fui responsable del diseño original del sistema, las decisiones técnicas, la configuración, la implementación y la validación práctica.

Miyu se encuentra en una fase de evaluación experimental. Sus funcionalidades principales se implementaron y demostraron, aunque la capacidad de respuesta y la consistencia todavía no alcanzan los estándares previstos. La inferencia local puede consumir muchos recursos, mientras que las cuotas remotas y el comportamiento de los proveedores pueden afectar la disponibilidad y los tiempos de respuesta.

El sistema se diseñó originalmente para español y se configuró en inglés para la demostración técnica. Esto no implica compatibilidad multilingüe general.

Miyu es un prototipo experimental funcional, no un producto terminado.

<small>Código fuente privado. Sin descarga de la aplicación ni servicio interactivo público.</small>
