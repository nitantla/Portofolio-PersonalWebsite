export interface Project {
    icon: string;
    title: string;
    description: string;
    image: string;
    alt: string;
    stack: string[];
    link: string;
}

export const projects: Project[] = [
    {
        icon: "fa-carrot",
        title: "Fresh Harvest",
        description: "A web application for showcasing fresh produce and connecting consumers with local farmers.",
        image: "/images/projects/FreshHarves.png",
        alt: "Tampilan Fresh Harvest",
        stack: ["HTML5", "CSS3", "Javascript"],
        link: "https://github.com/nitantla/project-website-healtyfood",
    },
    {
        icon: "fa-seedling",
        title: "Fun Flower",
        description: "A web application for showcasing beautiful flowers and connecting users with local florists.",
        image: "/images/projects/FunFlower.png",
        alt: "Tampilan Fun Flower",
        stack: ["HTML5", "CSS3", "Javascript"],
        link: "https://github.com/nitantla/project-website-funFlower.git",
    },
    {
        icon: "fa-school",
        title: "SITTA UT",
        description: "A web application for student information management.",
        image: "/images/projects/Aplikasi-SITTA.png",
        alt: "Tampilan Aplikasi SITTA",
        stack: ["HTML5", "CSS3", "Javascript"],
        link: "https://github.com/nitantla/Praktikum3-PBW-APPLIKASI-SITTA-.git",
    },
    {
        icon: "fa-book",
        title: "Guest Book",
        description: "A simple web application for managing guest entries.",
        image: "/images/projects/GuestBook.png",
        alt: "Tampilan Guest Book",
        stack: ["HTML5", "CSS3", "Javascript"],
        link: "https://github.com/nitantla/Tugas2-InteraktiveGuestBook.git",
    },
    {
        icon: "fa-sack-dollar",
        title: "Expense Tracker",
        description: "A web application for tracking personal expenses.",
        image: "/images/projects/ExpenseTracker.png",
        alt: "Tampilan Expense Tracker",
        stack: ["HTML5", "CSS3", "Javascript"],
        link: "https://github.com/nitantla/Tugas3-PersonalExpenseTracker.git",
    },
    {
        icon: "fa-graduation-cap",
        title: "Student Data Dashboard",
        description: "A web application for managing student data and displaying it in a dashboard format.",
        image: "/images/projects/StudentDashboard.png",
        alt: "Tampilan Student Data Dashboard",
        stack: ["HTML5", "CSS3", "Typescript"],
        link: "https://github.com/nitantla/Tugas5_Typescript-StudentDataDashboard.git",
    },
];