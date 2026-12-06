---
language: es
slug: series-calendar
title: Series Calendar
summary: Aplicación de escritorio para organizar estrenos semanales de series, con persistencia local, carga asíncrona
  de imágenes, respaldos portables e interfaz bilingüe.
category: Aplicación de escritorio
status: completed
source: private
technologies:
- Python
- PySide6 / Qt
- JSON
- PyInstaller
cover:
  src: media/projects/series-calendar/week-dark.webp
  alt: Vista semanal vacía, tema oscuro
gallery:
- src: media/projects/series-calendar/today-dark.webp
  alt: Vista diaria sin series programadas, tema oscuro
- src: media/projects/series-calendar/week-light.webp
  alt: Vista semanal vacía, tema claro
- src: media/projects/series-calendar/manage-series.webp
  alt: Ventana de gestión de series, con búsqueda e importación y exportación
- src: media/projects/series-calendar/settings.webp
  alt: Configuración de idioma, apariencia y almacenamiento (v1.0.1)
- src: media/projects/series-calendar/architecture-es.svg
  alt: 'Arquitectura conceptual: interfaz, coordinación, persistencia, imágenes y respaldos'
links:
  download: https://github.com/AlexPallottini/Series-Calendar/releases/latest/download/Series-Calendar-Windows.zip
featured: true
order: 10
published: true
example: false
---

## Descripción general

Series Calendar es una aplicación gratuita de escritorio para Windows que permite organizar un calendario personal de estrenos semanales. Los títulos, días y horarios de estreno, enlaces de visualización y portadas se ingresan manualmente. Nació como un calendario para un género de series específico y una herramienta de uso personal habitual, y posteriormente se generalizó y empaquetó para su distribución pública.

**Versión:** v1.0.1 · Windows x64 · Código fuente privado.

## Funcionalidades

- Vistas diaria y semanal, con herramientas para agregar, editar, buscar y eliminar series.
- Portadas locales y remotas, interfaz en inglés y español, y temas claro y oscuro con preferencias persistentes.
- Respaldos portables del calendario en ZIP y compatibilidad con los respaldos de Anime Calendar v0.1.2.
- Almacenamiento local, gestión de caché y guía de usuario bilingüe.

## Arquitectura y decisiones de ingeniería

La aplicación conserva una arquitectura local basada en Python y Qt, sin introducir cuentas, un backend remoto ni una base de datos externa. La coordinación de la interfaz, los modelos y la validación, la persistencia, el procesamiento de imágenes, los respaldos, las preferencias y la distribución tienen responsabilidades separadas. La galería incluye un diagrama conceptual de esta arquitectura.

### Persistencia y compatibilidad

El calendario utiliza JSON con un esquema versionado y admite la lectura del esquema anterior. Las escrituras utilizan un archivo temporal seguido de un reemplazo atómico; la validación, el límite de 8 MiB para el JSON y la preservación de datos ilegibles reducen el riesgo de pérdida accidental. Las preferencias y el calendario se almacenan por separado del ejecutable, y se bloquean las instancias simultáneas que utilizan los mismos datos.

### Carga de imágenes y gestión de recursos

Qt Network gestiona la descarga asíncrona de portadas mediante HTTP(S). La validación de formatos raster, los límites de tamaño y resolución, las redirecciones acotadas y los tiempos de espera controlan el uso de recursos. Las portadas locales son datos persistentes; las remotas forman parte de una caché recuperable. Se eliminan imágenes sin referencias y la caché remota tiene un límite de 100 MiB.

### Respaldos y recuperación

La importación de ZIP valida esquema, contenido, rutas, duplicados y tamaños antes de reemplazar el calendario. No combina calendarios. Cuando el calendario existente es legible y no está vacío, debe completarse una copia preventiva antes del reemplazo. Las preferencias quedan fuera de los respaldos del calendario.

## Pruebas y distribución

En la versión 1.0.0 se aprobaron 11 pruebas automatizadas que abarcan, entre otros aspectos, persistencia, compatibilidad de respaldos anteriores, límites de caché, validación y controles de empaquetado. La versión 1.0.1 corrigió un defecto visual en los botones de vista seleccionados y se verificó manualmente. No se documentó una nueva ejecución de toda la suite en v1.0.1.

El proceso de build utiliza uv y PyInstaller para generar una distribución autónoma de Windows. Incluye preparación del paquete, avisos de terceros, comprobaciones contra la inclusión accidental de archivos de desarrollo o datos privados, un ZIP y un checksum SHA-256. El repositorio de desarrollo privado permanece separado del repositorio público de distribución de binarios.

## Descarga y limitaciones

[Descargar la última versión para Windows x64](https://github.com/AlexPallottini/Series-Calendar/releases/latest/download/Series-Calendar-Windows.zip) o consultar el [historial de versiones](https://github.com/AlexPallottini/Series-Calendar/releases).

Extraé el ZIP completo y ejecutá `Series Calendar.exe`. No se requiere instalador ni una instalación de Python. Las actualizaciones son manuales; el ejecutable no está firmado y Windows puede mostrar una advertencia.

Los horarios se ingresan manualmente. La aplicación no ofrece consulta automática de estrenos, seguimiento de episodios, cuentas ni sincronización en la nube. Se necesita acceso a Internet para las portadas remotas y la apertura de enlaces de visualización. No se ha validado el paquete distribuido en otros sistemas operativos.

Las capturas muestran la aplicación real con un calendario vacío, sin datos simulados de series.
