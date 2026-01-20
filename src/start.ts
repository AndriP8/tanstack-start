import { createMiddleware, createStart } from "@tanstack/react-start";
import {
	getCookie,
	getRequestHeader,
	setCookie,
} from "@tanstack/react-start/server";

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

const localeTzMiddleware = createMiddleware().server(async ({ next }) => {
	const header = getRequestHeader("accept-language");
	const headerLocale = header?.split(",")[0] || "en-US";
	const cookieLocale = getCookie("locale");
	const cookieTz = getCookie("tz");

	const locale = cookieLocale || headerLocale;
	const timeZone = cookieTz || "UTC";

	setCookie("locale", locale, { path: "/", maxAge: 60 * 60 * 24 * 365 });

	return next({ context: { locale, timeZone } });
});

export const startInstance = createStart(() => {
	return {
		functionMiddleware: [loggingMiddlewareFn],
		requestMiddleware: [loggingMiddlewareRequest, localeTzMiddleware],
	};
});
