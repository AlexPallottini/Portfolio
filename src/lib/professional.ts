export const professional = {
  en: {
    intro: "Software developer with over four years of professional experience in Python and C#, building automation solutions, data pipelines and integrated systems.",
    about: [
      "I began my professional career developing interactive systems with C# and Unity, working alongside senior developers in a multidisciplinary team. I later moved into natural language processing and business automation, gradually taking on greater technical autonomy.",
      "At MO&PC, I designed, implemented and maintained software for everyday business operations, from audio processing and quality evaluation to data pipelines and integrations with external services. I was responsible for the technical lifecycle of my assigned systems, working with stakeholders, IT and other developers.",
      "I enjoy understanding how systems work and building practical, maintainable solutions. My current focus is backend engineering and modern C#/.NET development, while continuing to build on my professional experience with Python."
    ],
    explore: "Explore my work",
    experienceTitle: "Professional experience",
    experienceLink: "Explore experience & case studies",
    jobs: [
      {
        company: "MO&PC Collections Argentina",
        period: "Nov 2023 – Nov 2026",
        role: "Software Developer – NLP & Automation",
        summary: "Designed and maintained business automation, audio processing and external analytics integrations. Took end-to-end technical responsibility for assigned systems, from requirements analysis and design to implementation and operational maintenance.",
        tags: [
          "Python",
          "SQL Server",
          "NLP",
          "ETL",
          "SFTP",
          "HTTP APIs"
        ],
        detail: true
      },
      {
        company: "Versatile Box",
        period: "Dec 2021 – Jun 2023",
        role: "Junior Unity Developer (C#)",
        summary: "Implemented reusable application logic, gameplay systems and user interfaces for client projects. Contributed to multiplayer networking and session creation and discovery with Mirror and Steam services, collaborating with senior developers through shared Git repositories.",
        tags: [
          "C#",
          "Unity",
          "OOP",
          "Mirror Networking",
          "Git"
        ],
        detail: false
      }
    ],
    skillGroups: [
      {
        title: "Programming",
        items: [
          "Python",
          "C#",
          "SQL",
          "Object-oriented programming",
          "Asynchronous programming"
        ]
      },
      {
        title: "Data & persistence",
        items: [
          "SQL Server",
          "pandas",
          "NumPy",
          "pyodbc",
          "SQLAlchemy",
          "Data modeling"
        ]
      },
      {
        title: "Automation & integration",
        items: [
          "HTTP APIs",
          "SFTP",
          "SSH",
          "Batch processing",
          "Google Drive API",
          "Windows Task Scheduler"
        ]
      },
      {
        title: "NLP & audio processing",
        items: [
          "Whisper",
          "Rasa",
          "Azure Text-to-Speech",
          "Rule-based text processing"
        ]
      },
      {
        title: "Software engineering",
        items: [
          "Git",
          "Logging",
          "Configuration management",
          "Debugging",
          "Data validation"
        ]
      },
      {
        title: "C# application development",
        items: [
          "Unity",
          "LINQ",
          "Generics",
          "Interfaces",
          "Events",
          "Mirror Networking"
        ]
      }
    ],
    learning: [
      "Modern .NET",
      "ASP.NET Core",
      "Entity Framework Core",
      "Backend architecture",
      "Automated testing"
    ],
    learningNote: "Areas I am currently exploring and developing.",
    educationTitle: "Education & training",
    educationLabel: "Background",
    degree: "Higher Technical Diploma in Computing – Administrative Systems",
    degreeInfo: "2020–2023 · Argentina · UNS-endorsed program · Completed",
    courses: [
      {
        name: "Python / Flask Web Development",
        provider: "Codo a Codo · 2023"
      },
      {
        name: "Manual and Agile Testing",
        provider: "Universidad Tecnológica Nacional (UTN) · 2023"
      }
    ],
    languagesTitle: "Languages",
    languages: [
      {
        name: "Spanish",
        level: "Native"
      },
      {
        name: "English",
        level: "Advanced (C1)"
      }
    ],
    detail: {
      back: "Back to experience",
      label: "Professional experience",
      title: "MO&PC Collections Argentina",
      roleTitle: "Role & responsibilities",
      roleText: [
        "I joined a newly formed NLP team and initially worked on automated conversation evaluation and conversational systems. After the initial technical lead left, I assumed greater autonomy over my own systems and later provided technical support to another developer.",
        "My responsibilities included gathering requirements, investigating and selecting technologies, estimating work, designing and implementing solutions, and maintaining them. I coordinated with project management, IT, automation teams and external services."
      ],
      evolutionTitle: "Professional evolution",
      timeline: [
        {
          year: "2023",
          text: "Conversation quality scoring and outbound voicebot development."
        },
        {
          year: "2024",
          text: "Greater technical autonomy and a shift toward batch audio processing."
        },
        {
          year: "2025",
          text: "External analytics integration and data exchange design."
        },
        {
          year: "2026",
          text: "Daily pipeline expansion, monitoring, reporting and additional integrations."
        }
      ],
      caseTitle: "Selected engineering case studies",
      caseIntro: "Conceptual descriptions of professional systems. All diagrams are generalized; no proprietary code, client data or private infrastructure is included.",
      metrics: [
        {
          value: "3 years",
          label: "Professional experience"
        },
        {
          value: "~1,000",
          label: "Daily recordings, late 2026"
        },
        {
          value: "~10,000",
          label: "Monthly recordings, earlier local system"
        }
      ],
      metricNote: "Historical estimates from different systems and periods; not additive volumes or performance benchmarks.",
      context: "Context",
      responsibility: "My contribution",
      solution: "Solution & design decisions",
      outcome: "Outcome & limitations",
      architecture: "Conceptual architecture",
      diagramNote: "Logical data flow, not physical infrastructure.",
      practicesTitle: "Engineering practices",
      practices: "Version control with Git, separate execution environments, configuration through environment variables, operational logging, data validation, persistent execution state and technical documentation. Testing included functional checks, debugging and data validation.",
      scaleTitle: "Historical daily volume",
      scaleNote: "Approximate operational volumes. Growth reflects expanded business demand, not measured algorithmic acceleration."
    },
    cases: [
      {
        id: "external-analytics",
        period: "2025–2026",
        tags: [
          "Python",
          "SQL Server",
          "SFTP",
          "Windows Task Scheduler"
        ],
        title: "External analytics integration pipeline",
        context: "Local processing constraints motivated the adoption of an external analytics service and a daily automated exchange of recordings and structured results.",
        contribution: "I defined data exchange specifications with the provider and IT, designed the Python pipeline and SQL Server tables, and implemented and maintained the integration.",
        solution: "SQL selection was decoupled from Python processing so selection criteria could change without modifying transfer logic. The pipeline prepared files and metadata, sent them via SFTP, retrieved results, validated and normalized them, and persisted data using upserts. Scheduled execution, logging and persistent state supported operational recovery. Missing recordings were logged while available files could proceed; transfer failures or incomplete results stopped the affected processing stage.",
        outcome: "Daily operational volume grew from approximately 100 to nearly 1,000 recordings by late 2026. This reflects expanded demand across business operations, not a measured speedup or a tested capacity limit.",
        steps: [
          "SQL selection & file storage",
          "Python preparation & transfer",
          "SFTP exchange / external analysis",
          "Python retrieval & validation",
          "SQL Server persistence"
        ]
      },
      {
        id: "business-automation",
        period: "2026",
        tags: [
          "Python",
          "SQL Server",
          "Google Drive API",
          "SFTP",
          "Email"
        ],
        title: "Business automation & reporting ecosystem",
        context: "The integration pipeline produced structured results that could support monitoring, quality validation and recurring reports.",
        contribution: "I developed automated workflows that consumed those results, including operational notifications, quality checks and alert generation, and worked on additional integration and reporting flows.",
        solution: "The workflows combined SQL selection, configurable business rules, data validation and email notifications. A separate integration used a cloud storage API as its audio source; a weekly highlights workflow combined metadata and evaluation results to rank and retrieve recordings and report missing data.",
        outcome: "Monitoring, quality alerts and reporting automation were developed for business use. The cloud integration passed integration tests and the weekly highlights workflow was tested on the business server; final production adoption of those two workflows is not confirmed.",
        steps: [
          "Structured results & metadata",
          "Selection and quality rules",
          "Validation & ranking",
          "Alerts, reports or selected files"
        ]
      },
      {
        id: "batch-audio",
        period: "2024–2025",
        tags: [
          "Python",
          "Whisper",
          "SQL",
          "Batch processing"
        ],
        title: "Batch audio transcription & quality analytics",
        context: "Individual conversation evaluation evolved into a batch workflow for processing larger volumes of audio recordings.",
        contribution: "I developed workflows for selecting and staging recordings, transcribing separate speaker channels, evaluating conversation quality and persisting results.",
        solution: "Selected files were copied to local staging rather than processed directly from shared storage. Speaker channels were processed separately with Whisper and supporting tools. Structured outputs included transcripts, quality scores and separate sentiment estimates, which were then stored in a database.",
        outcome: "The earlier local system processed approximately 10,000 recordings per month, based on historical recollection. Local hardware and transcription quality constraints motivated the later external integration. Sentiment estimates were model outputs, not verified emotional states.",
        steps: [
          "Audio selection & staging",
          "Separate channel transcription",
          "Quality and text analysis",
          "Structured CSV outputs & persistence"
        ]
      },
      {
        id: "outbound-voicebot",
        period: "2023–2024",
        tags: [
          "Rasa",
          "Azure Text-to-Speech",
          "Telephony API"
        ],
        title: "Automated outbound voicebot",
        context: "The goal was to automate predefined outbound telephone dialogues while working within the available telephony infrastructure and budget.",
        contribution: "I developed the initial conversational workflow, integrating the existing telephony interface, speech recognition, dialogue management and synthesized speech.",
        solution: "Rasa handled intents and dialogue state; Azure Text-to-Speech produced responses. Virtual audio devices isolated the audio input and output from other workstation sounds. I adjusted segmentation, silence detection and waiting times to balance responsiveness against cutting off a speaker during natural pauses.",
        outcome: "The system was used during part of 2024 and later maintained by another developer. The solution made use of available resources, with trade-offs compared with a native telephony integration.",
        steps: [
          "Telephony interface / audio input",
          "Speech-to-text",
          "Rasa dialogue state",
          "Azure TTS / virtual audio output"
        ]
      },
      {
        id: "conversation-scoring",
        period: "2023",
        tags: [
          "Python",
          "NLP",
          "Business rules"
        ],
        title: "Automated conversation quality scoring",
        context: "Internal quality specialists defined evaluation criteria for telephone conversations and needed a repeatable way to translate them into software.",
        contribution: "I developed a rule-based evaluation engine that mapped text expressions to weighted criteria in a hierarchical dictionary structure.",
        solution: "The workflow transcribed audio, searched for relevant expressions and evaluated categories, subcriteria and weighted phrases. Generic examples include inappropriate language detection and whether a required introduction was present.",
        outcome: "The resulting score was used for quality feedback. No verified time savings or initial processing volume figures are available.",
        steps: [
          "Audio transcription",
          "Text matching",
          "Weighted categories & rules",
          "Quality score"
        ]
      }
    ]
  },
  es: {
    intro: "Desarrollador de software con más de cuatro años de experiencia profesional en Python y C#, desarrollando automatizaciones, pipelines de datos e integraciones de sistemas.",
    about: [
      "Comencé mi carrera profesional desarrollando sistemas interactivos con C# y Unity, junto a desarrolladores senior en un equipo multidisciplinario. Luego pasé al procesamiento del lenguaje natural y la automatización empresarial, adquiriendo progresivamente mayor autonomía técnica.",
      "En MO&PC diseñé, implementé y mantuve software para operaciones empresariales cotidianas, desde el procesamiento de audio y la evaluación de calidad hasta pipelines de datos e integraciones con servicios externos. Fui responsable del ciclo de vida técnico de los sistemas que tenía asignados, en colaboración con las áreas involucradas, IT y otros desarrolladores.",
      "Disfruto entender cómo funcionan los sistemas y construir soluciones prácticas y mantenibles. Actualmente, mi foco está en la ingeniería backend y el desarrollo moderno con C#/.NET, sin dejar de aprovechar mi experiencia profesional con Python."
    ],
    explore: "Explorar mi trabajo",
    experienceTitle: "Experiencia profesional",
    experienceLink: "Explorar experiencia y casos de estudio",
    jobs: [
      {
        company: "MO&PC Collections Argentina",
        period: "Nov 2023 – Nov 2026",
        role: "Desarrollador de Software – NLP y Automatización",
        summary: "Diseñé y mantuve automatizaciones empresariales, procesos de audio e integraciones con servicios externos de análisis. Asumí la responsabilidad técnica integral de los sistemas asignados, desde el relevamiento y diseño hasta la implementación y el mantenimiento operativo.",
        tags: [
          "Python",
          "SQL Server",
          "NLP",
          "ETL",
          "SFTP",
          "APIs HTTP"
        ],
        detail: true
      },
      {
        company: "Versatile Box",
        period: "Dic 2021 – Jun 2023",
        role: "Desarrollador Unity Junior (C#)",
        summary: "Implementé lógica de aplicación, sistemas reutilizables de juego e interfaces gráficas para proyectos de clientes. Participé en networking multijugador y en la creación y búsqueda de sesiones con Mirror y servicios de Steam, colaborando con desarrolladores senior mediante repositorios Git compartidos.",
        tags: [
          "C#",
          "Unity",
          "POO",
          "Mirror Networking",
          "Git"
        ],
        detail: false
      }
    ],
    skillGroups: [
      {
        title: "Programación",
        items: [
          "Python",
          "C#",
          "SQL",
          "Programación orientada a objetos",
          "Programación asíncrona"
        ]
      },
      {
        title: "Datos y persistencia",
        items: [
          "SQL Server",
          "pandas",
          "NumPy",
          "pyodbc",
          "SQLAlchemy",
          "Modelado de datos"
        ]
      },
      {
        title: "Automatización e integración",
        items: [
          "APIs HTTP",
          "SFTP",
          "SSH",
          "Procesamiento por lotes",
          "Google Drive API",
          "Windows Task Scheduler"
        ]
      },
      {
        title: "NLP y procesamiento de audio",
        items: [
          "Whisper",
          "Rasa",
          "Azure Text-to-Speech",
          "Procesamiento de texto basado en reglas"
        ]
      },
      {
        title: "Ingeniería de software",
        items: [
          "Git",
          "Logging",
          "Gestión de configuración",
          "Debugging",
          "Validación de datos"
        ]
      },
      {
        title: "Desarrollo de aplicaciones C#",
        items: [
          "Unity",
          "LINQ",
          "Genéricos",
          "Interfaces",
          "Eventos",
          "Mirror Networking"
        ]
      }
    ],
    learning: [
      ".NET moderno",
      "ASP.NET Core",
      "Entity Framework Core",
      "Arquitectura backend",
      "Testing automatizado"
    ],
    learningNote: "Áreas que estoy explorando y profundizando actualmente.",
    educationTitle: "Formación y capacitación",
    educationLabel: "Formación",
    degree: "Tecnicatura Superior en Computación con Orientación Administrativa",
    degreeInfo: "2020–2023 · Argentina · Carrera avalada por la UNS · Finalizada",
    courses: [
      {
        name: "Desarrollo web con Python / Flask",
        provider: "Codo a Codo · 2023"
      },
      {
        name: "Testing manual y ágil",
        provider: "Universidad Tecnológica Nacional (UTN) · 2023"
      }
    ],
    languagesTitle: "Idiomas",
    languages: [
      {
        name: "Español",
        level: "Nativo"
      },
      {
        name: "Inglés",
        level: "Avanzado (C1)"
      }
    ],
    detail: {
      back: "Volver a experiencia",
      label: "Experiencia profesional",
      title: "MO&PC Collections Argentina",
      roleTitle: "Rol y responsabilidades",
      roleText: [
        "Me incorporé a un equipo de NLP recién formado y trabajé inicialmente en evaluación automatizada de conversaciones y sistemas conversacionales. Tras la salida del referente técnico inicial, asumí mayor autonomía sobre mis propios sistemas y luego brindé asistencia técnica a otra persona del equipo de desarrollo.",
        "Mis responsabilidades incluían relevar requerimientos, investigar y seleccionar tecnologías, estimar tareas, diseñar e implementar soluciones y mantenerlas. Coordinaba con gestión de proyectos, IT, equipos de automatización y servicios externos."
      ],
      evolutionTitle: "Evolución profesional",
      timeline: [
        {
          year: "2023",
          text: "Evaluación de calidad de conversaciones y desarrollo de voicebot saliente."
        },
        {
          year: "2024",
          text: "Mayor autonomía técnica y transición al procesamiento de audio por lotes."
        },
        {
          year: "2025",
          text: "Integración con análisis externo y diseño del intercambio de datos."
        },
        {
          year: "2026",
          text: "Expansión del pipeline diario, monitorización, reportes e integraciones adicionales."
        }
      ],
      caseTitle: "Casos de estudio de ingeniería",
      caseIntro: "Descripciones conceptuales de sistemas profesionales. Los diagramas son generalizados; no incluyen código propietario, datos de clientes ni infraestructura privada.",
      metrics: [
        {
          value: "3 años",
          label: "Experiencia profesional"
        },
        {
          value: "~1.000",
          label: "Grabaciones diarias, fines de 2026"
        },
        {
          value: "~10.000",
          label: "Grabaciones mensuales, sistema local anterior"
        }
      ],
      metricNote: "Estimaciones históricas de sistemas y períodos distintos; no son volúmenes acumulables ni benchmarks de rendimiento.",
      context: "Contexto",
      responsibility: "Mi contribución",
      solution: "Solución y decisiones de diseño",
      outcome: "Resultados y limitaciones",
      architecture: "Arquitectura conceptual",
      diagramNote: "Flujo lógico de datos, no infraestructura física.",
      practicesTitle: "Prácticas de ingeniería",
      practices: "Control de versiones con Git, entornos de ejecución separados, configuración por variables de entorno, logging operativo, validación de datos, estado persistente de ejecución y documentación técnica. Las pruebas incluyeron verificaciones funcionales, debugging y validación de datos.",
      scaleTitle: "Volumen diario histórico",
      scaleNote: "Volúmenes operativos aproximados. El crecimiento refleja una mayor demanda empresarial, no una aceleración algorítmica medida."
    },
    cases: [
      {
        id: "external-analytics",
        period: "2025–2026",
        tags: [
          "Python",
          "SQL Server",
          "SFTP",
          "Windows Task Scheduler"
        ],
        title: "Pipeline de integración con análisis externo",
        context: "Las limitaciones del procesamiento local motivaron la adopción de un servicio externo de análisis y un intercambio diario automatizado de grabaciones y resultados estructurados.",
        contribution: "Definí las especificaciones de intercambio con el proveedor e IT, diseñé el pipeline Python y las tablas en SQL Server, e implementé y mantuve la integración.",
        solution: "La selección SQL se desacopló del procesamiento Python para permitir cambios de criterios sin modificar la lógica de transferencia. El pipeline preparaba archivos y metadata, los enviaba por SFTP, recuperaba resultados, los validaba y normalizaba, y persistía datos mediante upserts. Las tareas programadas, el logging y el estado persistente facilitaban la recuperación operativa. Las grabaciones faltantes se registraban y se continuaba con las disponibles; los fallos de transferencia o resultados incompletos detenían la etapa afectada.",
        outcome: "El volumen operativo diario pasó de aproximadamente 100 a cerca de 1.000 grabaciones a fines de 2026. Refleja el aumento de demanda de distintas operaciones, no una aceleración medida ni un límite de capacidad probado.",
        steps: [
          "Selección SQL y almacenamiento de archivos",
          "Preparación y transferencia Python",
          "Intercambio SFTP / análisis externo",
          "Recuperación y validación Python",
          "Persistencia SQL Server"
        ]
      },
      {
        id: "business-automation",
        period: "2026",
        tags: [
          "Python",
          "SQL Server",
          "Google Drive API",
          "SFTP",
          "Correo electrónico"
        ],
        title: "Ecosistema de automatización y reportes",
        context: "El pipeline generaba resultados estructurados que podían utilizarse en monitorización, validación de calidad y reportes recurrentes.",
        contribution: "Desarrollé flujos automatizados que consumían esos resultados, incluyendo notificaciones operativas, controles de calidad y generación de alertas, y trabajé en integraciones y reportes adicionales.",
        solution: "Los flujos combinaban selección SQL, reglas de negocio configurables, validación de datos y notificaciones por correo. Una integración separada utilizaba una API de almacenamiento cloud como origen de audios; un flujo semanal cruzaba metadata y evaluaciones para ordenar y recuperar grabaciones y reportar faltantes.",
        outcome: "Se desarrollaron automatizaciones de monitorización, alertas de calidad y reportes para uso empresarial. La integración cloud superó pruebas de integración y el flujo semanal fue probado en el servidor empresarial; no está confirmada la adopción productiva definitiva de estos dos flujos.",
        steps: [
          "Resultados estructurados y metadata",
          "Selección y reglas de calidad",
          "Validación y ranking",
          "Alertas, reportes o archivos seleccionados"
        ]
      },
      {
        id: "batch-audio",
        period: "2024–2025",
        tags: [
          "Python",
          "Whisper",
          "SQL",
          "Procesamiento por lotes"
        ],
        title: "Transcripción por lotes y análisis de calidad",
        context: "La evaluación individual de conversaciones evolucionó hacia un flujo por lotes para procesar mayores volúmenes de grabaciones.",
        contribution: "Desarrollé flujos para seleccionar y preparar grabaciones, transcribir canales de interlocutores por separado, evaluar calidad y persistir resultados.",
        solution: "Los archivos seleccionados se copiaban a almacenamiento temporal local en lugar de procesarse directamente desde el almacenamiento compartido. Los canales se procesaban por separado con Whisper y herramientas complementarias. Las salidas estructuradas incluían transcripciones, puntuaciones de calidad y estimaciones de sentimiento separadas, que luego se almacenaban en una base de datos.",
        outcome: "El sistema local anterior procesaba aproximadamente 10.000 grabaciones mensuales, según estimaciones históricas. Las limitaciones de hardware y calidad de transcripción motivaron la integración externa posterior. Las estimaciones de sentimiento eran salidas del modelo, no estados emocionales verificados.",
        steps: [
          "Selección y preparación de audios",
          "Transcripción por canales separados",
          "Análisis de calidad y texto",
          "Salidas CSV estructuradas y persistencia"
        ]
      },
      {
        id: "outbound-voicebot",
        period: "2023–2024",
        tags: [
          "Rasa",
          "Azure Text-to-Speech",
          "API de telefonía"
        ],
        title: "Voicebot telefónico saliente",
        context: "El objetivo era automatizar diálogos telefónicos salientes predefinidos dentro de las restricciones presupuestarias y de infraestructura telefónica disponibles.",
        contribution: "Desarrollé el flujo conversacional inicial integrando la interfaz telefónica existente, reconocimiento de voz, gestión del diálogo y síntesis de voz.",
        solution: "Rasa gestionaba intenciones y estado conversacional; Azure Text-to-Speech generaba las respuestas. Dispositivos de audio virtuales aislaban entrada y salida de otros sonidos del equipo. Ajusté segmentación, detección de silencios y tiempos de espera para equilibrar la capacidad de respuesta con el riesgo de interrumpir pausas naturales.",
        outcome: "El sistema se utilizó durante parte de 2024 y posteriormente su mantenimiento quedó a cargo de otra persona del equipo de desarrollo. La solución aprovechó los recursos disponibles, con limitaciones frente a una integración telefónica nativa.",
        steps: [
          "Interfaz telefónica / entrada de audio",
          "Reconocimiento de voz",
          "Estado del diálogo en Rasa",
          "Azure TTS / salida de audio virtual"
        ]
      },
      {
        id: "conversation-scoring",
        period: "2023",
        tags: [
          "Python",
          "NLP",
          "Reglas de negocio"
        ],
        title: "Evaluación automatizada de calidad de conversaciones",
        context: "Especialistas internos de calidad definían criterios de evaluación de conversaciones telefónicas y necesitaban trasladarlos a software de forma repetible.",
        contribution: "Desarrollé un motor de evaluación basado en reglas que relacionaba expresiones de texto con criterios ponderados mediante una estructura jerárquica de diccionarios.",
        solution: "El flujo transcribía audio, buscaba expresiones relevantes y evaluaba categorías, subcriterios y frases ponderadas. Ejemplos genéricos incluyen la detección de lenguaje inapropiado y la presencia de una presentación requerida.",
        outcome: "La puntuación resultante se utilizaba para feedback de calidad. No hay métricas verificadas de ahorro de tiempo ni volumen inicial.",
        steps: [
          "Transcripción de audio",
          "Búsqueda de expresiones",
          "Categorías y reglas ponderadas",
          "Puntuación de calidad"
        ]
      }
    ]
  }
};
