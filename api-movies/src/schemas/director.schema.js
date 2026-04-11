import * as z from 'zod'

const directorSchema = z.object({
  full_name: z.string().min(2).max(150)
})

export const validateDirectorSchema = (data) => {
  return directorSchema.safeParse(data)
}

export const validatePartialDirectorSchema = (data) => {
  return directorSchema.partial().safeParse(data)
}