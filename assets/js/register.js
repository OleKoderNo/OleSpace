import { registerUser } from "./auth.js";

const form = document.querySelector("#registerForm");
const message = document.querySelector("#message");

form.addEventListener("submit", async (event) => {
	event.preventDefault();

	const formData = new FormData(form);

	const user = {
		name: formData.get("name"),
		email: formData.get("email"),
		password: formData.get("password"),
	};

	try {
		await registerUser(user);
		message.textContent = "User registered. You can now log in.";
		form.reset();
	} catch (error) {
		message.textContent = error.message;
	}
});
