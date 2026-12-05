import { z } from "zod";

const studentSchema = z.object({
  name: z.string(),
  email: z.email(),
});
export default studentSchema;
