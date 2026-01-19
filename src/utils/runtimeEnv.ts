import { createIsomorphicFn } from "@tanstack/react-start";

const getEnv = createIsomorphicFn()
	.server(() => "server")
	.client(() => "client");

export const runtimeEnv = getEnv();
