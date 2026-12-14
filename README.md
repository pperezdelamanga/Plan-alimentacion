# Menú familiar 🍲

Planificador de comidas de casa: menú del comedor del cole, cenas familiares, comidas de fin de semana y comidas
de los padres (tupper o casa), sin repetir platos y equilibrando la semana de los niños.

## Cómo se usa
1. **🏫 Cole:** manda la foto del menú a Claude con las instrucciones (botón «Copiar instrucciones») y pega el texto.
   Marca vacaciones y festivos en «Días sin cole».
2. **📅 Semana:** elige tupper / casa / fuera para cada día y pulsa **Generar**. Toca un plato para cambiarlo,
   📌 para fijarlo y 🔄 para pedir otro.
3. **📖 Recetas:** añade las vuestras (o pega una lista en Ajustes) y marca grupo, tupper, hidrato, rapidez…

## Platos que os dan las familias
En la semana, **🎁 Nos han dado comida**: escribe qué es, quién lo ha dado y marca en qué comidas lo vais a comer
(una casilla por ración). Queda fijado y la app recoloca el resto de la semana alrededor. Si lo guardas como
«plato de la familia», la próxima vez sale en la lista para elegirlo, pero el generador nunca lo pone solo.

## Reglas que aplica
- La cena no repite el grupo de lo que comieron en el cole (pescado, legumbre, pasta…) ni el de la comida en familia.
- No repite un plato en 7 días (configurable); sopas y cremas pueden repetir de una semana a otra.
- Equilibrio semanal de los niños: legumbre 3–4, pescado 3–4, huevo 2–3, pollo 2–3, carne 1–3…
- Padres: hidrato a diario, legumbre el sábado con la familia y una ración congelada para el martes siguiente,
  2 sopas y 2 cremas de primero en la cena (tanda del lunes).
- Fijos: hamburguesa el viernes por la noche y un plato de pasta el domingo a mediodía (se cambian en Ajustes).
- Cenas entre semana rápidas o normales; las elaboradas, el fin de semana.

## Sincronizar con Rubén y con el Panel Familiar
`config.js` usa el mismo proyecto de Firebase que el Panel Familiar (datos en `hogar/comidas`).
Mientras ponga `PEGA_AQUI…`, todo se guarda solo en el móvil.

## Archivos
`index.html` (la app), `config.js`, `manifest.json` (sustituye al antiguo `manifest`, que no se encontraba),
`sw.js` (versión v15). Mantén tus `icon-192.png` e `icon-512.png`.
