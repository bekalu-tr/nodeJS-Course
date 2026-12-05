import { z } from "zod";

export const studentSchema = z.object({
  name: z.string(),
  email: z.email(),
});

export const updateStudentSchema = studentSchema.partial();
