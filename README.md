### ¿Qué hace el comando `npm init -y`?

El comando `npm init -y` inicializa un proyecto de Node.js creando automáticamente el archivo `package.json`.  
Este archivo contiene la información básica del proyecto (nombre, versión, dependencias y scripts) y permite gestionar paquetes, dependencias y configuraciones del proyecto.


### ¿Por qué se instala TypeScript con `--save-dev`?

TypeScript se instala con `--save-dev` porque es una herramienta utilizada solo durante el desarrollo del proyecto y no es necesaria cuando la aplicación está en producción.  
El navegador no ejecuta archivos `.ts`, sino el JavaScript ya compilado, por lo que TypeScript solo se usa para escribir y convertir el código antes de publicar.  
Por eso se guarda como dependencia de desarrollo (`devDependency`) y no como dependencia normal.


### Explicación de opciones del tsconfig.json

**strict:**  
Activa el modo estricto de TypeScript.  
Habilita un conjunto de reglas que obliga a escribir código más seguro, detectando errores comunes como variables sin tipo, valores nulos no controlados o parámetros sin definir.  
Garantiza mejor calidad y evita bugs.

**target:**  
Define la versión de JavaScript que generará el compilador.  
En este caso, `"ES2020"` significa que TypeScript convertirá el código a JavaScript compatible con la versión ES2020.  
Afecta qué funciones modernas están permitidas y cómo se escribe el JS final.

**outDir:**  
Indica la carpeta de salida donde se guardará el JavaScript compilado.  
Todo lo que está en `src/` se convierte a `.js` y se coloca dentro de la carpeta `dist/`.  
El navegador usará los archivos dentro de `dist/`, no los `.ts`.

### Explicación de los scripts del package.json

**build:**  
Ejecuta el compilador de TypeScript (`tsc`) una sola vez.  
Convierte todos los archivos `.ts` ubicados en `src/` a archivos `.js` dentro de la carpeta `dist/`.  
Se usa cuando quiero generar la versión final del proyecto para el navegador.

**watch:**  
Ejecuta TypeScript en modo vigilancia continua.  
`tsc --watch` observa los archivos `.ts` y recompila automáticamente cada vez que hago un cambio.  
Es útil mientras desarrollo, porque no tengo que volver a ejecutar `npm run build` manualmente.
