# Mis noticias: cómo ponerla online (gratis)

1. Creá una cuenta en github.com.
2. "New repository" -> nombre `mis-noticias` -> **Public** -> Create.
3. En "uploading an existing file", arrastrá `actualizar.py`, `fuentes.json`, `LEEME.md` y la carpeta `sitio`. Commit.
4. **Settings -> Pages -> Source: GitHub Actions**.
5. "Add file -> Create new file". De nombre escribí `.github/workflows/actualizar.yml`,
   pegá el contenido de ese archivo (está en el zip, en una carpeta oculta, y también suelto) y hacé Commit.
6. Pestaña **Actions** -> "Actualizar noticias". Si no arrancó solo: "Run workflow".
7. Tu página: `https://TU-USUARIO.github.io/mis-noticias/`
   En el celular: menú del navegador -> "Agregar a pantalla de inicio".

## Activar el análisis con IA (opcional)
1. Entrá a aistudio.google.com y creá una API key **sin cargar tarjeta ni activar facturación**.
2. En GitHub: Settings -> Secrets and variables -> Actions -> New repository secret.
   Nombre `GEMINI_API_KEY`, valor: tu clave. No la pegues en ningún archivo ni en un chat.
3. Se genera a partir de las 8 y de las 18. El nivel gratuito tiene límites y Google puede usar
   lo que se le envía (acá son solo titulares públicos).
Si el modelo deja de existir, creá una variable `GEMINI_MODEL` (pestaña Variables) con otro.

## Cambiar fuentes
Editá `fuentes.json`: podés sumar un RSS (`url`) o un tema (`buscar`).

## Para tener en cuenta
- La página y el repositorio son públicos: cualquiera con la dirección puede verlos.
- GitHub puede atrasar las actualizaciones programadas.
- Abajo de la página figuran las fuentes que no respondieron.
