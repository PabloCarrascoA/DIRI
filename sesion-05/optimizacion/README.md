# AC 5.3 · Optimización en React

Ejecuta `npm ci` y `npm run dev` para abrir el ejemplo.

## Qué ocurría al incrementar el contador

Cada clic actualizaba el estado de App y volvía a renderizar ItemList, aunque la lista seguía siendo la misma. Además, JavaScript evaluaba Array.from antes de llamar a useState en cada renderizado. React conservaba el estado anterior y descartaba el nuevo array.

## Cambios

- El inicializador diferido de useState crea los 1.000 elementos al inicializar el estado.
- React.memo evita renderizar ItemList cuando la referencia de items sigue siendo la misma.

## Comprobación

Medición con la API Profiler de React en jsdom, sin StrictMode y excluyendo el montaje inicial. Se contaron también las llamadas a Array.from del ejemplo.

| Métrica tras cinco clics | Antes | Después |
| --- | ---: | ---: |
| Actualizaciones de App | 5 | 5 |
| Actualizaciones de ItemList | 5 | 0 |
| Ejecuciones de Array.from | 5 | 0 |

El contador llegó a 5 y se mantuvieron los 1.000 elementos en ambas versiones.

Para comprobarlo en React Developer Tools, abre Profiler después del montaje, inicia una grabación, pulsa Incrementar cinco veces y detén la grabación. Selecciona una actualización y comprueba que App se renderiza mientras ItemList queda sin renderizar.
