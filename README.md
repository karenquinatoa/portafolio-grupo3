<img width="1920" height="2013" alt="image" src="https://github.com/user-attachments/assets/6956b58a-1030-4438-beaf-af0d96553420" />


¿Por qué me salía el error 404 al presionar F5?
Cuando navego dentro de mi portafolio haciendo clic en los botones o enlaces del menú, como Login o Registro, React Router cambia la ruta directamente en el navegador usando JavaScript, sin pedirle una página nueva al servidor. En cambio, cuando ya estoy dentro de una ruta como /register y presiono F5, el navegador reinicia todo y le pide directamente al servidor un archivo o carpeta física con ese nombre. Como mi aplicación en React es una SPA (Single Page Application) y al compilarse en la carpeta dist solo existe un único archivo HTML real (index.html), el servidor no encuentra ninguna carpeta llamada /register y por eso lanza un error 404 Not Found.
¿Cómo lo solucioné en Netlify?
Para evitar ese fallo en Netlify, creé un archivo sin extensión llamado _redirects dentro de la carpeta public (para que al ejecutar el build se copie automáticamente dentro de dist) con la instrucción:
/* /index.html 200
Con el comodín /* atrapo cualquier ruta que el usuario pida o recargue y le ordeno a Netlify que siempre devuelva mi index.html. El código 200 es lo más importante, porque entrega el archivo principal por debajo sin borrar ni cambiar la URL de la barra de direcciones; así, cuando React termina de cargar, React Router lee que la ruta sigue siendo /register y muestra la vista correcta.
¿Cómo lo solucioné en Vercel?
Como Vercel no reconoce el archivo _redirects de Netlify, configuré su propio archivo llamado vercel.json usando la propiedad "rewrites" para hacer exactamente lo mismo:
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
Aquí capturo cualquier ruta con "source": "/(.*)" y la redirijo internamente hacia "destination": "/index.html" sin alterar la URL visible. Si despliego el proyecto conectándolo desde GitHub, este archivo va en la raíz del proyecto; si subo únicamente la carpeta compilada dist, lo coloco dentro de public para que quede incluido dentro de dist. De esta forma, tanto en Netlify como en Vercel, al presionar F5 siempre carga mi aplicación y React Router se encarga de mostrar la página correspondiente o mi vista personalizada de error 404.
