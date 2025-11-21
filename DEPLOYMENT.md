# 🚀 scAIe Deployment Guide

Guía completa para deployar scAIe Chat en cualquier entorno: local, VPS, cloud providers, con o sin Cloudflare Tunnel.

---

## 📋 Pre-requisitos

### Requisitos Mínimos:
- Docker 20.10+ y Docker Compose
- 1GB RAM mínimo (2GB recomendado)
- 1 CPU core (2+ recomendado)
- 500MB espacio en disco

### Configuración Requerida:
- Instancia de Chatwoot funcionando
- API Key de Chatwoot
- Inbox ID configurado en Chatwoot

---

## ⚡ Quick Start (Método Más Rápido)

### 1. Clonar y Configurar

```bash
cd /tu/directorio/proyecto

# Copiar ejemplo de variables
cp backend/.env.example backend/.env

# Editar con tus credenciales
nano backend/.env
```

### 2. Configurar Variables Mínimas

Edita `backend/.env` con estos campos **obligatorios**:

```env
CHATWOOT_BASE_URL=https://tu-chatwoot.com
CHATWOOT_API_KEY=tu_api_key_aqui
CHATWOOT_ACCOUNT_ID=1
CHATWOOT_INBOX_ID=3
```

### 3. Validar y Deployar

```bash
# Validar configuración
bash scripts/validate-env.sh

# Deploy automático
bash scripts/deploy-anywhere.sh
```

✅ ¡Listo! Tu app está corriendo en `http://localhost:3003`

---

## 🎯 Escenarios de Deployment

### Escenario 1: Desarrollo Local

**Ideal para:** Testing, desarrollo, demo

```bash
# Build y correr
docker-compose up -d

# Ver logs
docker logs -f scaie-chat

# Detener
docker-compose down
```

**Acceso:** `http://localhost:3003`

---

### Escenario 2: VPS con IP Pública

**Ideal para:** DigitalOcean, Linode, AWS EC2, etc.

#### Opción A: Deployment Directo

```bash
# En tu VPS
git clone tu-repo
cd scaie-chat

# Configurar .env
cp backend/.env.example backend/.env
nano backend/.env

# Deploy
bash scripts/deploy-anywhere.sh
```

**Acceso:** `http://TU_IP:3003`

⚠️ **Nota:** Puerto 3003 debe estar abierto en firewall.

#### Opción B: Con Nginx Reverse Proxy

**1. Deploy la app:**
```bash
bash scripts/deploy-anywhere.sh
```

**2. Configurar Nginx:**

```nginx
server {
    listen 80;
    server_name tu-dominio.com;

    location / {
        proxy_pass http://localhost:3003;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

**3. Habilitar y recargar:**
```bash
sudo ln -s /etc/nginx/sites-available/scaie /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

**4. SSL con Certbot (recomendado):**
```bash
sudo certbot --nginx -d tu-dominio.com
```

**Acceso:** `https://tu-dominio.com`

---

### Escenario 3: Con Cloudflare Tunnel

**Ideal para:** Exponer app sin IP pública, seguridad adicional, CDN global

**1. Obtener Token de Cloudflare:**
- Ir a https://dash.cloudflare.com
- Zero Trust → Tunnels → Create a tunnel
- Copiar el token

**2. Configurar .env:**
```env
CLOUDFLARE_TUNNEL_TOKEN=tu_token_largo_aqui
BASE_URL=https://tu-subdominio.tudominio.com
```

**3. Deploy con Tunnel:**
```bash
# Usará docker-compose.tunnel.yml automáticamente
bash scripts/deploy-anywhere.sh
```

**Acceso:** `https://tu-subdominio.tudominio.com`

✅ **Ventajas:**
- SSL automático
- No necesitas IP pública
- Protección DDoS de Cloudflare
- CDN global

---

### Escenario 4: Cloud Providers

#### AWS EC2

```bash
# Conectar a EC2
ssh -i tu-key.pem ubuntu@ec2-ip

# Instalar Docker
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker ubuntu

# Clonar y deploy
git clone tu-repo
cd scaie-chat
cp backend/.env.example backend/.env
nano backend/.env
bash scripts/deploy-anywhere.sh
```

**Security Group:** Abrir puerto 3003 (o usar nginx en puerto 80/443)

#### DigitalOcean Droplet

```bash
# Crear droplet con Docker pre-instalado
# O instalar manualmente

# Deploy
git clone tu-repo
cd scaie-chat
bash scripts/deploy-anywhere.sh
```

**Firewall:** Configurar en panel de DO

#### Google Cloud Run

```bash
# Build imagen
docker build -t gcr.io/tu-proyecto/scaie-chat .

# Push a registry
docker push gcr.io/tu-proyecto/scaie-chat

# Deploy
gcloud run deploy scaie-chat \
  --image gcr.io/tu-proyecto/scaie-chat \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars="$(cat backend/.env | grep -v '^#' | xargs)"
```

#### Render.com / Railway.app

1. Conectar repositorio GitHub
2. Configurar variables de entorno en dashboard
3. Deployment automático desde `main` branch

**Ejemplo railway.toml:**
```toml
[build]
builder = "dockerfile"
dockerfilePath = "Dockerfile"

[deploy]
startCommand = "node index.js"
healthcheckPath = "/api/health"
healthcheckTimeout = 300
```

