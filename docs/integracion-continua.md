# Integración continua (CI) - Snacks ÑamÑam

## 1. ¿Qué es la integración continua?

La integración continua (CI) es una práctica de desarrollo de software que permite verificar automáticamente los cambios realizados en un proyecto para detectar posibles errores antes de integrarlos a la rama principal.

## 2. Herramienta utilizada

Se utilizó **GitHub Actions**, una herramienta integrada en GitHub que permite ejecutar procesos automatizados mediante archivos de configuración llamados workflows.

## 3. Configuración implementada

Se creó el archivo `.github/workflows/ci.yml`, encargado de ejecutar una verificación básica del repositorio.

El workflow se activa cuando:
- Se realiza un `push` a cualquier rama.
- Se crea o actualiza un Pull Request dirigido a `main`.

## 4. Comprobaciones automatizadas

El workflow verifica que existan los siguientes archivos principales:

- `index.html`
- `style.css`
- `script.js`

Si alguno no existe, la ejecución se marca como fallida. Si todos están presentes, la comprobación finaliza correctamente.

## 5. Resultados

Se realizaron ejecuciones de prueba en GitHub Actions y ambas finalizaron correctamente.

## 6. Alcance y limitaciones

Esta primera implementación comprueba únicamente la existencia de archivos. No valida todavía la sintaxis del código, el funcionamiento de JavaScript ni la integración completa de los módulos.

En futuras mejoras se podrán incorporar pruebas automatizadas y validaciones adicionales.

## 7. Conclusión

La incorporación de GitHub Actions establece una primera etapa de integración continua para Snacks ÑamÑam, facilitando la detección temprana de problemas en la estructura del proyecto.
