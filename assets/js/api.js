const API_BASE = "https://v2.api.noroff.dev";

export async function apiRequest(endpoint, method = "GET", body = null) {
	const options = {
		method: method,
		headers: {
			"Content-Type": "application/json",
		},
	};

	if (body) {
		options.body = JSON.stringify(body);
	}

	const response = await fetch(API_BASE + endpoint, options);

	const result = await response.json();

	if (!response.ok) {
		throw new Error(result.errors?.[0]?.message || "Something went wrong");
	}

	return result.data;
}
