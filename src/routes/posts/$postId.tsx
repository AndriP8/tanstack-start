import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { getPost } from "../../utils/post.function";

export const Route = createFileRoute("/posts/$postId")({
	component: DynamicPostComponent,
});

function DynamicPostComponent() {
	const { postId } = Route.useParams();
	const getPostFn = useServerFn(getPost);

	const { data: post } = useQuery({
		queryKey: ["post", Route.id],
		queryFn: () =>
			getPostFn({
				data: postId,
			}),
	});

	return <div>{post?.title}</div>;
}
