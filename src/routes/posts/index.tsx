import { createFileRoute, Link } from "@tanstack/react-router";
import { getPosts } from "../../utils/posts.function";

export const Route = createFileRoute("/posts/")({
	component: PostsComponent,
	loader: async () => await getPosts(),
	headers: () => ({
		"Cache-Control":
			"public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
	}),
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
