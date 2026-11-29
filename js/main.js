const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (menuToggle && navigation) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) closeMenu();
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const numberGame = document.querySelector("[data-number-game]");

if (numberGame) {
  const form = numberGame.querySelector("[data-number-game-form]");
  const input = numberGame.querySelector("#number-guess");
  const status = numberGame.querySelector("[data-number-game-status]");
  const resetButton = numberGame.querySelector("[data-number-game-reset]");
  const submitButton = form?.querySelector('button[type="submit"]');

  if (
    form instanceof HTMLFormElement &&
    input instanceof HTMLInputElement &&
    status instanceof HTMLElement &&
    resetButton instanceof HTMLButtonElement &&
    submitButton instanceof HTMLButtonElement
  ) {
    const maxGuesses = 7;
    let answer = Math.floor(Math.random() * 100) + 1;
    let guessesUsed = 0;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const guess = Number(input.value);
      guessesUsed += 1;

      if (guess === answer) {
        status.textContent = `You got it in ${guessesUsed} ${guessesUsed === 1 ? "guess" : "guesses"}! Nice work.`;
      } else if (guessesUsed === maxGuesses) {
        status.textContent = `Out of guesses! The number was ${answer}. Pick a new number to play again.`;
      } else {
        const direction = guess < answer ? "Too low." : "Too high.";
        const guessesLeft = maxGuesses - guessesUsed;
        status.textContent = `${direction} ${guessesLeft} ${guessesLeft === 1 ? "guess" : "guesses"} left.`;
      }

      input.value = "";
      const gameOver = guess === answer || guessesUsed === maxGuesses;
      input.disabled = gameOver;
      submitButton.disabled = gameOver;

      if (!gameOver) input.focus();
    });

    resetButton.addEventListener("click", () => {
      answer = Math.floor(Math.random() * 100) + 1;
      guessesUsed = 0;
      form.reset();
      input.disabled = false;
      submitButton.disabled = false;
      status.textContent = "New number picked. Make your first guess.";
      input.focus();
    });
  }
}
