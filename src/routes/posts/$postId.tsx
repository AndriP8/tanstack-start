import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/posts/$postId")({
	component: DynamicPostComponent,
});

function DynamicPostComponent() {
	return <div>Hello "/posts/$id"!</div>;
}
