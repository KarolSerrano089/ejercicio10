# Ejercicio 10 · Gestión de videojuegos (Template-Driven + JSON Server)

Proyecto Angular 19 sobre tu repositorio `projecto-games`. Se conserva el catálogo anterior (búsqueda, filtros, paginación) y se añade el formulario del enunciado.

## Cómo ejecutarlo
```bash
npm install
npm run api      # JSON Server 0.17.4 en http://localhost:3000/games  (terminal 1)
npm start        # Angular en http://localhost:4200                    (terminal 2)
```

## Qué se ha hecho (apartados del PDF)
| Apartado | Dónde |
|---|---|
| 4 · db.json con `stock` (4 juegos) y script `api` | `db.json`, `package.json` |
| 5 · modelo `Game` (`id?`, `stock`) | `src/app/models/game.ts` |
| 6 · `FormsModule` en `imports` | `src/app/app.component.ts` |
| 7 · modelo del formulario `game` | `app.component.ts` |
| 8–19 · `ngForm`, `[(ngModel)]`, `name`, validadores y mensajes | `app.component.html` |
| 20 · `[class.invalid-control]` / `[class.valid-control]` | `app.component.html` + `.css` |
| 21 · indicador global | `app.component.html` |
| 22, 34 · botón reactivo Crear / Actualizar | `app.component.html` |
| 23, 27, 31, 33 · `ngSubmit` → `saveGame` → POST o PUT | `app.component.ts` |
| 26, 32 · `createGame` (POST) y `updateGame` (PUT) | `src/app/services/game.service.ts` |
| 28, 35 · `resetForm()` y Cancelar | `app.component.ts` |
| 29 · Editar | `app.component.ts` / `.html` |
| 37 · bloque didáctico `<pre>` | `app.component.html` (se puede borrar) |

No se usa `ReactiveFormsModule`, `FormControl`, `FormGroup`, `FormBuilder` ni `Validators`.

## Decisiones que conviene saber
- **db.json:** es el del enunciado (4 juegos con `stock`). Sustituye al de 15 juegos sin `stock` de tu repo.
- **Mensajes no dados en el PDF:** para plataforma y para stock he escrito el texto siguiendo el patrón de los demás («Debes seleccionar una plataforma.», «El stock es obligatorio.», «El stock no puede ser negativo.», «El stock no puede superar 999.»). Lo mismo con el máximo del título y del precio.
- **Colores:** el CSS del enunciado es `border: 2px solid;`; he añadido color rojo (inválido) y verde (válido) para que se vea.
- **`resetForm({...valores iniciales})`:** con `resetForm()` sin argumentos los campos del modelo quedan en `null`; pasándole los valores iniciales el formulario vuelve a `''`/`0`, `pristine` y `untouched`.

## Pruebas obligatorias (todas verificadas en un navegador real)
1. Formulario inicial: pristine, untouched, inválido y sin mensajes. ✔
2. `AB` → «El título debe tener al menos 3 caracteres.» ✔
3. `Arena` → el mensaje desaparece sin enviar. ✔
4. Precio `-3` → `price.invalid`, `gameForm.invalid`, botón deshabilitado. ✔
5. Precio `19.99` → el error desaparece. ✔
6. Todo válido → «Formulario preparado para guardar» y botón habilitado. ✔
7. Alta: `POST /games` (F12 → Network → Fetch/XHR). ✔
8. Edición: precio `-4` inválido y botón deshabilitado; con `29.99` se habilita y se hace `PUT /games/4`. ✔
