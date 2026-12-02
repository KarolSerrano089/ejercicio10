# Cuestiones finales · Ejercicio 10

1. **¿Qué proporciona `FormsModule`?** Las directivas de los formularios Template-Driven: `ngModel`, `ngForm`, `ngModelGroup` y los validadores declarativos (`required`, `minlength`, `min`…) como directivas.
2. **¿Qué función tiene `[(ngModel)]`?** Es el two-way data binding: combina `[ngModel]` (modelo → vista) y `(ngModelChange)` (vista → modelo), y además crea el control que guarda el estado y los errores.
3. **¿Por qué es necesario `name`?** Porque `ngForm` registra cada `ngModel` dentro del formulario usando su `name` como clave. Sin `name`, Angular lanza un error.
4. **¿Qué representa `#gameForm="ngForm"`?** Una referencia a la directiva `NgForm`: el estado global del formulario (`valid`, `invalid`, `dirty`, `touched`…) y métodos como `resetForm()`.
5. **¿Qué representa `#title="ngModel"`?** Una referencia al `NgModel` de ese campo: su estado (`valid`, `dirty`, `touched`) y su objeto `errors`.
6. **`valid` frente a `invalid`:** `valid` es que cumple todas las reglas; `invalid`, que incumple al menos una.
7. **`pristine` frente a `dirty`:** `pristine` es que el usuario no ha cambiado el valor; `dirty`, que sí lo ha cambiado.
8. **`untouched` frente a `touched`:** `untouched` es que el usuario aún no ha entrado y salido del campo; `touched`, que ya lo ha abandonado.
9. **¿Qué información contiene `errors`?** Un objeto con una clave por cada regla incumplida (`required`, `minlength`, `min`, `max`…) y datos de la regla; es `null` si no hay errores.
10. **¿Por qué `invalid && (dirty || touched)`?** Para no mostrar errores en un formulario recién abierto: solo aparecen cuando el usuario ya ha interactuado con el campo.
11. **¿Por qué los mensajes desaparecen al corregir?** Porque Angular recalcula `errors` en cada cambio y el `@if` se vuelve a evaluar.
12. **¿Por qué el botón se habilita solo?** Porque `[disabled]="gameForm.invalid"` es un binding que se reevalúa cuando cambia el estado del formulario.
13. **Ventaja de `ngSubmit`:** responde al envío del formulario (botón submit, tecla Enter) y no solo al clic de un botón; además se integra con el estado de `ngForm`.
14. **Operación para crear:** `POST`.
15. **Operación para actualizar:** `PUT`.
16. **¿Por qué `gameForm.resetForm()` tras guardar?** Porque vaciar solo el objeto no devuelve los controles a `pristine` y `untouched`; `resetForm()` reinicia valores y estado.
17. **Validación reactiva frente a Reactive Forms:** aquí el estado lo mantiene `ngModel`, los validadores se declaran en el HTML y la plantilla reacciona. En Reactive Forms el modelo (`FormControl`/`FormGroup`) y los `Validators` se declaran explícitamente en TypeScript.
