const container = document.getElementById("container");
const btn = document.getElementById("btn");

let count = 0;

btn.addEventListener("click", () => {

    if(count < 6){
        count++;

        const box = document.createElement("div");
        box.classList.add("box");
        box.innerText = "Button " + count;

        box.addEventListener("click", () => {
            box.remove();
            count--;
        });

        container.appendChild(box);
    }

});