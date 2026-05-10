import { createTransaction } from "./core.ts";

Deno.serve(async function (req) {
	const { pathname } = new URL(req.url);

	if (pathname === "/webhook") {
		const body = await req.json();
		console.log(body.transaction_status);
		return new Response("OK");
	} else {
		const transaction = await createTransaction();
		return Response.json(transaction);
	}
});
