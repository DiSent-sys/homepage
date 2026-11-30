export default function revealCards() {
    if  (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = document.querySelectorAll(".work-card");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            entry.target.classList.remove("is-hidden");
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.2 });

    cards.forEach((card) => {
        card.classList.add("is-hidden");
        observer.observe(card);
    });
}