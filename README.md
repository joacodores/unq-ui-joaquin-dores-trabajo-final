# Palabras Encadenadas

Juego de palabras encadenadas desarrollado en React como Trabajo Final Integrador para la materia Interfaces de Usuario (UNQ).

El objetivo es formar la cadena más larga posible de palabras válidas antes de que se agote el tiempo.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/joacodores/unq-ui-joaquin-dores-trabajo-final.git

# Entrar a la carpeta del proyecto
cd unq-ui-joaquin-dores-trabajo-final/ui-scrabble

# Instalar las dependencias
npm install
```

## Ejecutar localmente

```bash
npm run dev
```

La aplicación estará disponible en [http://localhost:5173](http://localhost:5173).

## Reglas del juego

- Cada turno tiene 15 segundos para ingresar la siguiente palabra.
- Cada palabra debe comenzar con la última letra de la palabra anterior.
- Las palabras deben existir en el diccionario español.
- No se pueden repetir palabras durante la partida.
- Cada letra de una palabra válida otorga 1 punto.
