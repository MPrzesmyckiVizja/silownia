// Burger menu
const burger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

if (burger && navLinks) {
	burger.addEventListener("click", () => {
		navLinks.classList.toggle("active");
	});

	navItems.forEach(link => {
		link.addEventListener("click", () => {
			navLinks.classList.remove("active");
		});
	});
}

const form = document.querySelector("#contactForm") || document.querySelector("#formularz form");
const status = document.querySelector("#status");

if (form) {
	form.addEventListener("submit", async event => {
		event.preventDefault();

		const nameInput = document.querySelector("#name") || form.querySelector('input[type="text"]');

		const emailInput = document.querySelector("#email") || form.querySelector('input[type="email"]');

		const messageInput = document.querySelector("#message") || form.querySelector("textarea");

		const data = {
			name: nameInput.value.trim(),
			email: emailInput.value.trim(),
			message: messageInput.value.trim(),
			createdAt: new Date().toISOString(),
		};

		if (status) {
			status.textContent = "Wysyłanie...";
		}

		try {
			const response = await fetch("http://localhost:3000/messages", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(data),
			});

			if (!response.ok) {
				throw new Error("Błąd wysyłania formularza");
			}

			if (status) {
				status.textContent = "Wiadomość została wysłana.";
			}

			form.reset();
		} catch (error) {
			if (status) {
				status.textContent = "Nie udało się wysłać formularza. Sprawdź, czy JSON Server działa.";
			}
			console.error(error);
		}
	});
}
