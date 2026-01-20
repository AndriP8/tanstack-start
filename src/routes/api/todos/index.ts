import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { createFileRoute } from "@tanstack/react-router";
import { todoSchema, todosArraySchema } from "../../../schemas/todo";

export const Route = createFileRoute("/api/todos/")({
	server: {
		handlers: {
			GET: async () => {
				try {
					const filePath = join(process.cwd(), "src", "data", "todos.json");
					const fileContent = await readFile(filePath, "utf-8");

					const jsonData = JSON.parse(fileContent);
					const todos = todosArraySchema.safeParse(jsonData);

					if (!todos.success) {
						return Response.json(
							{
								error: "Invalid todo data format",
								details: todos.error.message,
							},
							{
								status: 400,
							},
						);
					}

					return Response.json(todos.data, {
						status: 200,
					});
				} catch (error) {
					return Response.json(
						{
							error: "Failed to read todos",
							message: error instanceof Error ? error.message : "Unknown error",
						},
						{
							status: 500,
						},
					);
				}
			},
			POST: async ({ request }) => {
				try {
					const body = await request.json();
					const newTodoData = todoSchema.omit({ id: true }).safeParse(body);

					if (!newTodoData.success) {
						return Response.json(
							{
								error: "Invalid todo data",
								details: newTodoData.error.issues,
							},
							{
								status: 400,
							},
						);
					}

					const filePath = join(process.cwd(), "src", "data", "todos.json");
					const fileContent = await readFile(filePath, "utf-8");
					const jsonData = JSON.parse(fileContent);
					const todos = todosArraySchema.parse(jsonData);

					const newId = (
						Math.max(...todos.map((t) => Number.parseInt(t.id, 10)), 0) + 1
					).toString();
					const newTodo = {
						id: newId,
						...newTodoData.data,
					};
					todos.push(newTodo);

					await writeFile(filePath, JSON.stringify(todos, null, 2), "utf-8");

					return Response.json(newTodo, {
						status: 201,
					});
				} catch (error) {
					return Response.json(
						{
							error: "Failed to create todo",
							message: error instanceof Error ? error.message : "Unknown error",
						},
						{
							status: 500,
						},
					);
				}
			},
		},
	},
});
