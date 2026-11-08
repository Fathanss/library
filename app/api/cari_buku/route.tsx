import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const connectionString = process.env.DATABASE_URL
if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is missing')
}

const adapter = new PrismaPg({ connectionString })
const prisma = new PrismaClient({ adapter })

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')?.trim() ?? ''

    const book = await prisma.book.findMany({
  where: {
    status: 'Available',
    ...(search
      ? {
          OR: [
            { full_name: { contains: search, mode: 'insensitive' } },
            { code_book: { contains: search, mode: 'insensitive' } },
            {
              location: {
                full_name: { contains: search, mode: 'insensitive' },
              },
            },
          ],
        }
      : {}),
  },
  select: {
    id: true,
    full_name: true,
    code_book: true,
    location: true,
    location_id: true,
    status: true,
    created_at: true,
    updated_at: true,
  },
})

    const books = book.map(({ location, ...bookData }) => ({
      ...bookData,
      location: location.full_name,
    }))

    return NextResponse.json({ success: true, data: books }, { status: 200 })
  } catch (error) {
    console.error('Failed to fetch book:', error)
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    )
  }
}