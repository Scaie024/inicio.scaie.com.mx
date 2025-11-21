# scAIe - Chat con Chatwoot

Sistema de chat web con integración completa a Chatwoot.

## 🚀 Inicio Rápido

```bash
# 1. Configurar variables de entorno
cp backend/.env.example backend/.env
# Edita backend/.env con tus credenciales de Chatwoot

# 2. Construir y ejecutar
docker-compose up -d

# 3. Acceder
http://localhost:3003
```

## 📋 Requisitos

- Docker y Docker Compose
- Cuenta de Chatwoot con API Channel

## ✅ Funcionalidades

- Identificación automática de usuarios
- Envío y recepción de mensajes
- Polling cada 3 segundos
- Reutilización de conversaciones
- Webhook para notificaciones

## 📖 Documentación Completa

Ver [README.md](README.md) para documentación detallada.

## 🔧 Configuración

Edita `backend/.env` con tus credenciales:

```env
CHATWOOT_BASE_URL=https://chatwoot.scaie.com.mx
CHATWOOT_API_KEY=tu_api_key
CHATWOOT_INBOX_ID=3
CHATWOOT_INBOX_IDENTIFIER=tu_identifier
CHATWOOT_IDENTITY_VALIDATION_KEY=tu_key
```

## 🐳 Docker

```bash
# Build
docker-compose build

# Start
docker-compose up -d

# Logs
docker-compose logs -f app

# Stop
docker-compose down
```

## 📡 API

- `POST /api/identify` - Identificar usuario
- `POST /api/chat/message` - Enviar mensaje
- `GET /api/chat/conversations/:id/messages` - Obtener mensajes
- `POST /chatwoot/webhook` - Webhook de Chatwoot

## 🎯 Arquitectura

```
Frontend (React) → Backend (Express) → Chatwoot API
                ↓
         Polling cada 3s
```

---

**scAIe** - Chat Inteligente
