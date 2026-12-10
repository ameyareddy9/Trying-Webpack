import RadhaKrishnaUrl from "./RadhaKrishna.jpg"

export function pageLoad() {
    const content = document.getElementById("content");
    content.replaceChildren();

    const RadhaKrishna = document.createElement("img");
    RadhaKrishna.src = RadhaKrishnaUrl;
    RadhaKrishna.style.height = "1000px";

    const greeting = document.createElement("h1");
    greeting.innerHTML = `Hare Krishna! take a beautiful <em>darshan</em> of <em>Radha-Krishna!</em>`;
    content.appendChild(greeting);
    content.appendChild(RadhaKrishna);
}

