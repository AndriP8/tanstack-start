import { redirect } from "@tanstack/react-router";
import { createMiddleware, createServerFn } from "@tanstack/react-start";
import type { Post } from "./posts.function";

export const contextMiddleware = createMiddleware({ type: "function" })
	.client(async ({ next }) => {
		const result = await next({
			context: {
				ctx: "client context",
			},
		});
		return result;
	})
	.server(async ({ next }) => {
		const result = await next({
			context: {
				ctx: "server context",
			},
		});
		return result;
	});

const loggingMiddleware = createMiddleware({ type: "function" })
	.middleware([contextMiddleware])
	.client(async ({ next, context }) => {
		console.log(context);
		const result = await next({
			sendContext: {
				value: "send client ctx to server",
			},
		});
		return result;
	})
	.server(async ({ next, context }) => {
		console.log(context);
		const result = await next();
		return result;
	});

export const getPost = createServerFn({
	method: "GET",
})
	.inputValidator((id: string) => id)
	.middleware([loggingMiddleware])
	.handler<Promise<Post>>(async ({ data: id }) => {
		const response = await fetch(
			`https://jsonplaceholder.typicode.com/posts/${id}`,
		);
		if (!response.ok) {
			throw redirect({ to: "/posts" });
		}
		return response.json();
	});
