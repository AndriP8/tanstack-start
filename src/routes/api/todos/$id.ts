import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { createFileRoute } from "@tanstack/react-router";
import { todoSchema, todosArraySchema } from "../../../schemas/todo";

export const Route = createFileRoute("/api/todos/$id")({
	server: {
		handlers: {
			GET: async ({ params }) => {
				try {
					const { id } = params;

					const filePath = join(process.cwd(), "src", "data", "todos.json");
					const fileContent = await readFile(filePath, "utf-8");
					const jsonData = JSON.parse(fileContent);
					const todos = todosArraySchema.parse(jsonData);

					const todo = todos.find((t) => t.id === id);

					if (!todo) {
						return Response.json(
							{
								error: "Todo not found",
							},
							{
								status: 404,
							},
						);
					}

					return Response.json(todo, {
						status: 200,
					});
				} catch (error) {
					return Response.json(
						{
							error: "Failed to read todo",
							message: error instanceof Error ? error.message : "Unknown error",
						},
						{
							status: 500,
						},
					);
				}
			},
			PUT: async ({ params, request }) => {
				try {
					const { id } = params;

					const body = await request.json();

					const updatedTodoData = todoSchema.omit({ id: true }).safeParse(body);

					if (!updatedTodoData.success) {
						return Response.json(
							{
								error: "Invalid todo data",
								details: updatedTodoData.error.issues,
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

					const todoIndex = todos.findIndex((t) => t.id === id);

					if (todoIndex === -1) {
						return Response.json(
							{
								error: "Todo not found",
							},
							{
								status: 404,
							},
						);
					}

					const updatedTodo = {
						id,
						...updatedTodoData.data,
					};

					todos[todoIndex] = updatedTodo;

					await writeFile(filePath, JSON.stringify(todos, null, 2), "utf-8");

					return Response.json(updatedTodo, {
						status: 200,
					});
				} catch (error) {
					return Response.json(
						{
							error: "Failed to update todo",
							message: error instanceof Error ? error.message : "Unknown error",
						},
						{
							status: 500,
						},
					);
				}
			},
			DELETE: async ({ params }) => {
				try {
					const { id } = params;

					const filePath = join(process.cwd(), "src", "data", "todos.json");
					const fileContent = await readFile(filePath, "utf-8");
					const jsonData = JSON.parse(fileContent);
					const todos = todosArraySchema.parse(jsonData);
					const todoIndex = todos.findIndex((t) => t.id === id);

					if (todoIndex === -1) {
						return Response.json(
							{
								error: "Todo not found",
							},
							{
								status: 404,
							},
						);
					}

					const deletedTodo = todos[todoIndex];
					todos.splice(todoIndex, 1);

					await writeFile(filePath, JSON.stringify(todos, null, 2), "utf-8");

					return Response.json(deletedTodo, {
						status: 200,
					});
				} catch (error) {
					return Response.json(
						{
							error: "Failed to delete todo",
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
