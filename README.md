<img width="1920" height="2013" alt="image" src="https://github.com/user-attachments/assets/6956b58a-1030-4438-beaf-af0d96553420" />


## Manejo de rutas SPA y solución al error 404 al recargar (`F5`)

### ¿Por qué ocurría el error 404 al presionar `F5`?

Cuando navego dentro de mi portafolio haciendo clic en los botones o enlaces del menú (como **Login** o **Registro**), **React Router** cambia la ruta directamente en el navegador mediante JavaScript, sin pedirle una página nueva al servidor.

En cambio, cuando ya estoy dentro de una ruta como `/register` y presiono **`F5`**, el navegador reinicia la página y solicita directamente al servidor un archivo o carpeta física con ese nombre. Como mi aplicación en React es una **SPA** (*Single Page Application*) y al compilarse en la carpeta `dist` solo existe un único archivo HTML real (`index.html`), el servidor no encuentra ninguna carpeta llamada `/register` y responde con un error **`404 Not Found`**.

---

### Solución en Netlify (`_redirects`)

Para evitar este fallo en Netlify, creé un archivo sin extensión llamado `_redirects` dentro de la carpeta `public/` (de modo que al ejecutar `npm run build` se copie automáticamente dentro de `dist/`) con la siguiente instrucción:

```text
/* /index.html 200
```

* **`/*`:** Comodín que atrapa cualquier ruta que el usuario solicite o recargue.
* **`/index.html`:** Ordena a Netlify devolver siempre el archivo principal de la aplicación.
* **`200`:** Código de estado HTTP que entrega `index.html` por debajo sin borrar ni modificar la URL en la barra de direcciones; así, cuando React termina de cargar, **React Router** lee que la ruta sigue siendo `/register` y muestra la vista correcta.

---

### Solución en Vercel (`vercel.json`)

Como Vercel no reconoce el archivo `_redirects` de Netlify, configuré su propio archivo `vercel.json` utilizando la propiedad `"rewrites"` para lograr el mismo comportamiento:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

* **`"source": "/(.*)"`:** Captura cualquier ruta solicitada después del dominio.
* **`"destination": "/index.html"`:** Redirige internamente la petición hacia `index.html` sin alterar la URL visible en el navegador.
* **Ubicación del archivo:** Si despliego el proyecto conectándolo desde GitHub, `vercel.json` va en la **raíz del proyecto**; si subo únicamente la carpeta compilada `dist`, lo coloco dentro de **`public/`** para que quede incluido dentro de `dist/`.

De esta forma, tanto en Netlify como en Vercel, al presionar **`F5`** siempre carga mi aplicación y **React Router** se encarga de mostrar la página correspondiente o mi vista personalizada de error `404`.
