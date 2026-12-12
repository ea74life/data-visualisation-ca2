
// Interactive Project Filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-item");
const projectCount = document.getElementById("projectCount");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        const category = button.dataset.filter;
        let count = 0;

        projects.forEach(project => {
            if (category === "all" ||
                project.dataset.category === category) {
                project.classList.remove("d-none");
                count++;
            } else {
                project.classList.add("d-none");
            }
        });

        filterButtons.forEach(btn => {
            btn.classList.remove("btn-primary");
            btn.classList.add("btn-outline-primary");
        });

        button.classList.remove("btn-outline-primary");
        button.classList.add("btn-primary");

        projectCount.textContent =
            `Showing ${count} ${count === 1 ? "project" : "projects"}`;
    });
});

// Light and Dark Mode
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-bs-theme");

    if (currentTheme === "dark") {
        document.documentElement.setAttribute("data-bs-theme", "light");
        themeToggle.textContent = "Dark Mode";
    } else {
        document.documentElement.setAttribute("data-bs-theme", "dark");
        themeToggle.textContent = "Light Mode";
    }

});
