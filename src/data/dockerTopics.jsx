import CodeBlock from '../components/ui/CodeBlock'
import BearCard from '../components/ui/BearCard'
import LiveDemo from '../components/ui/LiveDemo'

function DkIntro() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-docker-blue">🐳 ¿Qué es Docker?</h2>
      <p className="text-sm text-bear-text-light">Docker empaqueta tu app con TODO lo que necesita (código, dependencias, sistema) en un <span className="text-docker-blue font-bold">contenedor</span> que funciona igual en cualquier máquina.</p>
      <div className="grid lg:grid-cols-2 gap-4">
        <BearCard title="¿Por qué Docker?" icon="🤔" variant="blue">
          <ul className="space-y-1.5 text-xs">
            <li>✅ <strong>"En mi máquina funciona"</strong> → funciona IGUAL en todas</li>
            <li>✅ <strong>Aislamiento</strong> → cada app en su propio contenedor</li>
            <li>✅ <strong>Reproducible</strong> → misma configuración siempre</li>
            <li>✅ <strong>Ligero</strong> → más eficiente que máquinas virtuales</li>
            <li>✅ <strong>Escalable</strong> → levantar 100 copias en segundos</li>
            <li>✅ <strong>Estándar</strong> → toda empresa lo usa</li>
          </ul>
        </BearCard>
        <BearCard title="Conceptos clave" icon="📖" variant="purple">
          <ul className="space-y-1.5 text-xs">
            <li><span className="text-bear-purple-dark font-bold">Imagen</span> — Plantilla de solo lectura. Como un ISO.</li>
            <li><span className="text-bear-purple-dark font-bold">Contenedor</span> — Instancia ejecutándose de una imagen.</li>
            <li><span className="text-bear-purple-dark font-bold">Dockerfile</span> — Receta para construir una imagen.</li>
            <li><span className="text-bear-purple-dark font-bold">Docker Hub</span> — "GitHub" de imágenes Docker.</li>
            <li><span className="text-bear-purple-dark font-bold">Volume</span> — Datos persistentes fuera del contenedor.</li>
            <li><span className="text-bear-purple-dark font-bold">Compose</span> — Orquestar múltiples contenedores.</li>
          </ul>
        </BearCard>
      </div>
    </div>
  )
}

function DkInstall() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-docker-blue">🚀 Instalación</h2>
      <div className="grid lg:grid-cols-2 gap-4">
        <CodeBlock title="Instalar Docker" language="bash" code={`# Windows / Mac
# Descargar Docker Desktop: https://docker.com/products/docker-desktop
# Instalar y reiniciar

# Linux (Ubuntu)
sudo apt update
sudo apt install docker.io docker-compose-v2
sudo systemctl start docker
sudo usermod -aG docker $USER  # usar sin sudo

# Verificar
docker --version
docker run hello-world`} />
        <BearCard title="Docker Desktop incluye" icon="📦" variant="mint">
          <ul className="space-y-1 text-xs">
            <li>🐳 <strong>Docker Engine</strong> — El motor de contenedores</li>
            <li>🎼 <strong>Docker Compose</strong> — Orquestar servicios</li>
            <li>🖥️ <strong>GUI</strong> — Interfaz gráfica para gestionar</li>
            <li>🔧 <strong>kubectl</strong> — Para Kubernetes</li>
            <li>🪟 <strong>WSL2 backend</strong> — En Windows usa Linux real</li>
          </ul>
        </BearCard>
      </div>
    </div>
  )
}

