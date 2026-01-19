import { redirect } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import type { Post } from "./posts.function";

export const getPost = createServerFn({
	method: "GET",
})
	.inputValidator((id: string) => id)
	.handler<Promise<Post>>(async ({ data: id }) => {
		const response = await fetch(
			`https://jsonplaceholder.typicode.com/posts/${id}`,
		);
		if (!response.ok) {
			throw redirect({ to: "/posts" });
		}
		return response.json();
	});
