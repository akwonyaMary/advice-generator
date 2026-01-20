
const adviceId = document.getElementById("advice-id");
const adviceText = document.getElementById("advice-text");
const diceBtn = document.getElementById("dice-btn")

async function getAdvice() {
    try {
        const response = await fetch("https://api.adviceslip.com/advice", { catch: "no-cache"});
        const data = await response.json();

        adviceId.textContent = data.slip.id;
        adviceText.textContent = `"${data.slip.advice}"`;
        
    } catch (error) {
        adviceText.textContent = "Error fetching advice. Please try again."
    } finally {
        console.log("Advice request completed")
    }
}
diceBtn.addEventListener("click", getAdvice);