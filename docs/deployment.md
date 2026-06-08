# Guía de Despliegue — Táchira Noticias

## Opción 1: Vercel (Recomendado)

La forma más fácil de desplegar una app Next.js.

### Pasos

1. **Subir a GitHub**
```bash
git init
git add .
git commit -m "Initial commit: Táchira Noticias MVP"
git branch -M main
git remote add origin https://github.com/tu-usuario/tachira-noticias.git
git push -u origin main
```

2. **Conectar con Vercel**
   - Ir a [vercel.com](https://vercel.com)
   - Importar el repositorio de GitHub
   - Configurar variables de entorno:
     - `OPENAI_API_KEY` (opcional)
     - `DATABASE_URL` (opcional)
     - `NEXT_PUBLIC_SITE_URL` (tu dominio)

3. **Desplegar**
   - Vercel detectará Next.js automáticamente
   - Cada push a `main` desplegará automáticamente

### Dominio personalizado
- En Vercel Dashboard → Settings → Domains
- Agregar tu dominio y configurar DNS

---

## Opción 2: Railway

Ideal si necesitas base de datos PostgreSQL incluida.

### Pasos

1. Ir a [railway.app](https://railway.app)
2. Crear nuevo proyecto desde GitHub
3. Agregar servicio PostgreSQL
4. Configurar variables de entorno
5. Railway desplegará automáticamente

---

## Opción 3: VPS (DigitalOcean, Hetzner, etc.)

Para control total del servidor.

### Requisitos
- Node.js 18+
- PM2 o similar
- Nginx como reverse proxy
- SSL con Let's Encrypt

### Pasos

```bash
# En el servidor
git clone https://github.com/tu-usuario/tachira-noticias.git
cd tachira-noticias
npm install
npm run build

# Producción con PM2
npm install -g pm2
pm2 start npm --name "tachira-noticias" -- start
pm2 save
pm2 startup
```

### Nginx config

```nginx
server {
    listen 80;
    server_name tu-dominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### SSL con Certbot

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d tu-dominio.com
```

---

## Base de datos (Producción)

Cuando estés listo para conectar PostgreSQL:

```bash
# Configurar DATABASE_URL en .env
DATABASE_URL="postgresql://user:password@host:5432/tachira_noticias"

# Ejecutar migraciones
npx prisma migrate deploy

# Poblar datos iniciales
npx prisma db seed
```

## Checklist pre-despliegue

- [ ] Variables de entorno configuradas
- [ ] `NEXT_PUBLIC_SITE_URL` apuntando al dominio real
- [ ] Build sin errores: `npm run build`
- [ ] Favicon y metadata actualizados
- [ ] `.env.example` actualizado
- [ ] `.gitignore` incluye `.env.local`
