export default function linkHandler() {
    const github = document.querySelectorAll(".github");
    github.forEach((item) => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            window.open("https://github.com", "_blank");
        })
    })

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

    const repo = document.querySelectorAll(".repo");
    repo.forEach((item) => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            window.open("https://github.com/DiSent-sys/homepage.git", "_blank")
        })
    })
}