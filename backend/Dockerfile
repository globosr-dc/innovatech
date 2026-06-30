# --- Etapa 1: Construccion (Build) ---
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev

# --- Etapa 2: Ejecucion (Run) ---
FROM node:20-alpine
WORKDIR /app

# Copiar desde la etapa anterior solo lo necesario
COPY --from=builder /app/node_modules ./node_modules
COPY . .

# Aplicar minimo privilegio usando el usuario seguro de Node
USER node

EXPOSE 3000

CMD ["node", "app.js"]