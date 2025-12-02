import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'

// Collections
import { Users } from './src/collections/Users'
import { Media } from './src/collections/Media'
import { Articles } from './src/collections/Articles'
import { Books } from './src/collections/Books'
import { Frequencies } from './src/collections/Frequencies'
import { Videos } from './src/collections/Videos'
import { Music } from './src/collections/Music'
import { Resources } from './src/collections/Resources'
import { ForumCategories } from './src/collections/ForumCategories'
import { ForumPosts } from './src/collections/ForumPosts'
import { ForumComments } from './src/collections/ForumComments'
import { Courses } from './src/collections/Courses'
import { Lessons } from './src/collections/Lessons'
import { Enrollments } from './src/collections/Enrollments'
import { Products } from './src/collections/Products'
import { Orders } from './src/collections/Orders'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' | Psycored Admin',
      favicon: '/icons/icon-32.png',
    },
    components: {},
  },
  collections: [
    Users,
    Media,
    Articles,
    Books,
    Frequencies,
    Videos,
    Music,
    Resources,
    ForumCategories,
    ForumPosts,
    ForumComments,
    Courses,
    Lessons,
    Enrollments,
    Products,
    Orders,
  ],
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET || 'tu-secret-super-seguro-cambiar-en-prod',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URI || 'file:./database.db',
    },
  }),
  upload: {
    limits: {
      fileSize: 50000000, // 50MB
    },
  },
})
