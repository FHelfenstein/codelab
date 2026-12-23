import { CourseDifficulty } from '@/generated/prisma';
import { z } from 'zod';

export const lessonSchema = z.object({
  title: z.string().nonempty({ message: 'Campo obrigatório' }),
  description: z.string().nonempty({ message: 'Campo obrigatório' }),
  videoId: z.string().nonempty({ message: 'Campo obrigatório' }),
  durationInMs: z.coerce.number().min(1, { message: 'Campo obrigatório' }),
});

//export type LessonFormData = z.infer<typeof lessonSchema>;
export type LessonFormData = z.input<typeof lessonSchema>;
export type LessonFormOutput = z.output<typeof lessonSchema>;

export const lessonSchemaItem = lessonSchema.extend({
  id: z.string(),
});

export type LessonFormItem = z.infer<typeof lessonSchemaItem>;

export const moduleSchema = z.object({
  title: z.string().nonempty({ message: 'Campo obrigatório' }),
  description: z.string().nonempty({ message: 'Campo obrigatório' }),
});

export const moduleSchemaItem = moduleSchema.extend({
  id: z.string(),
});

export type ModuleFormData = z.infer<typeof moduleSchema>;
export type ModuleFormItem = z.infer<typeof moduleSchemaItem>;

const courseLessonSchema = z.object({
  id: z.string(),
  title: z.string().nonempty({ message: 'Campo obrigatório' }),
  description: z.string().nonempty({ message: 'Campo obrigatório' }),
  videoId: z.string().nonempty({ message: 'Campo obrigatório' }),
  durationInMs: z.number().min(1, { message: 'Campo obrigatório' }),
  order: z.number().min(1, { message: 'Campo obrigatório' }),
});

export const courseModuleSchema = z.object({
  id: z.string(),
  title: z.string().nonempty({ message: 'Campo obrigatório' }),
  description: z.string().nonempty({ message: 'Campo obrigatório' }),
  order: z.number().min(1, { message: 'Campo obrigatório' }),
  lessons: z
    .array(courseLessonSchema)
    .min(1, { message: 'Adicione pelo menos uma aula' }),
});

export type CreateCourseModulePayload = z.infer<typeof courseModuleSchema>;

const courseSchema = z.object({
  title: z.string().nonempty({ message: 'Campo obrigatório' }),
  shortDescription: z.string().optional(),
  price: z.coerce.number().min(1, { message: 'Campo obrigatório' }),
  discountPrice: z.coerce.number().optional(),
  description: z.string().nonempty({ message: 'Campo obrigatório' }),
  difficulty: z.nativeEnum(CourseDifficulty, { message: 'Campo obrigatório' }),
  tagIds: z
    .array(z.string())
    .min(1, { message: 'Selecione pelo menos uma tag' }),
  thumbnail: z.instanceof(File, { message: 'Campo obrigatório' }),
});

export const createCourseSchema = courseSchema.extend({
  modules: z
    .array(courseModuleSchema)
    .min(1, { message: 'Adicione pelo menos um módulo' }),
});

export const updateCourseSchema = courseSchema.extend({
  id: z.string(),
  thumbnail: z.instanceof(File).optional(),
});

{
  /**Schema dos formulários */
}
export type CreateCourseFormData = z.infer<typeof createCourseSchema>;
export type CreateCourseFormInput = z.input<typeof createCourseSchema>;

export type UpdateCourseFormInput = z.input<typeof updateCourseSchema>;
export type UpdateCourseFormData = z.infer<typeof updateCourseSchema>;
