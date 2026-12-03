import { projects, type Project } from "./projects";


const WHATSAPP_NUMBER = "6285129930785";
const DRAFT_KEY = "contactFormDraft";

interface ContactDraft {
    name: string;
    email: string;
    subject: string;
    message: string;
}

const form = document.querySelector<HTMLFormElement>("#contactForm");

function saveDraft(target: HTMLFormElement): void {
    const data = new FormData(target);
    const draft: ContactDraft = {
        name: String(data.get("name")),
        email: String(data.get("email")),
        subject: String(data.get("subject")),
        message: String(data.get("message")),
    };
    try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {

    }
}

function loadDraft(target: HTMLFormElement): void {
    try {
        const raw = localStorage.getItem(DRAFT_KEY);
        if(!raw) return;

        const draft = JSON.parse(raw) as Partial<ContactDraft>;
        for (const [key, value] of Object.entries(draft)) {
            const field = target.elements.namedItem(key) ;
            if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
                field.value = value ?? "";
            }
        }
    } catch {

    }
}

function clearDraft(): void {
    try {
        localStorage.removeItem(DRAFT_KEY);
    } catch {

    }
}

if (form) {
    loadDraft(form);

    form.addEventListener("input", () => saveDraft(form));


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
        clearDraft();
    });
}

function createProjectCard (project: Project): string {
    const badges = project.stack
        .map((tech) => `<span class="badge card-stack">${tech}</span>`)
        .join("");


    return `
        <div class="project-slide">
            <div class="card project-card h-100">
                <img src="${project.image}" class="card-img-top" alt="${project.alt}">
                <div class="card-body d-flex flex-column">
                    <h4 class="card-title"><i class="fa-solid ${project.icon}"></i> ${project.title}</h4>
                    <p class="card-text">${project.description}</p>
                    <div class="mb-3 d-flex flex-wrap gap-2">${badges}</div>
                    <a href="${project.link}" target="_blank" rel="noopener noreferrer"
                        class="card-link mt-auto">Source Code
                        <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
                </div>
            </div>
        </div>`
}

const projectList = document.querySelector<HTMLDivElement>("#projectList");
const prevButton = document.querySelector<HTMLButtonElement>("#projectPrev");
const nextButton = document.querySelector<HTMLButtonElement>("#projectNext");

if (projectList) {
    projectList.innerHTML = projects.map(createProjectCard).join("");
}

if (projectList && prevButton && nextButton) {
    const scrollByCard = (direction: 1 | -1): void => {
        const firstSlide = projectList.querySelector<HTMLElement>(".project-slide");
        if (!firstSlide) return;

        const gap = parseFloat(getComputedStyle(projectList).columnGap) || 0;
        const step = firstSlide.offsetWidth + gap;

        projectList.scrollBy({ left: step * direction, behavior: "smooth" });
    };

    const updateButtons = (): void => {
        const maxScroll = projectList.scrollWidth - projectList.clientWidth;
        prevButton.disabled = projectList.scrollLeft <= 1;
        nextButton.disabled = projectList.scrollLeft >= maxScroll - 1;
    };

    prevButton.addEventListener("click", () => scrollByCard(-1));
    nextButton.addEventListener("click", () => scrollByCard(1));
    projectList.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);

    updateButtons();
}

const skillList = document.querySelector<HTMLUListElement>("#skillList");

if (skillList) {
    const originals = Array.from(skillList.children);

    originals.forEach((item) => {
        const clone = item.cloneNode(true) as HTMLElement;
        clone.setAttribute("aria-hidden", "true");
        skillList.appendChild(clone);
    });
}

function getGreeting(hour: number): string {
    if (hour >= 5 && hour < 11) return "good morning";
    if (hour >= 11 && hour < 15) return "good afternoon";
    if (hour >= 15 && hour < 24) return "good evening";
    return "night owl";
}

const greetingElement = document.querySelector<HTMLParagraphElement>("#greeting");

if (greetingElement) {
    greetingElement.textContent = `Hi, ${getGreeting(new Date().getHours())}`;
}