---

## 🔧 Configuración Avanzada

### Variables de Entorno Completas

```env
# === Backend Server ===
PORT=3003
NODE_ENV=production

# === Chatwoot (Obligatorio) ===
CHATWOOT_BASE_URL=https://chatwoot.scaie.com.mx
CHATWOOT_API_KEY=tu_api_key
CHATWOOT_ACCOUNT_ID=1
CHATWOOT_INBOX_ID=3
CHATWOOT_INBOX_IDENTIFIER=inbox_identifier
CHATWOOT_IDENTITY_VALIDATION_KEY=random_256_bit_key

# === Security / CORS ===
ALLOWED_ORIGINS=https://tu-dominio.com,https://www.tu-dominio.com

# === Cloudflare Tunnel (Opcional) ===
CLOUDFLARE_TUNNEL_TOKEN=tu_token_aqui

# === Base URL ===
BASE_URL=https://tu-dominio.com
```

### Generar Clave de Validación

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Puerto Personalizado

```bash
# En .env
PORT=8080

# Rebuild
docker-compose down
docker-compose build
docker-compose up -d
```

---

## 🧪 Verificación Post-Deployment

### 1. Health Check

```bash
curl http://localhost:3003/api/health
# Respuesta esperada: {"status":"ok","mode":"API_CHANNEL","inbox":"3"}
```

### 2. Test Completo

```bash
bash scripts/check-deploy.sh
```

Esto verifica:
- ✅ Health check
- ✅ Identificación de usuario
- ✅ Creación de conversación
- ✅ Envío de mensaje

### 3. Verificación Manual

1. Abrir en navegador: `http://tu-dominio:3003`
2. Click en textarea de chat
3. Completar identificación
4. Enviar mensaje de prueba
5. Verificar respuesta en Chatwoot

---

## 📊 Monitoreo y Logs

### Ver Logs en Tiempo Real

```bash
docker logs -f scaie-chat
```

### Ver Últimas 100 Líneas

```bash
docker logs --tail 100 scaie-chat
```

### Estado de Contenedores

```bash
docker ps
docker inspect scaie-chat
```

### Health Status

```bash
docker inspect scaie-chat --format='{{.State.Health.Status}}'
```

---

## 🔄 Actualización y Mantenimiento

### Update a Nueva Versión

```bash
# Detener app
docker-compose down

# Pull cambios
git pull origin main

# Rebuild con cambios
bash scripts/deploy-anywhere.sh
```

### Rollback

```bash
# Revertir código
git checkout HEAD~1

# Rebuild
docker-compose down
docker-compose build
docker-compose up -d
```

### Backup de Base de Datos

```bash
# SQLite session database
docker cp scaie-chat:/app/session.db ./backup-session-$(date +%Y%m%d).db
```

---

## 🐛 Troubleshooting

### ContainerUnhealthy

**Síntoma:** Container se marca como unhealthy

**Solución:**
```bash
# Ver logs
docker logs scaie-chat

# Verificar .env
bash scripts/validate-env.sh

# Rebuild
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

### Puerto en Uso

**Síntoma:** `Error: bind: address already in use`

**Solución:**
```bash
# Encontrar proceso
lsof -i :3003

# Matar proceso o cambiar puerto en .env
kill -9 PID
```

### Chatwoot Connection Failed

**Síntoma:** `Error connecting to Chatwoot`

**Verificar:**
1. ` CHATWOOT_BASE_URL` es accesible
2. `CHATWOOT_API_KEY` es válido
3. `CHATWOOT_INBOX_ID` existe

```bash
# Test manual
curl -H "api_access_token: TU_API_KEY" \
  https://tu-chatwoot.com/api/v1/profile
```

### Module Not Found

**Síntoma:** `Cannot find module 'xxx'`

**Solución:**
```bash
# Rebuild sin cache
docker-compose build --no-cache
docker-compose up -d
```

---

## ⚙️ Comandos Útiles

```bash
# Reiniciar app
docker-compose restart app

# Ver uso de recursos
docker stats scaie-chat

# Entrar al container
docker exec -it scaie-chat sh

# Limpiar todo
docker-compose down -v
docker system prune -a

# Rebuild forzado
docker-compose build --no-cache --pull
```

---

## 🔒 Seguridad

### Mejores Prácticas:

1. **Nunca commitear `.env`** - Usar `.env.example`
2. **Usar HTTPS** - Sempre con reverse proxy o tunnel
3. **Firewall** - Solo exponer puertos necesarios
4. **Actualizar** - Mantener Docker y dependencias actualizadas
5. **Monitoring** - Implementar logs y alertas

### Hardening Adicional:

```bash
# Limitar recursos
docker update --memory=512m --cpus=0.5 scaie-chat

# Network isolation
# Ya implementado en docker-compose.yml
```

---

## 📚 Recursos Adicionales

- [Docker Documentation](https://docs.docker.com)
- [Nginx Reverse Proxy Guide](https://nginx.org/en/docs/)
- [Cloudflare Tunnel Docs](https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/)
- [Chatwoot API Docs](https://www.chatwoot.com/docs/product/channels/api/channel)

---

**Última actualización:** 2025-11-21  
**Mantenido por:** scAIe Team
