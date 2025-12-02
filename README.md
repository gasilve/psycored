# 🧠 Psycored PWA

**Reducción de Daños y Cuidado Colectivo**

Una plataforma web progresiva (PWA) para información sobre sustancias psicoactivas, reducción de daños, comunidad, cursos, y más.

## 🚀 Stack Tecnológico

- **Frontend**: Next.js 14 (App Router)
- **CMS/Admin**: Payload CMS 3.0
- **Base de datos**: SQLite (producción-ready con libsql)
- **Estilos**: Tailwind CSS
- **IA**: Ollama (local) + Qdrant (RAG)
- **Orquestación**: n8n

## 📦 Funcionalidades

### Contenido
- ✅ **Artículos** - Blog con información de reducción de daños
- ✅ **Psycoteca** - Biblioteca de libros digitales
- ✅ **Videos** - Documentales, conferencias, entrevistas
- ✅ **Música** - Playlists, ambient, frecuencias
- ✅ **Musicoterapia** - Frecuencias de sanación
- ✅ **Calculadoras** - Dosis de THC/CBD
- ✅ **Recursos** - Teléfonos útiles, centros de ayuda

### Comunidad
- ✅ **Foro** - Discusiones, preguntas, experiencias
- ✅ **Gamificación** - Puntos, niveles, badges
- ✅ **Usuarios** - Perfiles, roles, verificación

### Educación
- ✅ **Cursos** - Módulos, lecciones, quizzes
- ✅ **Certificados** - Al completar cursos
- ✅ **Cursos de comunidad** - Usuarios pueden crear

### Comercio
- ✅ **Marketplace** - Compra/venta de productos
- ✅ **Pagos con puntos** - Gamificación integrada

### IA
- ✅ **Chat IA** - Asistente de reducción de daños
- ✅ **RAG** - Respuestas basadas en contenido propio
- ✅ **100% Local** - Privacidad total con Ollama

### Admin
- ✅ **Panel Payload** - Gestión tipo WordPress
- ✅ **Roles** - Admin, Moderador, Instructor, Usuario
- ✅ **Estadísticas** - Views, likes, etc.

## 🛠️ Instalación Local

```bash
# 1. Clonar/copiar el proyecto
cd psycored-pwa

# 2. Instalar dependencias
npm install

# 3. Copiar variables de entorno
cp .env.example .env

# 4. Editar .env con tus valores

# 5. Iniciar en desarrollo
npm run dev

# 6. Abrir http://localhost:3000
# Admin: http://localhost:3000/admin
```

## 🏗️ Estructura del Proyecto

```
psycored-pwa/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (frontend)/         # Páginas públicas
│   │   ├── api/                # API routes
│   │   └── admin/              # Admin (Payload)
│   │
│   ├── collections/            # Payload CMS collections
│   │   ├── Users.ts            # Usuarios + gamificación
│   │   ├── Articles.ts         # Artículos
│   │   ├── Books.ts            # Psycoteca
│   │   ├── Videos.ts           # Videos
│   │   ├── Music.ts            # Música
│   │   ├── Frequencies.ts      # Musicoterapia
│   │   ├── Resources.ts        # Teléfonos útiles
│   │   ├── ForumPosts.ts       # Foro
│   │   ├── Courses.ts          # Cursos
│   │   ├── Products.ts         # Marketplace
│   │   └── ...
│   │
│   ├── components/             # Componentes React
│   │   ├── layout/             # Navbar, Footer
│   │   └── ...
│   │
│   └── lib/                    # Utilidades
│
├── public/
│   ├── manifest.json           # PWA config
│   └── icons/                  # Iconos PWA
│
├── payload.config.ts           # Configuración Payload
├── next.config.js
├── tailwind.config.js
└── .env
```

## 🔒 Primer Acceso Admin

1. Ir a `http://localhost:3000/admin`
2. Crear el primer usuario admin
3. Este usuario tendrá acceso completo

## 📱 PWA

La app se puede instalar como aplicación nativa:
- **Android**: Chrome → Menú → "Agregar a pantalla de inicio"
- **iOS**: Safari → Compartir → "Agregar a inicio"
- **Desktop**: Chrome → Barra de URL → Ícono de instalar

## 🤖 Configurar IA (Ollama)

Ver la guía completa en la documentación de infraestructura.

Resumen:
1. Instalar Ollama en un servidor/VM
2. Descargar modelo: `ollama pull llama3.1:8b`
3. Crear modelo personalizado con system prompt
4. Configurar URL en `.env`

## 📊 Variables de Entorno

```env
DATABASE_URI=file:./database.db
PAYLOAD_SECRET=cambiar-esto
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
OLLAMA_URL=http://localhost:11434
QDRANT_URL=http://localhost:6333
N8N_WEBHOOK_URL=http://localhost:5678
```

## 🚀 Deploy en Producción

```bash
# Build
npm run build

# Start
npm run start
```

Para deploy completo en servidor propio, ver documentación de Proxmox/Nginx.

## 📄 Licencia

MIT - Libre para uso personal y comercial.

## 🤝 Contribuir

1. Fork del proyecto
2. Crear branch (`git checkout -b feature/nueva-funcionalidad`)
3. Commit (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push (`git push origin feature/nueva-funcionalidad`)
5. Abrir Pull Request

---

Hecho con 💜 para la comunidad de reducción de daños.