function DkImages() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-docker-blue">📦 Imágenes</h2>
      <p className="text-sm text-bear-text-light">Una imagen es una plantilla con todo lo necesario para ejecutar una app.</p>
      <div className="grid lg:grid-cols-2 gap-4">
        <CodeBlock title="Comandos de imágenes" language="bash" code={`# Descargar imagen de Docker Hub
docker pull node:20-alpine
docker pull postgres:16
docker pull nginx:latest
docker pull ubuntu:22.04

# Listar imágenes locales
docker images

# Buscar en Docker Hub
docker search node

# Eliminar imagen
docker rmi node:20-alpine
docker rmi $(docker images -q)  # eliminar TODAS

# Ver detalles
docker inspect node:20-alpine

# Tags (versiones)
# node:20          → versión completa
# node:20-alpine   → versión ligera (recomendada)
# node:latest      → última versión
# node:20-slim     → sin extras`} />
        <BearCard title="Imágenes populares" icon="⭐" variant="blue">
          <ul className="space-y-1.5 text-xs">
            <li>🟢 <strong>node:20-alpine</strong> — Node.js (50MB)</li>
            <li>🐘 <strong>postgres:16</strong> — PostgreSQL</li>
            <li>🍃 <strong>mongo:7</strong> — MongoDB</li>
            <li>🔴 <strong>redis:7-alpine</strong> — Redis cache</li>
            <li>🌐 <strong>nginx:alpine</strong> — Servidor web</li>
            <li>🐧 <strong>ubuntu:22.04</strong> — Ubuntu base</li>
            <li>🐍 <strong>python:3.12-slim</strong> — Python</li>
          </ul>
        </BearCard>
      </div>
    </div>
  )
}

function DkContainers() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-docker-blue">🐳 Contenedores</h2>
      <div className="grid lg:grid-cols-2 gap-4">
        <CodeBlock title="Gestionar contenedores" language="bash" code={`# Ejecutar contenedor
docker run node:20-alpine node -v
docker run -it ubuntu:22.04 bash  # interactivo

# En background (-d) con puerto (-p) y nombre (--name)
docker run -d --name mi-web -p 8080:80 nginx:alpine
# localhost:8080 → nginx corriendo

# Listar contenedores
docker ps          # activos
docker ps -a       # todos (incluso detenidos)

# Detener / iniciar / reiniciar
docker stop mi-web
docker start mi-web
docker restart mi-web

# Ver logs
docker logs mi-web
docker logs -f mi-web  # seguir en tiempo real

# Ejecutar comando dentro del contenedor
docker exec -it mi-web sh
docker exec mi-web ls /etc/nginx

# Eliminar contenedor
docker rm mi-web             # detenido
docker rm -f mi-web          # forzar (activo)
docker rm $(docker ps -aq)   # eliminar TODOS

# Variables de entorno
docker run -d --name mi-pg -e POSTGRES_PASSWORD=secreto -p 5432:5432 postgres:16`} />
        <BearCard title="Flags comunes" icon="🏁" variant="purple">
          <ul className="space-y-1 text-xs font-code">
            <li><span className="text-docker-blue">-d</span> — background (detached)</li>
            <li><span className="text-docker-blue">-it</span> — interactivo + terminal</li>
            <li><span className="text-docker-blue">-p 8080:80</span> — puerto host:container</li>
            <li><span className="text-docker-blue">--name</span> — nombre del contenedor</li>
            <li><span className="text-docker-blue">-e KEY=val</span> — variable de entorno</li>
            <li><span className="text-docker-blue">-v ruta:ruta</span> — montar volumen</li>
            <li><span className="text-docker-blue">--rm</span> — eliminar al detener</li>
            <li><span className="text-docker-blue">--restart always</span> — auto-reiniciar</li>
          </ul>
        </BearCard>
      </div>
    </div>
  )
}

