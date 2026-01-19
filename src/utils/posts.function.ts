import { createServerFn } from "@tanstack/react-start";

export type Post = {
	userId: number;
	id: number;
	title: string;
	body: string;
};

export const getPosts = createServerFn({
	method: "GET",
}).handler<Promise<Post[]>>(async () => {
	const data = await fetch("https://jsonplaceholder.typicode.com/posts");
	return data.json();
});
