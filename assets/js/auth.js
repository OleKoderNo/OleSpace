import { apiRequest } from "./api.js";

const TOKEN_KEY = "olespace_token";
const USER_KEY = "olespace_user";

export function registerUser(user) {
	return apiRequest("/auth/register", "POST", user);
}

export async function loginUser(user) {
	const profile = await apiRequest("/auth/login", "POST", user);

	localStorage.setItem("olespace_token", profile.accessToken);
	localStorage.setItem("olespace_user", JSON.stringify(profile));

	return profile;
}

export function logoutUser() {
	localStorage.removeItem(TOKEN_KEY);
	localStorage.removeItem(USER_KEY);
	window.location.href = "./login.html";
}
