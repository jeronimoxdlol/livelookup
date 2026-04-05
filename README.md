# Discord Lookup

Proyecto preparado para funcionar:

- En local con `node server.js`
- En Vercel con funciones serverless en `api/`

## Variables de entorno

Necesitas configurar:

```env
TOKEN=tu_bot_token_de_discord
```

## Desarrollo local

```bash
npm install
npm run dev
```

Abre:

```text
http://localhost:3000
```

## Deploy en Vercel

1. Sube este proyecto a GitHub.
2. Importa el repositorio en Vercel.
3. En Settings > Environment Variables agrega:

```text
TOKEN
```

4. Haz deploy.

La web publica cargara desde `public/` y la API respondera desde:

```text
/api/user/:id
```
