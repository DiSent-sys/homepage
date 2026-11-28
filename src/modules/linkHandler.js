export default function linkHandler() {
    const github = document.querySelector("#github");
    github.addEventListener("click", (e) => {
        e.preventDefault();
        window.open("https://github.com", "_blank");
    });

    const linkedin = document.querySelector("#linkedin");
    linkedin.addEventListener("click", (e) => {
        e.preventDefault();
        window.open("https://linkedin.com", "_blank");
    });

    const twitter = document.querySelector("#twitter");
    twitter.addEventListener("click", (e) => {
        e.preventDefault();
        window.open("https://x.com", "_blank");
    });
}