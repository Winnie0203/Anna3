const btn = document.getElementById("startProtocol");
const subtitle = document.getElementById("subtitle");
const dialogueBox = document.getElementById("dialogueBox");
const popup = document.getElementById("popup");
const finalPopup = document.getElementById("finalPopup");

const lines = [
    "Connor prototype ST–200: Timer completed.",
    "15-minute procrastination allowance exhausted.",
    "Human focus levels now dangerously low.",
    "Correct action: RETURN TO STUDY *IMMEDIATELY*."
];

btn.addEventListener("click", () => {
    btn.style.display = "none";
    subtitle.innerText = "No more excuses. Engaging Discipline Protocol...";
    dialogueBox.style.display = "block";
    runDialogue();
});

function runDialogue() {
    let index = 0;

    const typeNextLine = () => {
        if (index >= lines.length) {
            popup.style.display = "none";
            setTimeout(() => finalPopup.style.display = "block", 800);
            return;
        }

        dialogueBox.innerHTML = "";
        let charIndex = 0;
        let line = lines[index];

        activatePopupOnce();

        const typeInterval = setInterval(() => {
            dialogueBox.innerHTML += line[charIndex];
            charIndex++;
            if (charIndex >= line.length) {
                clearInterval(typeInterval);
                index++;
                setTimeout(typeNextLine, 2500);
            }
        }, 60);
    };

    typeNextLine();
}

function activatePopupOnce() {
    popup.style.top = "20px";
    setTimeout(() => popup.style.top = "-200px", 2300);
}
