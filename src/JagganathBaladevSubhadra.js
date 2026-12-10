import JagganathBaladevSubhadraUrl from "./JagganathBaladevSubhadra.jpg"

export function pageLoad() {
    const content = document.getElementById("content");
    content.replaceChildren();

    const JagganathBaladevSubhadra = document.createElement("img");
    JagganathBaladevSubhadra.src = JagganathBaladevSubhadraUrl;
    JagganathBaladevSubhadra.style.height = "700px";

    const greeting = document.createElement("h1");
    greeting.innerHTML = `Hare Krishna! take a beautiful <em>darshan</em> of <em>Jagganath-Baladev-Subhadra!</em>`;
    content.appendChild(greeting);
    content.appendChild(JagganathBaladevSubhadra);
}

