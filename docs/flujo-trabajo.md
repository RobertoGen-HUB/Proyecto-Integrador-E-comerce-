# Flujo de trabajo con Git y GitHub

## 1. Organización de ramas

Se propone utilizar una rama principal (`main`) y ramas independientes para desarrollar las funcionalidades del proyecto.

- `main`: contiene la versión principal e integrada del proyecto.
- `feat/nombre-funcionalidad`: ramas para desarrollar nuevas funcionalidades.
- `fix/nombre-error`: ramas para corregir errores.
- `docs/nombre-documentacion`: ramas para trabajar en documentación.

Cada integrante deberá trabajar en una rama correspondiente a su actividad, evitando modificar directamente `main`.

## 2. Registro de cambios

Cada integrante deberá registrar sus modificaciones mediante commits con mensajes claros que describan los cambios realizados.

Ejemplo: `feat: agregar módulo de soporte`.

## 3. Publicación de cambios

Los integrantes enviarán sus modificaciones al repositorio remoto mediante `push`.

## 4. Pull Requests

Cuando una funcionalidad esté terminada, el desarrollador deberá crear un Pull Request para solicitar la integración de sus cambios a `main`.

Los cambios deberán revisarse antes de aprobar su integración.

## 5. Integración del proyecto

Una vez revisados y aprobados los cambios, se realizará el merge para integrar las funcionalidades a la rama principal.

## 6. Verificación

Después de integrar los módulos, se comprobará que las funcionalidades trabajen correctamente y que los cambios no afecten otras partes del proyecto.
