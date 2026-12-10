import {pageLoad as Panchatattva} from "./Panchatattva.js";
import {pageLoad as RadhaKrishna} from "./RadhaKrishna.js";
import {pageLoad as JagganathBaladevSubhadra} from "./JagganathBaladevSubhadra.js";

const nav = document.querySelector("nav");

nav.addEventListener("click", (e) => {
    const id = e.target.id;
    switch(id) {
        case "Panchatattva":
            Panchatattva(); 
            break;
        case "RadhaKrishna":
            RadhaKrishna(); 
            break;
        case "JagannathBaladevSubhadra":
            JagganathBaladevSubhadra(); 
            break;
    }
});