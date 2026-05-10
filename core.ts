import { envOrThrow } from "@dudasaus/env-or-throw";
import { encodeBase64 } from "@std/encoding/base64";
import { generate } from "@std/uuid/v7";

const API_KEY = envOrThrow("API_KEY");
const BASE_URL = "https://api.sandbox.midtrans.com/v2";

export async function createTransaction() {
	const response = await fetch(BASE_URL + "/charge", {
		headers: {
			Authorization: "Basic " + encodeBase64(API_KEY + ":"),
		},
		method: "POST",
		body: JSON.stringify({
			payment_type: "qris",
			transaction_details: {
				order_id: generate(),
				gross_amount: 29000,
			},
		}),
	});
	return await response.json();
}

export async function fetchTransactionStatus(orderId: string) {
	const response = await fetch(BASE_URL + "/" + orderId + "/status", {
		headers: {
			Authorization: "Basic " + encodeBase64(API_KEY + ":"),
		},
	});
	return await response.json();
}
