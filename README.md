# scAIe - Chat Inteligente con Chatwoot

Sistema de chat con gating de usuarios integrado con Chatwoot, dockerizado y expuesto mediante Cloudflare Tunnel.

## 🚀 Características

- ✅ Chat con gating obligatorio (modal de identificación)
- ✅ Integración completa con Chatwoot
- ✅ Polling automático de mensajes (cada 3 segundos)
- ✅ Credenciales hardcodeadas para prototipado rápido
- ✅ Docker Compose con app + Cloudflare Tunnel
- ✅ Frontend React moderno con diseño oscuro
- ✅ Backend Express con proxy a Chatwoot

## 📋 Requisitos

- Docker y Docker Compose
- Node.js 20+ (para desarrollo local)

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────┐
│  Cloudflare Tunnel                      │
│  inicio.scaie.com.mx                    │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│  Docker Container: app (port 3003)      │
│  ┌─────────────────────────────────┐   │
│  │  Frontend (React + Vite)        │   │
│  │  - Chat UI                      │   │
│  │  - Modal de identificación      │   │
│  │  - Polling de mensajes          │   │
│  └─────────────────────────────────┘   │
│  ┌─────────────────────────────────┐   │
│  │  Backend (Express)              │   │
│  │  - POST /api/identify           │   │
│  │  - GET/POST /api/widget/*       │   │
│  │  - Proxy a Chatwoot             │   │
│  └─────────────────────────────────┘   │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│  Chatwoot API                           │
│  (use your own Chatwoot instance via `CHATWOOT_BASE_URL`)                  │
└─────────────────────────────────────────┘
```

## 🔧 Credenciales Hardcodeadas

**Backend (`backend/index.js`):**
Use environment variables (set them in `.env` or your hosting provider):
```env
CHATWOOT_BASE_URL=https://chatwoot.example.com
CHATWOOT_API_KEY=<your_api_key>
CHATWOOT_ACCOUNT_ID=1
CHATWOOT_INBOX_ID=<your_inbox_id>
CHATWOOT_IDENTITY_VALIDATION_KEY=<your_hmac_key>
```

**Frontend (`src/App.jsx`):**
```javascript
const CHATWOOT_BASE_URL = process.env.CHATWOOT_BASE_URL || 'https://chatwoot.example.com'
const WEBSITE_TOKEN = process.env.CHATWOOT_WEBSITE_TOKEN || 'changeme'
```

**Cloudflare Tunnel (`docker-compose.yml`):**
Set `CLOUDFLARE_TUNNEL_TOKEN` in `.env` (or your CI/CD secret storage) and reference it in `docker-compose.yml`:
```yaml
command: tunnel run --token ${CLOUDFLARE_TUNNEL_TOKEN}
```

## 🚀 Uso Rápido

### Opción 1: Docker (Recomendado)

```bash
# Construir imágenes
npm run docker:build

# Iniciar servicios
npm run docker:start

# Comandos útiles para despliegue local y verificación
```bash
# Construir y desplegar (usa .env)
npm run deploy:local

# Ver logs
npm run docker:logs

# Verificar despliegue (health + identify + conversation)
npm run deploy:check
```

# Ver logs
docker-compose logs -f

# Detener servicios
npm run docker:stop
```

### Opción 2: Desarrollo Local

```bash
# Terminal 1: Backend
cd backend
npm install
npm start

# Terminal 2: Frontend
npm install
npm run dev
```

## 📡 Endpoints

### Backend API

- `GET /api/health` - Health check
- `POST /api/identify` - Identificar usuario
  ```json
  {
    "name": "Juan Pérez",
    "phone": "5512345678",
    "acceptedTerms": true
  }
  ```
- `GET /api/widget/*` - Proxy a Chatwoot Widget API
- `POST /api/widget/conversations` - Crear conversación y enviar mensaje

## 🔄 Flujo de Usuario

1. Usuario visita `inicio.scaie.com.mx`
2. Chat está bloqueado (textarea disabled)
3. Usuario intenta enviar mensaje → **Modal de identificación**
4. Usuario llena nombre (obligatorio) y teléfono (opcional)
5. Acepta términos y condiciones
6. Click en "Comenzar Chat"
7. Backend genera `identifier_hash` (HMAC SHA-256)
8. Se guarda en localStorage
9. Chat se desbloquea
10. Usuario envía mensajes → Backend proxy a Chatwoot
11. Polling cada 3 segundos para nuevos mensajes

## 🎨 Características del Frontend

- **Diseño moderno oscuro** con gradientes
- **Animaciones suaves** en mensajes y botones
- **Responsive** para móvil y desktop
- **Sugerencias de mensajes** para inicio rápido
- **Persistencia** de identificación en localStorage
- **Polling automático** de respuestas de Chatwoot

## 🐳 Docker

### Servicios

1. **app**: Aplicación web (React + Express)
   - Puerto: 3003
   - Build: Multi-stage con npm install + build

2. **tunnel**: Cloudflare Tunnel
   - Expone app en `inicio.scaie.com.mx`
   - Token hardcodeado

### Comandos Docker

```bash
# Build
docker-compose build

# Start
docker-compose up -d

# Logs
docker-compose logs -f app
docker-compose logs -f tunnel

# Stop
docker-compose down

# Rebuild
docker-compose up -d --build
```

## 📝 Scripts Disponibles

```json
{
  "dev": "vite",                          // Dev server (puerto 3000)
  "build": "vite build",                  // Build producción
  "preview": "vite preview",              // Preview build
  "docker:build": "./scripts/docker-build.sh",
  "docker:start": "./scripts/docker-start.sh",
  "docker:stop": "./scripts/docker-stop.sh",
  "start:prod": "./scripts/build-and-run.sh"
}
```

## 🔒 CORS

Orígenes permitidos:
- `https://inicio.scaie.com.mx`
- `https://www.inicio.scaie.com.mx`
- `http://localhost:3003`
- `http://localhost:3000`

## 🧪 Testing

```bash
# E2E con Playwright
npx playwright test

# Test específico
npx playwright test tests/chat-gating.spec.ts
```

CI / GH Actions
-----------------
To run E2E tests using the Cloudflare tunnel in GitHub Actions, add the following secrets to your repository settings:

- `CHATWOOT_BASE_URL`
- `CHATWOOT_API_KEY`
- `CHATWOOT_ACCOUNT_ID`
- `CHATWOOT_INBOX_ID`
- `CHATWOOT_IDENTITY_VALIDATION_KEY`
- `CLOUDFLARE_TUNNEL_TOKEN`

Once those are set, the provided `e2e.yml` workflow will build your container images, create `.env` from secrets, start the app and tunnel, then run Playwright tests against `https://inicio.scaie.com.mx`.

## 📦 Estructura del Proyecto

```
trump/
├── backend/
│   ├── index.js              # Servidor Express
│   └── package.json
├── src/
│   ├── App.jsx               # Componente principal
│   ├── App.css               # Estilos del chat
│   ├── main.jsx              # Entry point React
│   └── index.css             # Estilos globales
├── scripts/
│   ├── docker-build.sh
│   ├── docker-start.sh
│   ├── docker-stop.sh
│   └── build-and-run.sh
├── tests/
│   └── chat-gating.spec.ts   # Tests E2E
├── Dockerfile
├── docker-compose.yml
├── vite.config.js
├── index.html
└── package.json
```

## 🌐 URLs

- **Local**: http://localhost:3003
- **Producción**: https://inicio.scaie.com.mx
- **Chatwoot**: https://chatwoot.example.com (set via `.env`)

## 🚨 Notas Importantes

⚠️ **Este código usa credenciales hardcodeadas para prototipado rápido.**
- NO usar en producción sin cambiar a variables de entorno
- Las credenciales están expuestas en el código fuente
- Ideal para desarrollo y demos rápidas

## 📄 Licencia

Proyecto interno - scAIe
