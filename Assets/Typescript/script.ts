const WHATSAPP_NUMBER = "6285129930785";

const form = document.querySelector<HTMLFormElement>("#contactForm");

if (form) {
    form.addEventListener("submit", (event: SubmitEvent) => {
        event.preventDefault();

        const data = new FormData(form);
        const name = String(data.get("name")).trim();
        const email = String(data.get("email")).trim();
        const subject = String(data.get("subject")).trim();
        const message = String(data.get("message")).trim();

        const text = 
            `Halo Anita, saya ${name}.\n\n` +
            `Email: ${email}\n` +
            `Subjek: ${subject}\n\n` +
            `${message}`;

        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

        window.open(url, "_blank", "noopener, noreferrer");
        form.reset();
    });
}