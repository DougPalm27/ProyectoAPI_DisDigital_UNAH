import * as z from 'zod'

const genreSchema = z.object({
  name: z.string().min(2).max(50)
})

export const validateGenreSchema = (data) => {
  return genreSchema.safeParse(data)
}

export const validatePartialGenreSchema = (data) => {
  return genreSchema.partial().safeParse(data)
}