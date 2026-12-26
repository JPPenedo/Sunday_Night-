# Sunday Night · 6

Proyecto de Cloudflare Pages **sundaynightjp**. La variable **DB** de producción sigue enlazada con la base D1 existente. No se reemplaza la base ni se borran partidas al publicar.

## Publicación continua

El flujo de GitHub Actions se encuentra en `.github/workflows/sunday-night.yml`. Deja los archivos en la raíz del repositorio y conserva su README. Se ejecuta en la rama predeterminada main o master y permite volver a ejecutarlo desde Actions. Una ejecución en otra rama no publica.

1. En Cloudflare crea un token de API personalizado con el permiso Account → Cloudflare Pages → Edit y restringe el recurso a la cuenta del proyecto. El token tiene acceso a Pages dentro de esa cuenta. No hace falta habilitar D1 ni cambiar el DNS.
2. En GitHub abre Settings → Secrets and variables → Actions. Crea los secretos CLOUDFLARE_ACCOUNT_ID y CLOUDFLARE_API_TOKEN, cada uno con el valor correspondiente. Nunca pegues estos valores en el código, los registros o el chat. Solo da acceso de escritura al repositorio a personas de confianza.
3. En Actions elige Sunday Night → Run workflow. Cuando se guarde un cambio en la rama principal, se ejecutarán las pruebas y, si pasan, se publicará la carpeta dist en el proyecto existente. El último paso comprueba que la página y el historial respondan.

[Guía de Cloudflare](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/)

## Mantenimiento

En Node 24, `node test.mjs` compila la página y el worker, revisa el catálogo, ejecuta partidas privadas y comprueba la base en memoria. `node dev.mjs` sirve el resultado localmente en http://127.0.0.1:4897. El servidor de prueba no se publica. Para editar una asociación, modifica la entrada correspondiente en pistas.json. El generador comparte el catálogo entre el juego local, la versión sin conexión y las salas.

El ZIP para carga directa contiene únicamente los archivos de dist, sin la carpeta contenedora. No subas a Pages el ZIP del repositorio.
