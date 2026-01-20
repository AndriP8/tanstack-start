import { useQuery } from "@tanstack/react-query";
import {
	ClientOnly,
	createFileRoute,
	ErrorComponent,
	type ErrorComponentProps,
} from "@tanstack/react-router";
import { createServerFn, useServerFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";
import { useEffect } from "react";
import { getPost } from "../../utils/post.function";

function PostError({ error, reset }: ErrorComponentProps) {
	return (
		<>
			<ErrorComponent error={error} />
			<button onClick={reset} type="button">
				Retry
			</button>
		</>
	);
}

export const getServerNow = createServerFn().handler(async () => {
	const locale = getCookie("locale") || "en-US";
	const timeZone = getCookie("tz") || "UTC";
	return new Intl.DateTimeFormat(locale, {
		dateStyle: "medium",
		timeStyle: "short",
		timeZone,
	}).format(new Date());
});

export const Route = createFileRoute("/posts/$postId")({
	component: DynamicPostComponent,
	errorComponent: PostError,
	loader: async () => getServerNow(),
});

function DynamicPostComponent() {
	const { postId } = Route.useParams();
	const serverNow = Route.useLoaderData();
	console.log(serverNow);
	const getPostFn = useServerFn(getPost);

	const { data: post } = useQuery({
		queryKey: ["post", Route.id],
		queryFn: () =>
			getPostFn({
				data: postId,
			}),
	});

	function SetTimeZoneCookie() {
		useEffect(() => {
			const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
			// biome-ignore lint/suspicious/noDocumentCookie: <>
			document.cookie = `tz=${tz}; path=/; max-age=31536000`;
		}, []);
		return null;
	}

	return (
		<>
			<div>{post?.title}</div>
			<ClientOnly fallback={null}>
				<SetTimeZoneCookie />
			</ClientOnly>
		</>
	);
}
