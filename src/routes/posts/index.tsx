import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/posts/")({
	component: PostsComponent,
});

function PostsComponent() {
	return (
		<div>
			<h1>Posts</h1>
		</div>
	);
}
