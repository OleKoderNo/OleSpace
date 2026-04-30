import { loginUser } from "./auth.js";

const form = document.querySelector("#loginForm");
const message = document.querySelector("#message");

form.addEventListener("submit", async (event) => {
	event.preventDefault();

	const formData = new FormData(form);

	const user = {
		email: formData.get("email"),
		password: formData.get("password"),
	};

	try {
		await loginUser(user);
		window.location.href = "./feed.html";
	} catch (error) {
		message.textContent = error.message;
	}
});
