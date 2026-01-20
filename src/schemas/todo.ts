import { z } from "zod";

export const todoSchema = z.object({
	id: z.string(),
	title: z.string().min(1, "Title cannot be empty"),
});

export const todosArraySchema = z.array(todoSchema);

export type Todo = z.infer<typeof todoSchema>;
