import panchatattvaUrl from "./Panchatattva.jpg"

export function pageLoad() {
    const content = document.getElementById("content");
    content.replaceChildren();

    const Panchatattva = document.createElement("img");
    Panchatattva.src = panchatattvaUrl;
    Panchatattva.style.height = "700px";

    const greeting = document.createElement("h1");
    greeting.innerHTML = `Hare Krishna! take a beautiful <em>darshan</em> of the <em>Panchatattva!</em>`;
    content.appendChild(greeting);
    content.appendChild(Panchatattva);
}

