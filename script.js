const projectImages = document.querySelectorAll("#portfolio .project img");

projectImages.forEach((image) => {
    image.setAttribute("tabindex", "0");
    image.setAttribute("role", "link");

    const openProjectLink = () => {
        const projectCard = image.closest(".project");

        if (!projectCard) {
            return;
        }

        const liveLink = projectCard.dataset.live?.trim();
        const githubLink = projectCard.dataset.github?.trim();
        const targetLink = liveLink || githubLink;

        if (targetLink) {
            window.open(targetLink, "_blank", "noopener,noreferrer");
        }
    };

    image.addEventListener("click", openProjectLink);
    image.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openProjectLink();
        }
    });
});
