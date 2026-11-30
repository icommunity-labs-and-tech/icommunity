import type { Article } from "./articles";
import { evidenceTextExample, evidenceFileExample, evidencePollingExample, eventHistoryExample } from "./ibsDocumentation";

// Evergreen content: no publication/review date is asserted before owner review.
export const ibsResources: Article[] = [
  {
    "slug": "certificar-archivos-texto-api-blockchain",
    "readingMinutes": 8,
    "category": {
      "es": "Guía técnica iBS",
      "en": "iBS technical guide"
    },
    "title": {
      "es": "Cómo certificar archivos y texto con la API blockchain iBS",
      "en": "How to certify files and text with the iBS blockchain API"
    },
    "description": {
      "es": "Tutorial iBS v2: crear evidencia multipart con título, archivos o texto, recuperar el ID y consultar la certificación asíncrona con JWT Bearer.",
      "en": "iBS v2 tutorial: create multipart evidence with title, files or text, retain the returned ID and retrieve asynchronous certification using JWT Bearer."
    },
    "intro": {
      "es": [
        "Este tutorial conecta un archivo o texto con un registro de evidencia iBS. Utiliza la documentación oficial confirmada por iCommunity: OpenAPI 3.1.0, versión de API 2.0.0 y servidor https://api.icommunitylabs.com/v2. No realiza peticiones desde esta web.",
        "El objetivo es seguir la creación y recuperación de evidencia, no demostrar que el contenido es verdadero. Conserva la versión de origen y su contexto para que una revisión posterior pueda interpretar el registro."
      ],
      "en": [
        "This tutorial connects a file or text with an iBS evidence record. It uses the official documentation confirmed by iCommunity: OpenAPI 3.1.0, API version 2.0.0 and server https://api.icommunitylabs.com/v2. This website does not make API requests.",
        "The goal is to follow evidence creation and retrieval, not to prove the content is true. Retain the source version and its context so a later reviewer can interpret the record."
      ]
    },
    "sections": {
      "es": [
        {
          "heading": "1. Preparar autenticación y contenido",
          "paragraphs": [
            "La API utiliza autenticación JWT Bearer. Los ejemplos contienen marcadores: sustituye el token por una credencial autorizada solo en tu entorno, nunca en código público. No pegues documentos personales o secretos en una prueba sin revisar el tratamiento de datos.",
            "Define un título que sitúe la evidencia dentro del proceso. Selecciona la versión exacta del archivo o el texto aprobado y conserva una referencia en tu sistema. No se presupone una política de almacenamiento, tamaño máximo ni red blockchain concreta."
          ]
        },
        {
          "heading": "2. Crear evidencia de texto",
          "paragraphs": [
            "POST /evidences acepta multipart/form-data. title es obligatorio; files (array de archivos), text y signatures (IDs de firma) son opcionales. El siguiente ejemplo usa únicamente título y texto. Deja que curl genere el encabezado multipart y su boundary.",
            "Los marcadores entre < > no son valores reales. El ejemplo no especifica propiedades adicionales ni un formato de respuesta no confirmado."
          ],
          "code": evidenceTextExample
        },
        {
          "heading": "3. Enviar un archivo",
          "paragraphs": [
            "Para un archivo, el ejemplo sustituye text por un campo files con una ruta local. files está definido como array; confirma en la documentación la serialización de varios archivos y de signatures antes de ampliar la petición. No se inventa una notación files[] ni signatures[] en este tutorial.",
            "Enviar un archivo a la API no permite concluir dónde se almacena, cuánto tiempo se conserva ni qué parte llega a una red. Aclara esas condiciones por separado con el equipo."
          ],
          "code": evidenceFileExample
        },
        {
          "heading": "4. Conservar id y link; consultar la certificación",
          "paragraphs": [
            "La respuesta 201 devuelve id y link. La certificación es asíncrona: crear el registro no significa que el anclaje haya terminado. Guarda el id devuelto y úsalo en GET /evidences/{id}; link no debe reinterpretarse como prueba de finalización.",
            "GET /evidences y GET /evidences/{id} permiten recuperar evidencia y, cuando estén disponibles, hash de certificación, red, timestamp, mirrors y enlaces de checker o explorador blockchain. El hash es una cadena, no un número. No presupongas que todos los campos están disponibles inmediatamente."
          ],
          "code": evidencePollingExample
        },
        {
          "heading": "5. Seguir el flujo de webhook",
          "paragraphs": [
            "El evento documentado evidence.certified permite integrar la notificación de certificación. Flujo: crear evidencia → guardar el id → recibir evidence.certified → recuperar el registro para revisar los datos disponibles. La configuración de recepción y la correlación exacta dependen del contrato vigente.",
            "GET /events y GET /events/{id} recuperan eventos históricos; los listados usan paginación por cursor. No se afirma orden de entrega, reintento automático, firma del webhook ni entrega exactamente una vez."
          ]
        },
        {
          "heading": "Preguntas frecuentes y límites",
          "paragraphs": [
            "¿201 significa certificado? No: la certificación es asíncrona. ¿El hash recupera el archivo? No: una huella no reconstruye su contenido. ¿Esto acredita cumplimiento o sellado cualificado? No se puede deducir de estos endpoints.",
            "Antes de producción confirma cuotas, límites, gestión de errores, reintentos, tratamiento de datos y verificación de webhooks. Este tutorial no fija intervalos de polling ni tiempos de finalización."
          ]
        }
      ],
      "en": [
        {
          "heading": "1. Prepare authentication and content",
          "paragraphs": [
            "The API uses JWT Bearer authentication. Examples contain placeholders: substitute an authorized credential only in your own environment, never in public code. Do not put personal documents or secrets in a test without reviewing data handling.",
            "Choose a title that places the evidence in its business process. Select the exact file version or approved text and retain a reference in your system. No storage policy, maximum size or particular blockchain network is assumed."
          ]
        },
        {
          "heading": "2. Create text evidence",
          "paragraphs": [
            "POST /evidences accepts multipart/form-data. title is required; files (a file array), text and signatures (signature IDs) are optional. The example below uses only title and text. Let curl generate the multipart header and boundary.",
            "Markers between < > are not real values. This example does not specify additional properties or an unconfirmed response format."
          ],
          "code": evidenceTextExample
        },
        {
          "heading": "3. Submit a file",
          "paragraphs": [
            "For a file, the example replaces text with a files field pointing to a local path. files is defined as an array; check the documentation for serialization of multiple files and signatures before expanding the request. This tutorial does not invent files[] or signatures[] notation.",
            "Submitting a file to the API does not establish where it is stored, how long it is retained or which parts reach a network. Clarify those conditions separately with the team."
          ],
          "code": evidenceFileExample
        },
        {
          "heading": "4. Retain id and link; retrieve certification",
          "paragraphs": [
            "The 201 response returns id and link. Certification is asynchronous: creating the record does not mean anchoring has finished. Retain the returned id and use it in GET /evidences/{id}; do not reinterpret link as proof of completion.",
            "GET /evidences and GET /evidences/{id} retrieve evidence and, where available, certification hash, network, timestamp, mirrors and checker or block explorer links. The hash is a string, not a number. Do not assume every field is available immediately."
          ],
          "code": evidencePollingExample
        },
        {
          "heading": "5. Follow the webhook flow",
          "paragraphs": [
            "The documented evidence.certified event supports integration of certification notifications. Flow: create evidence → retain its id → receive evidence.certified → retrieve the record to review available data. Receiver configuration and exact correlation depend on the current contract.",
            "GET /events and GET /events/{id} retrieve historical events; lists use cursor pagination. No delivery order, automatic retries, webhook signature or exactly-once delivery is asserted."
          ]
        },
        {
          "heading": "Frequently asked questions and limits",
          "paragraphs": [
            "Does 201 mean certified? No: certification is asynchronous. Does a hash restore the file? No: a fingerprint does not reconstruct content. Does this establish compliance or qualified timestamping? These endpoints do not establish that.",
            "Before production, confirm quotas, limits, error handling, retries, data handling and webhook verification. This tutorial does not prescribe polling intervals or completion times."
          ]
        }
      ]
    },
    "related": [
      "flujos-evidencia-auditoria-asincrona",
      "sellado-blockchain-vs-cualificado",
      "trazabilidad-documental"
    ],
    "links": [
      {
        "url": "/blockchain-evidence-api",
        "label": {
          "es": "iBS: API de evidencia blockchain",
          "en": "iBS Blockchain Evidence API"
        }
      },
      {
        "url": "/blockchain-timestamping-api",
        "label": {
          "es": "API de sellado de tiempo blockchain",
          "en": "Blockchain timestamping API"
        }
      },
      {
        "url": "/digital-evidence-platform",
        "label": {
          "es": "Plataforma de evidencia digital",
          "en": "Digital evidence platform"
        }
      }
    ],
    "sources": [
      {
        "url": "https://api.icommunitylabs.com/v2/docs",
        "label": {
          "es": "Documentación oficial iBS v2",
          "en": "Official iBS v2 documentation"
        }
      }
    ],
    "cta": {
      "es": {
        "text": "Consulta cómo encaja iBS en tu proceso y qué condiciones necesita tu integración.",
        "button": "Consultar integración"
      },
      "en": {
        "text": "Discuss how iBS fits your process and which conditions your integration needs.",
        "button": "Discuss integration"
      }
    }
  },
  {
    "slug": "sellado-blockchain-vs-cualificado",
    "readingMinutes": 8,
    "category": {
      "es": "Conceptos de evidencia",
      "en": "Evidence concepts"
    },
    "title": {
      "es": "Sellado de tiempo blockchain y sellado electrónico cualificado: diferencias",
      "en": "Blockchain timestamping vs qualified electronic timestamping"
    },
    "description": {
      "es": "Distingue integridad y cronología blockchain de la condición de sellado cualificado. Preguntas técnicas para evaluar iBS sin promesas de efectos jurídicos.",
      "en": "Distinguish blockchain integrity and chronology from qualified timestamp status. Technical questions for evaluating iBS without promises of legal effects."
    },
    "intro": {
      "es": [
        "Una referencia temporal blockchain y un sello electrónico cualificado responden a preguntas distintas. Esta guía ayuda a describir la evidencia que necesita un proceso y a separar mecanismos técnicos de condiciones jurídicas. No es asesoramiento legal ni una declaración de cualificación de iBS."
      ],
      "en": [
        "A blockchain time reference and a qualified electronic timestamp answer different questions. This guide helps describe the evidence a process needs and separate technical mechanisms from legal conditions. It is not legal advice or a declaration that iBS is qualified."
      ]
    },
    "sections": {
      "es": [
        {
          "heading": "Qué compara el revisor",
          "paragraphs": [
            "Una huella permite contrastar contenido; una referencia temporal ayuda a examinar cronología. El revisor necesita conocer la versión de origen, el contexto y qué representa cada fecha. La fecha comunicada por una aplicación no debe confundirse con el timestamp de certificación.",
            "La certificación blockchain puede aportar un registro para esa comparación, pero no prueba por sí sola autoría, veracidad ni la licitud del evento. Un cambio de archivo requiere revisar la versión que se está comparando."
          ]
        },
        {
          "heading": "Qué significa cualificado en esta comparación",
          "paragraphs": [
            "La Comisión Europea distingue servicios de confianza cualificados y no cualificados y describe la creación y validación de sellos electrónicos de tiempo como servicio de confianza. Su guía oficial enlazada explica que la actualización del marco europeo mantiene las disposiciones de sellado de tiempo.",
            "La condición de cualificado no se deduce de usar blockchain ni de mostrar un timestamp. Antes de exigirla, identifica el servicio concreto, la condición de su proveedor y los requisitos aplicables con asesoramiento competente. No afirmamos presunciones probatorias para iBS."
          ]
        },
        {
          "heading": "Qué documenta iBS y qué no",
          "paragraphs": [
            "iBS v2 crea evidencia mediante POST /evidences y permite consultar su certificación con GET /evidences/{id}. La respuesta de creación 201 es anterior a la finalización asíncrona. La recuperación puede incluir hash, network y timestamp de certificación, así como enlaces de comprobación cuando existan.",
            "Estos datos describen un flujo técnico. No especifican un prestador de sellado cualificado, precisión temporal, redes admitidas ni garantía de finalización. No conviertas la disponibilidad de un timestamp en una afirmación de cualificación."
          ]
        },
        {
          "heading": "Decidir según el proceso, no según la etiqueta",
          "paragraphs": [
            "En una revisión interna de versiones, define qué contenido se compara y qué cronología es relevante. En un proceso con exigencias jurídicas específicas, documenta por separado esas exigencias y comprueba si necesitas un servicio de confianza concreto.",
            "Mantén un inventario de evidencias, fuentes temporales y documentación de proveedor. Una arquitectura puede combinar capacidades, pero esta guía no afirma que iBS incluya un servicio cualificado ni promete que una combinación produzca un resultado jurídico determinado."
          ]
        },
        {
          "heading": "Preguntas frecuentes",
          "paragraphs": [
            "¿Blockchain equivale a sellado cualificado? No automáticamente. ¿La huella prueba quién creó el archivo? No por sí sola. ¿Un enlace de explorador decide la admisibilidad? No: permite examinar un registro técnico, no sustituye la valoración jurídica.",
            "¿Qué debo preguntar al proveedor? Qué tiempo se registra, cómo se verifica, qué servicio se presta y qué documentación respalda su condición. Las condiciones de retención y acceso deben evaluarse aparte."
          ]
        }
      ],
      "en": [
        {
          "heading": "What the reviewer compares",
          "paragraphs": [
            "A fingerprint supports content comparison; a time reference helps examine chronology. A reviewer needs the source version, context and an understanding of each date. A date reported by an application must not be confused with a certification timestamp.",
            "Blockchain certification can supply a record for this comparison, but does not alone prove authorship, truth or lawfulness of the event. A file change requires reconsidering which version is being compared."
          ]
        },
        {
          "heading": "What qualified means in this comparison",
          "paragraphs": [
            "The European Commission distinguishes qualified and non-qualified trust services and describes creation and validation of electronic timestamps as a trust service. Its linked official guidance explains that the updated European framework retains timestamping provisions.",
            "Qualified status cannot be inferred from blockchain use or a displayed timestamp. Before requiring it, identify the particular service, provider status and applicable requirements with competent advice. We do not assert evidentiary presumptions for iBS."
          ]
        },
        {
          "heading": "What iBS documents and what it does not",
          "paragraphs": [
            "iBS v2 creates evidence through POST /evidences and retrieves certification through GET /evidences/{id}. The 201 creation response precedes asynchronous completion. Retrieval can include certification hash, network and timestamp, plus verification links where available.",
            "These data describe a technical workflow. They do not specify a qualified timestamp provider, time precision, supported networks or completion guarantee. Do not turn the availability of a timestamp into a qualification claim."
          ]
        },
        {
          "heading": "Decide by process, not by label",
          "paragraphs": [
            "For an internal version review, define the content compared and the relevant chronology. For a process with specific legal requirements, document those requirements separately and check whether a particular trust service is needed.",
            "Maintain an inventory of evidence, time sources and provider documentation. An architecture may combine capabilities, but this guide does not claim iBS includes a qualified service or promise that a combination produces a particular legal outcome."
          ]
        },
        {
          "heading": "Frequently asked questions",
          "paragraphs": [
            "Is blockchain equivalent to qualified timestamping? Not automatically. Does a fingerprint prove who created a file? Not by itself. Does a block explorer link decide admissibility? No: it helps inspect a technical record, not replace legal assessment.",
            "What should I ask a provider? Which time is recorded, how it is verified, which service is supplied and what documentation supports its status. Retention and access conditions need separate evaluation."
          ]
        }
      ]
    },
    "related": [
      "certificar-archivos-texto-api-blockchain",
      "trazabilidad-documental",
      "flujos-evidencia-auditoria-asincrona"
    ],
    "links": [
      {
        "url": "/blockchain-timestamping-api",
        "label": {
          "es": "API de sellado de tiempo blockchain",
          "en": "Blockchain timestamping API"
        }
      },
      {
        "url": "/blockchain-evidence-api",
        "label": {
          "es": "iBS: API de evidencia blockchain",
          "en": "iBS Blockchain Evidence API"
        }
      },
      {
        "url": "/digital-evidence-platform",
        "label": {
          "es": "Plataforma de evidencia digital",
          "en": "Digital evidence platform"
        }
      }
    ],
    "sources": [
      {
        "url": "https://api.icommunitylabs.com/v2/docs",
        "label": {
          "es": "Documentación oficial iBS v2",
          "en": "Official iBS v2 documentation"
        }
      },
      {
        "url": "https://digital-strategy.ec.europa.eu/en/faqs/questions-answers-trust-services-under-european-digital-identity-regulation",
        "label": {
          "es": "Comisión Europea: preguntas y respuestas sobre servicios de confianza",
          "en": "European Commission: trust services questions and answers"
        }
      }
    ],
    "cta": {
      "es": {
        "text": "Consulta cómo encaja iBS en tu proceso y qué condiciones necesita tu integración.",
        "button": "Consultar integración"
      },
      "en": {
        "text": "Discuss how iBS fits your process and which conditions your integration needs.",
        "button": "Discuss integration"
      }
    }
  },
  {
    "slug": "flujos-evidencia-auditoria-asincrona",
    "readingMinutes": 8,
    "category": {
      "es": "Guía técnica iBS",
      "en": "iBS technical guide"
    },
    "title": {
      "es": "Flujos de evidencia para auditoría con certificación asíncrona y eventos",
      "en": "Building audit-ready evidence workflows with asynchronous certification and events"
    },
    "description": {
      "es": "Diseña registros revisables con iBS: separar creación y certificación, conservar contexto, consultar eventos históricos y reconciliar evidencia sin garantías inventadas.",
      "en": "Design reviewable iBS records: separate creation from certification, retain context, retrieve historical events and reconcile evidence without invented guarantees."
    },
    "intro": {
      "es": [
        "Preparado para auditoría significa aquí organizado para revisión: contenido identificable, contexto y evidencia de integridad. No implica haber superado una auditoría. Un flujo asíncrono debe distinguir lo que ocurrió en el sistema de origen de lo que se ha certificado después."
      ],
      "en": [
        "Audit-ready here means organized for review: identifiable content, context and integrity evidence. It does not mean an audit has been passed. An asynchronous workflow must distinguish what happened in the source system from what was subsequently certified."
      ]
    },
    "sections": {
      "es": [
        {
          "heading": "Separar hitos internos de resultados API",
          "paragraphs": [
            "Al enviar POST /evidences, guarda el contexto de negocio y el id y link de la respuesta 201. Distingue en tu aplicación un registro creado de una certificación recuperada. Son hitos de diseño de tu aplicación, no nombres de estados oficiales de iBS.",
            "No muestres una operación como certificada solo por recibir 201. La certificación es asíncrona y requiere examinar el registro disponible o integrar evidence.certified. No hay un tiempo de espera garantizado en los hechos confirmados."
          ]
        },
        {
          "heading": "Conservar contexto para revisión",
          "paragraphs": [
            "Relaciona el ID de evidencia con el expediente o transacción, la versión original y el responsable del proceso. Diferencia fechas de origen, de envío y de certificación sin atribuir a la API campos adicionales. Esta relación pertenece al sistema que integra iBS.",
            "Conserva los originales bajo tus propias políticas revisadas de acceso y retención. La API no permite deducir una política de custodia ni que enviar un archivo elimine la responsabilidad de conservarlo."
          ]
        },
        {
          "heading": "Recuperar evidencia y eventos históricos",
          "paragraphs": [
            "GET /evidences/{id} permite examinar evidencia individual; GET /evidences permite listar. GET /events y GET /events/{id} permiten recuperar eventos históricos de webhook. Los listados usan cursor: sigue el contrato oficial sin inventar nombres de parámetros ni asumir que una página contiene todo el historial.",
            "El ejemplo consulta la colección de eventos sin parámetros. Para recorrer resultados, confirma la estructura y el cursor en la documentación. No se establece un periodo de conservación ni se afirma que el listado sustituya a tu historial operativo."
          ],
          "code": eventHistoryExample
        },
        {
          "heading": "Diseñar recepción y reconciliación",
          "paragraphs": [
            "El flujo documentado es crear evidencia, guardar su id, recibir evidence.certified y recuperar el registro para revisión. Define la recepción del evento y su correlación según la documentación vigente; no se propone un esquema JSON de webhook no confirmado.",
            "Como criterio de diseño, prepara tu aplicación para investigar notificaciones ausentes o repetidas y revisar el historial disponible. Esto no afirma que iBS entregue eventos en un orden concreto, reintente, firme mensajes o proporcione idempotencia. Confirma esos comportamientos antes de implementarlos."
          ]
        },
        {
          "heading": "Preparar un paquete de revisión",
          "paragraphs": [
            "Un revisor necesita la versión original, la relación con el proceso, el registro recuperado y los enlaces de checker o explorador cuando estén disponibles. Compara la huella como cadena y explica cualquier diferencia de versión. mirrors y enlaces disponibles no equivalen a una promesa de archivo permanente.",
            "¿El evento certifica que la operación fue correcta? No: informa sobre el flujo de certificación. ¿El registro garantiza el resultado de auditoría? No: integridad y contexto son entradas para una evaluación humana. Define el criterio de aceptación de tu revisión por separado."
          ]
        }
      ],
      "en": [
        {
          "heading": "Separate internal milestones from API results",
          "paragraphs": [
            "When submitting POST /evidences, retain business context and the id and link from the 201 response. Distinguish a created record from retrieved certification in your application. These are application design milestones, not official iBS state names.",
            "Do not show an operation as certified solely because it returned 201. Certification is asynchronous and requires examining the available record or integrating evidence.certified. The confirmed facts contain no guaranteed waiting time."
          ]
        },
        {
          "heading": "Retain context for review",
          "paragraphs": [
            "Associate the evidence ID with the case or transaction, original version and process owner. Distinguish source, submission and certification dates without attributing additional fields to the API. This relationship belongs to the integrating system.",
            "Retain originals under your reviewed access and retention policies. The API does not establish a custody policy or remove your responsibility to retain a file merely because it was submitted."
          ]
        },
        {
          "heading": "Retrieve evidence and historical events",
          "paragraphs": [
            "GET /evidences/{id} retrieves an individual evidence record; GET /evidences lists records. GET /events and GET /events/{id} retrieve historical webhook events. Lists use cursors: follow the official contract without inventing parameter names or assuming one page contains the entire history.",
            "The example retrieves the event collection without parameters. For traversal, confirm response structure and cursor handling in the documentation. No retention period is specified and the listing is not claimed to replace your operational history."
          ],
          "code": eventHistoryExample
        },
        {
          "heading": "Design reception and reconciliation",
          "paragraphs": [
            "The documented flow is to create evidence, retain its id, receive evidence.certified and retrieve the record for review. Define event reception and correlation according to the current documentation; no unconfirmed webhook JSON schema is proposed.",
            "As a design criterion, prepare your application to investigate missing or repeated notifications and review available history. This does not assert that iBS orders events, retries, signs messages or provides idempotency. Confirm these behaviors before implementation."
          ]
        },
        {
          "heading": "Prepare a review package",
          "paragraphs": [
            "A reviewer needs the original version, process relationship, retrieved record and checker or block explorer links where available. Compare the fingerprint as a string and explain version differences. Available mirrors and links are not a promise of permanent archiving.",
            "Does an event certify that the business operation was correct? No: it concerns the certification workflow. Does the record guarantee an audit outcome? No: integrity and context are inputs to human evaluation. Define your review acceptance criteria separately."
          ]
        }
      ]
    },
    "related": [
      "certificar-archivos-texto-api-blockchain",
      "kyc-kyb-vincular-identidad-evidencia",
      "trazabilidad-documental"
    ],
    "links": [
      {
        "url": "/digital-evidence-platform",
        "label": {
          "es": "Plataforma de evidencia digital",
          "en": "Digital evidence platform"
        }
      },
      {
        "url": "/blockchain-evidence-api",
        "label": {
          "es": "iBS: API de evidencia blockchain",
          "en": "iBS Blockchain Evidence API"
        }
      },
      {
        "url": "/digital-trust-infrastructure",
        "label": {
          "es": "Infraestructura de confianza digital",
          "en": "Digital Trust Infrastructure"
        }
      }
    ],
    "sources": [
      {
        "url": "https://api.icommunitylabs.com/v2/docs",
        "label": {
          "es": "Documentación oficial iBS v2",
          "en": "Official iBS v2 documentation"
        }
      }
    ],
    "cta": {
      "es": {
        "text": "Consulta cómo encaja iBS en tu proceso y qué condiciones necesita tu integración.",
        "button": "Consultar integración"
      },
      "en": {
        "text": "Discuss how iBS fits your process and which conditions your integration needs.",
        "button": "Discuss integration"
      }
    }
  },
  {
    "slug": "kyc-kyb-vincular-identidad-evidencia",
    "readingMinutes": 8,
    "category": {
      "es": "Guía técnica iBS",
      "en": "iBS technical guide"
    },
    "title": {
      "es": "Infraestructura KYC/KYB: vincular identidad y evidencia con iBS",
      "en": "KYC/KYB evidence infrastructure: linking identity to evidence with iBS"
    },
    "description": {
      "es": "Flujos KYC/KYB en iBS v2: POST /signatures, IDs vinculados a evidencia y eventos de verificación. /signatures/identity exige cuentas habilitadas.",
      "en": "iBS v2 KYC/KYB flows: POST /signatures, evidence-linked IDs and verification events. /signatures/identity requires specifically enabled accounts."
    },
    "intro": {
      "es": [
        "La verificación de identidad y la evidencia de una operación son capas relacionadas pero distintas. iBS documenta flujos KYC/KYB y la relación entre IDs de firma y evidencia; conservar esa relación ayuda a revisar el proceso sin afirmar cumplimiento KYC/AML automático."
      ],
      "en": [
        "Identity verification and evidence of an operation are related but distinct layers. iBS documents KYC/KYB flows and relationships between signature IDs and evidence; retaining that relationship supports process review without asserting automatic KYC/AML compliance."
      ]
    },
    "sections": {
      "es": [
        {
          "heading": "Crear el flujo KYC/KYB",
          "paragraphs": [
            "POST /signatures crea un flujo KYC/KYB y devuelve signature_id y una URL. Guarda el identificador y usa la URL según el contrato documentado. El nombre signatures no basta para inferir firma electrónica avanzada, cualificada ni un efecto jurídico determinado.",
            "No se proporciona aquí un payload de creación porque los campos requeridos no forman parte de los hechos confirmados para este tutorial. Revisa la documentación oficial para requisitos y configuración del flujo, sin trasladar supuestos de un proveedor externo."
          ]
        },
        {
          "heading": "Endpoint restringido: identidad ya existente",
          "paragraphs": [
            "POST /signatures/identity utiliza fuentes de identidad existentes y está restringido a cuentas habilitadas específicamente. Devuelve 403 en caso contrario. No es una alternativa de acceso general ni se propone reintentarlo para eludir la restricción.",
            "Confirma con iCommunity si tu cuenta puede usarlo y qué fuentes admite tu implementación. Esta guía no enumera proveedores, documentos, pruebas biométricas ni niveles de garantía que no hayan sido confirmados."
          ]
        },
        {
          "heading": "Relacionar una verificación con evidencia",
          "paragraphs": [
            "POST /evidences permite incluir signatures como IDs opcionales junto al título obligatorio y, opcionalmente, archivos o texto. Usa identificadores del flujo correspondiente y confirma la serialización de esa lista antes de enviar una petición. No se inventa un payload completo.",
            "GET /signatures/{id}/evidences lista la evidencia vinculada a una firma. Conservar esta relación en el sistema de negocio permite revisar qué evidencia se asoció al proceso, pero no demuestra por sí sola consentimiento, representación empresarial o exactitud de la identidad de origen."
          ]
        },
        {
          "heading": "Eventos de resultado y revisión posterior",
          "paragraphs": [
            "Los webhooks documentados son signature.verification.success y signature.verification.failed. Trátalos como eventos del flujo de verificación y decide en tu proceso qué revisión humana o acción posterior corresponde. No se inventan códigos de causa, nombres de campos ni políticas de entrega.",
            "GET /events y GET /events/{id} recuperan eventos históricos. GET /evidences/{id} permite revisar evidencia y datos de certificación cuando estén disponibles; evidence.certified se refiere a certificación de evidencia, no al resultado KYC/KYB."
          ]
        },
        {
          "heading": "Preguntas para responsables de integración",
          "paragraphs": [
            "¿Toda cuenta tiene acceso a identidad existente? No: /signatures/identity requiere habilitación específica. ¿Un evento success equivale a cumplir KYC/AML? No se puede concluir eso del endpoint: depende del proceso y de obligaciones aplicables.",
            "Antes de integrar, confirma requisitos de cuenta, fuentes, campos, permisos y tratamiento de datos personales. Define quién evalúa resultados fallidos y cómo se conserva el contexto; no asumas almacenamiento ni firma de webhook no documentados."
          ]
        }
      ],
      "en": [
        {
          "heading": "Create the KYC/KYB flow",
          "paragraphs": [
            "POST /signatures creates a KYC/KYB flow and returns signature_id and a URL. Retain the identifier and use the URL according to the documented contract. The name signatures is not enough to infer an advanced or qualified electronic signature or a particular legal effect.",
            "No creation payload is provided here because its required fields are not among the facts confirmed for this tutorial. Consult the official documentation for flow requirements and configuration without importing assumptions from another provider."
          ]
        },
        {
          "heading": "Restricted endpoint: existing identity",
          "paragraphs": [
            "POST /signatures/identity uses existing identity sources and is restricted to specifically enabled accounts. Otherwise it returns 403. It is not a generally available alternative and this guide does not suggest retrying it to bypass the restriction.",
            "Confirm with iCommunity whether your account may use it and which sources your implementation supports. This guide does not list unconfirmed providers, documents, biometric checks or assurance levels."
          ]
        },
        {
          "heading": "Relate a verification to evidence",
          "paragraphs": [
            "POST /evidences allows optional signatures IDs alongside the required title and optional files or text. Use identifiers from the relevant flow and confirm list serialization before submitting. No complete payload is invented here.",
            "GET /signatures/{id}/evidences lists evidence linked to a signature. Retaining this relationship in the business system supports review of associated evidence, but does not alone establish consent, company representation or accuracy of the source identity."
          ]
        },
        {
          "heading": "Outcome events and later review",
          "paragraphs": [
            "The documented webhooks are signature.verification.success and signature.verification.failed. Treat them as verification-flow events and decide which human review or subsequent action belongs in your process. No reason codes, field names or delivery policies are invented.",
            "GET /events and GET /events/{id} retrieve historical events. GET /evidences/{id} retrieves evidence and available certification data; evidence.certified concerns evidence certification, not the KYC/KYB outcome."
          ]
        },
        {
          "heading": "Questions for integration owners",
          "paragraphs": [
            "Can every account use existing identity? No: /signatures/identity requires specific enablement. Does a success event mean KYC/AML compliance? The endpoint does not establish that: it depends on the process and applicable obligations.",
            "Before integration, confirm account requirements, sources, fields, permissions and personal-data handling. Define who evaluates failed results and how context is retained; do not assume undocumented storage or webhook signing."
          ]
        }
      ]
    },
    "related": [
      "flujos-evidencia-auditoria-asincrona",
      "certificar-archivos-texto-api-blockchain",
      "infraestructura-blockchain-espana-evaluacion"
    ],
    "links": [
      {
        "url": "/blockchain-evidence-api",
        "label": {
          "es": "iBS: API de evidencia blockchain",
          "en": "iBS Blockchain Evidence API"
        }
      },
      {
        "url": "/digital-evidence-platform",
        "label": {
          "es": "Plataforma de evidencia digital",
          "en": "Digital evidence platform"
        }
      },
      {
        "url": "/digital-trust-infrastructure",
        "label": {
          "es": "Infraestructura de confianza digital",
          "en": "Digital Trust Infrastructure"
        }
      }
    ],
    "sources": [
      {
        "url": "https://api.icommunitylabs.com/v2/docs",
        "label": {
          "es": "Documentación oficial iBS v2",
          "en": "Official iBS v2 documentation"
        }
      }
    ],
    "cta": {
      "es": {
        "text": "Consulta cómo encaja iBS en tu proceso y qué condiciones necesita tu integración.",
        "button": "Consultar integración"
      },
      "en": {
        "text": "Discuss how iBS fits your process and which conditions your integration needs.",
        "button": "Discuss integration"
      }
    }
  },
  {
    "slug": "infraestructura-blockchain-espana-evaluacion",
    "readingMinutes": 9,
    "category": {
      "es": "Guía técnica iBS",
      "en": "iBS technical guide"
    },
    "title": {
      "es": "Infraestructura blockchain empresarial en España: guía de evaluación",
      "en": "Enterprise blockchain infrastructure in Spain: an evaluation guide"
    },
    "description": {
      "es": "Criterios neutrales para evaluar BaaS e infraestructura de confianza digital: evidencia, integración, gobernanza y preguntas verificables para proveedores.",
      "en": "Neutral criteria for evaluating BaaS and digital trust infrastructure: evidence, integration, governance and verifiable questions for providers."
    },
    "intro": {
      "es": [
        "Elegir infraestructura blockchain comienza por el problema que debe resolver, no por un ranking de proveedores. Esta guía separa acceso a tecnología, evidencia verificable y responsabilidad del proceso. Está dirigida a equipos empresariales en España que necesitan evaluar propuestas comparables."
      ],
      "en": [
        "Choosing blockchain infrastructure starts with the problem to solve, not a provider ranking. This guide separates technology access, verifiable evidence and process responsibility. It is for enterprise teams in Spain that need to evaluate comparable proposals."
      ]
    },
    "sections": {
      "es": [
        {
          "heading": "BaaS e infraestructura de confianza digital",
          "paragraphs": [
            "Blockchain as a Service describe el acceso a capacidades blockchain mediante un servicio. Digital Trust Infrastructure centra la evaluación en registros que otra parte puede examinar: contenido, integridad, cronología y contexto. Los términos no garantizan funciones equivalentes entre proveedores.",
            "Si necesitas gestionar nodos o ejecutar una carga específica, evalúa ese servicio expresamente. Si necesitas revisar una versión documental o un evento, evalúa el flujo de evidencia. iCommunity ha evolucionado hacia este segundo enfoque; no se presenta como alojamiento genérico para cualquier blockchain."
          ]
        },
        {
          "heading": "Criterio 1: problema y verificación",
          "paragraphs": [
            "Define qué afirmación necesita examinar un tercero, qué datos originales debe comparar y quién los conserva. Pide una demostración de recuperación de evidencia y revisión de una versión concreta, no una afirmación genérica de inmutabilidad.",
            "Distingue evidencia de integridad de veracidad del contenido. Una cadena no valida automáticamente una factura, una identidad o una declaración de proveedor. Si basta un registro interno controlado, considera también esa alternativa antes de añadir complejidad."
          ]
        },
        {
          "heading": "Criterio 2: contrato técnico comprobable",
          "paragraphs": [
            "Pide documentación oficial, autenticación, formatos, comportamiento asíncrono y vías de recuperación. iBS tiene documentación v2 confirmada: JWT Bearer, creación multipart de evidencia y consulta posterior. Son puntos de partida concretos para evaluar una integración, no una comparación comercial con competidores.",
            "Solicita aparte límites operativos, redes, gestión de errores y verificación de notificaciones. No supongas que esas condiciones existen porque otro proveedor las ofrece. Un prototipo debe validar el flujo acordado con datos autorizados y criterios propios."
          ]
        },
        {
          "heading": "Criterio 3: gobierno, ubicación y responsabilidad",
          "paragraphs": [
            "Evalúa acceso a originales, tratamiento de datos, retención, salida del proveedor y responsabilidades de cada parte. Que un proveedor esté en España o Europa no establece residencia de datos, cobertura internacional, certificación ni cumplimiento automático.",
            "iCommunity se identifica como proveedor europeo con sede en España. Esa ubicación debe distinguirse de las condiciones contractuales y técnicas de una implementación. No se modifica aquí su domicilio registrado ni se inventan acreditaciones."
          ]
        },
        {
          "heading": "Criterio 4: revisión y decisión de compra",
          "paragraphs": [
            "Documenta para cada propuesta hechos confirmados, cuestiones abiertas y pruebas pendientes. Define aceptación: creación, consulta posterior, interpretación de certificación y relación con el expediente. No uses métricas de rendimiento, rankings ni testimonios no comprobados para decidir.",
            "¿BaaS e iBS son lo mismo? BaaS es una categoría; iBS es la API empresarial de evidencia de iCommunity. ¿Preparado para auditoría significa cumplimiento? No. ¿La sede europea basta para requisitos de privacidad? No: revisa condiciones y tratamiento para tu proceso."
          ]
        }
      ],
      "en": [
        {
          "heading": "BaaS and digital trust infrastructure",
          "paragraphs": [
            "Blockchain as a Service describes access to blockchain capabilities through a service. Digital Trust Infrastructure focuses evaluation on records another party can inspect: content, integrity, chronology and context. The labels do not guarantee equivalent functions across providers.",
            "If you need node management or a particular workload, evaluate that service expressly. If you need to review a document version or event, evaluate the evidence workflow. iCommunity has evolved toward the latter approach; it is not presented as generic hosting for every blockchain."
          ]
        },
        {
          "heading": "Criterion 1: problem and verification",
          "paragraphs": [
            "Define which claim a third party needs to examine, which originals must be compared and who retains them. Ask for a demonstration of evidence retrieval and review of a particular version, not a generic immutability claim.",
            "Distinguish integrity evidence from content truth. A chain does not automatically validate an invoice, identity or supplier statement. If a controlled internal record meets the need, also consider that alternative before adding complexity."
          ]
        },
        {
          "heading": "Criterion 2: a checkable technical contract",
          "paragraphs": [
            "Ask for official documentation, authentication, formats, asynchronous behavior and retrieval paths. iBS has confirmed v2 documentation: JWT Bearer, multipart evidence creation and later retrieval. These are concrete integration evaluation points, not a commercial comparison with competitors.",
            "Request operating limits, networks, error handling and notification verification separately. Do not assume a condition exists because another provider offers it. A prototype should validate the agreed flow with authorized data and your own criteria."
          ]
        },
        {
          "heading": "Criterion 3: governance, location and responsibility",
          "paragraphs": [
            "Evaluate access to originals, data handling, retention, provider exit and each party’s responsibilities. A provider being in Spain or Europe does not establish data residency, international coverage, certification or automatic compliance.",
            "iCommunity identifies as a Spain-based European provider. That location must be distinguished from the contractual and technical conditions of an implementation. This guide does not change its registered address or invent credentials."
          ]
        },
        {
          "heading": "Criterion 4: review and purchase decision",
          "paragraphs": [
            "For each proposal, document confirmed facts, open questions and pending checks. Define acceptance: creation, later retrieval, certification interpretation and relationship to the business case. Do not use unverified performance metrics, rankings or testimonials to decide.",
            "Are BaaS and iBS the same? BaaS is a category; iBS is iCommunity’s enterprise evidence API. Does audit-ready mean compliant? No. Is a European location sufficient for privacy requirements? No: review conditions and data handling for your process."
          ]
        }
      ]
    },
    "related": [
      "casos-de-uso-blockchain",
      "certificar-archivos-texto-api-blockchain",
      "flujos-evidencia-auditoria-asincrona"
    ],
    "links": [
      {
        "url": "/blockchain-as-a-service",
        "label": {
          "es": "Blockchain empresarial en España y BaaS",
          "en": "Enterprise blockchain in Spain and BaaS"
        }
      },
      {
        "url": "/digital-trust-infrastructure",
        "label": {
          "es": "Infraestructura de confianza digital",
          "en": "Digital Trust Infrastructure"
        }
      },
      {
        "url": "/blockchain-evidence-api",
        "label": {
          "es": "iBS: API de evidencia blockchain",
          "en": "iBS Blockchain Evidence API"
        }
      }
    ],
    "sources": [
      {
        "url": "https://api.icommunitylabs.com/v2/docs",
        "label": {
          "es": "Documentación oficial iBS v2",
          "en": "Official iBS v2 documentation"
        }
      }
    ],
    "cta": {
      "es": {
        "text": "Consulta cómo encaja iBS en tu proceso y qué condiciones necesita tu integración.",
        "button": "Consultar integración"
      },
      "en": {
        "text": "Discuss how iBS fits your process and which conditions your integration needs.",
        "button": "Discuss integration"
      }
    }
  }
];