function DkDockerfile() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-docker-blue">📄 Dockerfile</h2>
      <p className="text-sm text-bear-text-light">Receta para construir tu propia imagen personalizada.</p>
      <div className="grid lg:grid-cols-2 gap-4">
        <CodeBlock title="Dockerfile para Node.js" language="bash" code={`# 1. Imagen base (siempre alpine = más ligera)
FROM node:20-alpine

# 2. Directorio de trabajo dentro del contenedor
WORKDIR /app

# 3. Copiar package.json primero (cache de npm install)
COPY package*.json ./

# 4. Instalar dependencias
RUN npm ci --only=production

# 5. Copiar el resto del código
COPY . .

# 6. Puerto que expone la app
EXPOSE 3000

# 7. Comando para iniciar
CMD ["node", "server.js"]`} />
        <div className="space-y-4">
          <CodeBlock title="Construir y ejecutar" language="bash" code={`# Construir imagen
docker build -t mi-api .
docker build -t mi-api:v1.0 .

# Ejecutar
docker run -d --name api -p 3000:3000 mi-api

# .dockerignore (NO copiar estos)
# node_modules
# .env
# .git
# dist`} />
          <BearCard title="Instrucciones Dockerfile" icon="📋" variant="blue">
            <ul className="space-y-1 text-xs font-code">
              <li><span className="text-docker-blue">FROM</span> — imagen base</li>
              <li><span className="text-docker-blue">WORKDIR</span> — carpeta de trabajo</li>
              <li><span className="text-docker-blue">COPY</span> — copiar archivos</li>
              <li><span className="text-docker-blue">RUN</span> — ejecutar comando (build time)</li>
              <li><span className="text-docker-blue">EXPOSE</span> — documentar puerto</li>
              <li><span className="text-docker-blue">CMD</span> — comando al iniciar</li>
              <li><span className="text-docker-blue">ENV</span> — variable de entorno</li>
              <li><span className="text-docker-blue">ARG</span> — argumento de build</li>
            </ul>
          </BearCard>
        </div>
      </div>
    </div>
  )
}

function DkVolumes() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-docker-blue">💾 Volúmenes</h2>
      <p className="text-sm text-bear-text-light">Los contenedores son efímeros. Los volúmenes persisten datos.</p>
      <div className="grid lg:grid-cols-2 gap-4">
        <CodeBlock title="Volúmenes" language="bash" code={`# Volumen nombrado (Docker lo gestiona)
docker volume create mis-datos
docker run -d --name pg -v mis-datos:/var/lib/postgresql/data postgres:16

# Bind mount (carpeta de tu PC)
docker run -d -v $(pwd)/data:/app/data mi-api
# Windows: docker run -d -v %cd%/data:/app/data mi-api

# Listar volúmenes
docker volume ls

# Inspeccionar
docker volume inspect mis-datos

# Eliminar
docker volume rm mis-datos
docker volume prune  # eliminar no usados`} />
        <BearCard title="Volumen vs Bind Mount" icon="⚔️" variant="pink">
          <ul className="space-y-1.5 text-xs">
            <li><span className="text-docker-blue font-bold">Volume</span> — Docker lo gestiona. Para datos de DB, archivos persistentes.</li>
            <li><span className="text-bear-purple-dark font-bold">Bind mount</span> — Carpeta de tu PC. Para desarrollo (hot reload).</li>
          </ul>
        </BearCard>
      </div>
    </div>
  )
}

function DkNetworks() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-docker-blue">🌐 Redes</h2>
      <p className="text-sm text-bear-text-light">Los contenedores se comunican entre sí a través de redes Docker.</p>
      <div className="grid lg:grid-cols-2 gap-4">
        <CodeBlock title="Redes Docker" language="bash" code={`# Crear red
docker network create mi-red

# Ejecutar contenedores en la misma red
docker run -d --name pg --network mi-red -e POSTGRES_PASSWORD=secreto postgres:16
docker run -d --name api --network mi-red -p 3000:3000 mi-api
# api puede conectar a pg usando: pg:5432 (nombre del contenedor = hostname)

# Listar redes
docker network ls

# Inspeccionar
docker network inspect mi-red

# Conectar contenedor existente a red
docker network connect mi-red otro-contenedor

# Eliminar
docker network rm mi-red`} />
        <BearCard title="Dentro de la misma red" icon="💡" variant="mint">
          <p className="text-xs">Los contenedores en la misma red se encuentran por <strong>nombre</strong>. Si tu DB se llama <code className="font-code">pg</code>, tu app se conecta a <code className="font-code">pg:5432</code> en vez de <code className="font-code">localhost:5432</code>.</p>
        </BearCard>
      </div>
    </div>
  )
}

