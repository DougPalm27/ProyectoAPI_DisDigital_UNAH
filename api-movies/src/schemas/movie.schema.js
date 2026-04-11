import * as z from 'zod'

const movieSchema = z.object({
  title: z.string().min(2),

  release_year: z.number().int().nullable().optional(),

  synopsis: z.string().optional().nullable(),

  poster_url: z.string().url().optional().nullable(),

  directors: z.array(z.number().int().positive()).min(1),

  genres: z.array(z.number().int().positive()).min(1)
})

export const validateMovieSchema = (movie) => {
  return movieSchema.safeParse(movie)
}

export const validatePartialMovieSchema = (movie) => {
  return movieSchema.partial().safeParse(movie)
}