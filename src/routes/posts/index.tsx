import { createFileRoute, Link } from "@tanstack/react-router";
import { getPosts } from "../../utils/posts.function";

export const Route = createFileRoute("/posts/")({
	component: PostsComponent,
	loader: async () => await getPosts(),
});

function PostsComponent() {
	const posts = Route.useLoaderData();

	return (
		<div>
			<h1>Posts</h1>
			<ul>
				{posts?.map((post) => (
					<li key={post.id}>
						<Link to="/posts/$postId" params={{ postId: String(post.id) }}>
							{post.title}
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
}