function DkCompose() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-docker-blue">🎼 Docker Compose</h2>
      <p className="text-sm text-bear-text-light">Orquestar múltiples contenedores con UN archivo YAML.</p>
      <div className="grid lg:grid-cols-2 gap-4">
        <CodeBlock title="docker-compose.yml" language="bash" code={`version: '3.8'

services:
  api:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:secreto@db:5432/miapp
      - JWT_SECRET=mi-secreto
    depends_on:
      - db
    volumes:
      - .:/app
      - /app/node_modules
    restart: unless-stopped

  db:
    image: postgres:16-alpine
    environment:
      - POSTGRES_PASSWORD=secreto
      - POSTGRES_DB=miapp
    volumes:
      - pgdata:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  pgdata:`} />
        <div className="space-y-4">
          <CodeBlock title="Comandos Compose" language="bash" code={`# Levantar todo
docker compose up -d

# Ver logs
docker compose logs -f

# Detener todo
docker compose down

# Reconstruir
docker compose up -d --build

# Ver estado
docker compose ps`} />
          <BearCard title="Compose = entorno completo" icon="🎼" variant="blue">
            <p className="text-xs">Un <code className="font-code">docker compose up</code> levanta API + DB + Redis + lo que necesites. Todo definido en un archivo.</p>
          </BearCard>
        </div>
      </div>
    </div>
  )
}

function DkNode() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-docker-blue">🟢 Docker + Node.js</h2>
      <div className="grid lg:grid-cols-2 gap-4">
        <CodeBlock title="Dockerfile producción" language="bash" code={`# Multi-stage build (imagen final más pequeña)
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY --from=builder /app/dist ./dist
EXPOSE 3000
USER node
CMD ["node", "dist/server.js"]`} />
        <CodeBlock title="docker-compose.yml desarrollo" language="bash" code={`version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://postgres:secreto@db:5432/miapp
    command: npm run dev
    depends_on:
      - db

  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_PASSWORD: secreto
      POSTGRES_DB: miapp
    volumes:
      - pgdata:/var/lib/postgresql/data
    ports:
      - "5432:5432"

volumes:
  pgdata:`} />
      </div>
    </div>
  )
}

function DkTips() {
  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold text-docker-blue">💡 Tips y Buenas Prácticas</h2>
      <div className="grid lg:grid-cols-2 gap-4">
        <BearCard title="Buenas prácticas" icon="✅" variant="green">
          <ul className="space-y-1.5 text-xs">
            <li>✅ Usar <strong>alpine</strong> siempre que se pueda</li>
            <li>✅ <strong>.dockerignore</strong> para no copiar basura</li>
            <li>✅ Copiar package.json ANTES del código (cache)</li>
            <li>✅ Multi-stage builds para producción</li>
            <li>✅ No correr como <strong>root</strong> (USER node)</li>
            <li>✅ Variables sensibles en .env, no en Dockerfile</li>
            <li>✅ Un proceso por contenedor</li>
            <li>✅ Volúmenes para datos persistentes</li>
          </ul>
        </BearCard>
        <div className="space-y-4">
          <CodeBlock title="Limpieza" language="bash" code={`# Eliminar TODO lo no usado
docker system prune -a

# Eliminar contenedores parados
docker container prune

# Eliminar imágenes sin tag
docker image prune

# Eliminar volúmenes sin usar
docker volume prune

# Ver espacio usado
docker system df`} />
          <BearCard title="🌈 Docker completado!" icon="🎉" variant="pink">
            <p className="text-xs">Ahora dominas contenedores. Siguiente: máquinas virtuales para entender la diferencia.</p>
          </BearCard>
        </div>
      </div>
    </div>
  )
}

export const dockerTopics = {
  'dk-intro': DkIntro, 'dk-install': DkInstall, 'dk-images': DkImages,
  'dk-containers': DkContainers, 'dk-dockerfile': DkDockerfile, 'dk-volumes': DkVolumes,
  'dk-networks': DkNetworks, 'dk-compose': DkCompose, 'dk-node': DkNode, 'dk-tips': DkTips,
}
