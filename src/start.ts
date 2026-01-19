import { createMiddleware, createStart } from "@tanstack/react-start";

const loggingMiddlewareFn = createMiddleware({ type: "function" })
	.client(({ next }) => {
		console.log("Global client middleware function");
		return next();
	})
	.server(({ next }) => {
		console.log("Global server middleware function");
		return next();
	});
const loggingMiddlewareRequest = createMiddleware({ type: "request" }).server(
	({ next }) => {
		console.log("Global server middleware request");
		return next();
	},
);

export const startInstance = createStart(() => {
	return {
		functionMiddleware: [loggingMiddlewareFn],
		requestMiddleware: [loggingMiddlewareRequest],
	};
});
