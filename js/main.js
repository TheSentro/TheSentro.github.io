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

const pipeline = document.querySelector("[data-pipeline-game]");

if (pipeline) {
  const stageNames = ["FRİTL", "Olympiad Career", "ADA University", "Hobbies"];
  const stageButtons = [...pipeline.querySelectorAll("[data-stage-select]")];
  const stagePanels = [...pipeline.querySelectorAll("[data-stage-panel]")];
  const bioCards = [...pipeline.querySelectorAll("[data-bio-card]")];
  const pipelineFeedback = pipeline.querySelector("[data-pipeline-feedback]");
  const completeBadge = pipeline.querySelector("[data-complete-badge]");
  const bioProgress = pipeline.querySelector("[data-bio-progress]");
  const unlocked = [true, false, false, false];
  const completed = [false, false, false, false];
  let quickView = false;
  let activeStage = 0;

  const setPipelineFeedback = (message) => {
    if (pipelineFeedback) pipelineFeedback.textContent = message;
  };

  const renderPipeline = () => {
    stageButtons.forEach((button, index) => {
      const item = button.closest("li");
      const state = button.querySelector("[data-stage-state]");
      const isActive = index === activeStage;
      button.disabled = !unlocked[index];
      button.toggleAttribute("aria-current", isActive);
      if (isActive) button.setAttribute("aria-current", "step");
      button.setAttribute(
        "aria-label",
        `Stage ${String(index + 1).padStart(2, "0")}: ${stageNames[index]}, ${completed[index] ? "complete" : unlocked[index] ? (isActive ? "active" : "ready") : "locked"}`,
      );
      item?.classList.toggle("is-active", isActive);
      item?.classList.toggle("is-locked", !unlocked[index]);
      item?.classList.toggle("is-ready", unlocked[index] && !isActive && !completed[index]);
      item?.classList.toggle("is-complete", completed[index]);
      if (state) state.textContent = completed[index] ? "DONE" : !unlocked[index] ? "LOCKED" : isActive ? "ACTIVE" : "READY";
    });

    stagePanels.forEach((panel, index) => {
      panel.hidden = index !== activeStage;
    });

    let visibleCards = 0;
    bioCards.forEach((card, index) => {
      const isRevealed = completed[index] || quickView;
      const detail = card.querySelector(`[data-bio-detail="${index}"]`);
      const lockNote = card.querySelector(`[data-bio-lock-note="${index}"]`);
      const state = card.querySelector(`[data-bio-state="${index}"]`);
      card.classList.toggle("is-unlocked", isRevealed);
      if (detail) detail.hidden = !isRevealed;
      if (lockNote) lockNote.hidden = isRevealed;
      if (state) state.textContent = isRevealed ? (completed[index] ? "UNLOCKED" : "QUICK VIEW") : "LOCKED";
      if (isRevealed) visibleCards += 1;
    });

    if (bioProgress) bioProgress.textContent = `${visibleCards} / 4 cards ${quickView && !completed.every(Boolean) ? "visible" : "unlocked"}`;
    if (completeBadge) completeBadge.hidden = !completed[3];
  };

  const selectStage = (index) => {
    if (!unlocked[index]) return;
    activeStage = index;
    renderPipeline();
  };

  const completeStage = (index) => {
    if (completed[index]) return;
    completed[index] = true;
    if (index < stageNames.length - 1) {
      unlocked[index + 1] = true;
      activeStage = index + 1;
      setPipelineFeedback(`Stage ${String(index + 1).padStart(2, "0")} complete. Stage ${String(index + 2).padStart(2, "0")} is now active.`);
    } else {
      setPipelineFeedback("All four stages solved. 100% Pipeline Complete.");
    }
    renderPipeline();
  };

  stageButtons.forEach((button) => {
    button.addEventListener("click", () => selectStage(Number(button.dataset.stageSelect)));
  });

  pipeline.querySelector("[data-pipeline-bypass]")?.addEventListener("click", (event) => {
    unlocked.fill(true);
    quickView = true;
    const button = event.currentTarget;
    if (button instanceof HTMLButtonElement) {
      button.textContent = "All Stages Unlocked";
      button.disabled = true;
    }
    setPipelineFeedback("Quick view enabled. All stages and bio cards are available; solve Stage 04 to complete the pipeline.");
    renderPipeline();
  });

  const xorInputs = { A: 0, B: 0 };
  const xorButtons = [...pipeline.querySelectorAll("[data-xor-input]")];
  const xorBits = [...pipeline.querySelectorAll("[data-xor-bit]")];
  const xorTraces = [...pipeline.querySelectorAll("[data-xor-trace]")];
  const xorLed = pipeline.querySelector("[data-xor-led]");
  const xorOutput = pipeline.querySelector("[data-xor-output]");
  const xorFeedback = pipeline.querySelector("[data-xor-feedback]");

  xorButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const input = button.dataset.xorInput;
      if (input !== "A" && input !== "B") return;
      xorInputs[input] = xorInputs[input] ? 0 : 1;
      const output = xorInputs.A ^ xorInputs.B;
      button.setAttribute("aria-pressed", String(Boolean(xorInputs[input])));
      xorBits.find((bit) => bit.dataset.xorBit === input)?.replaceChildren(String(xorInputs[input]));
      xorTraces.forEach((trace) => {
        const traceName = trace.dataset.xorTrace;
        const active = traceName === "A" || traceName === "B" ? Boolean(xorInputs[traceName]) : Boolean(output);
        trace.classList.toggle("is-on", active);
      });
      xorLed?.classList.toggle("is-on", Boolean(output));
      xorLed?.setAttribute("aria-label", `XOR output is ${output}`);
      if (xorOutput) xorOutput.textContent = String(output);
      if (xorFeedback) xorFeedback.textContent = output
        ? "A XOR B = 1. Output lit."
        : "A XOR B = 0. Flip either switch to continue.";
      if (output) completeStage(0);
    });
  });

  const searchChoices = [...pipeline.querySelectorAll("[data-search-choice]")];
  const searchFeedback = pipeline.querySelector("[data-search-feedback]");
  const searchRetry = pipeline.querySelector("[data-search-retry]");
  let searchTarget = Math.floor(Math.random() * 7) + 1;
  let searchGuesses = 0;
  let searchOver = false;

  const resetSearch = () => {
    searchTarget = Math.floor(Math.random() * 7) + 1;
    searchGuesses = 0;
    searchOver = false;
    searchChoices.forEach((choice) => {
      choice.disabled = false;
      choice.classList.remove("is-guess", "is-found");
      choice.removeAttribute("aria-pressed");
    });
    if (searchRetry) searchRetry.hidden = true;
    if (searchFeedback) searchFeedback.textContent = "Target hidden. 3 guesses remaining.";
  };

  searchChoices.forEach((choice) => {
    choice.addEventListener("click", () => {
      if (searchOver) return;
      const guess = Number(choice.dataset.searchChoice);
      searchGuesses += 1;
      choice.disabled = true;
      choice.classList.add("is-guess");
      choice.setAttribute("aria-pressed", "true");
      if (guess === searchTarget) {
        searchOver = true;
        choice.classList.add("is-found");
        searchChoices.forEach((item) => { item.disabled = true; });
        if (searchFeedback) searchFeedback.textContent = `Found in ${searchGuesses} ${searchGuesses === 1 ? "guess" : "guesses"}!`;
        completeStage(1);
      } else if (searchGuesses === 3) {
        searchOver = true;
        searchChoices.forEach((item) => { item.disabled = true; });
        if (searchFeedback) searchFeedback.textContent = `${guess < searchTarget ? "Too low." : "Too high."} Out of guesses. The hidden index was ${searchTarget}.`;
        if (searchRetry) searchRetry.hidden = false;
      } else {
        const remaining = 3 - searchGuesses;
        if (searchFeedback) searchFeedback.textContent = `${guess < searchTarget ? "Too low." : "Too high."} ${remaining} ${remaining === 1 ? "guess" : "guesses"} remaining.`;
      }
    });
  });
  searchRetry?.addEventListener("click", resetSearch);

  const routeTiles = [...pipeline.querySelectorAll("[data-route-tile]")];
  const routeFeedback = pipeline.querySelector("[data-route-feedback]");
  const routeTurns = [1, 0, 1];
  const renderRoute = () => {
    let aligned = 0;
    routeTiles.forEach((tile, index) => {
      const horizontal = routeTurns[index] % 2 === 0;
      if (horizontal) aligned += 1;
      tile.dataset.turns = String(routeTurns[index]);
      tile.classList.toggle("is-aligned", horizontal);
      tile.setAttribute("aria-label", `Route tile ${index + 1}, ${horizontal ? "horizontal" : "vertical"}, rotate 90 degrees`);
    });
    if (routeFeedback) routeFeedback.textContent = aligned === 3
      ? "Route connected from Baku to Tbilisi."
      : `${aligned} of 3 route tiles aligned.`;
    if (aligned === 3) completeStage(2);
  };

  routeTiles.forEach((tile, index) => {
    tile.addEventListener("click", () => {
      routeTurns[index] = (routeTurns[index] + 1) % 4;
      renderRoute();
    });
  });
  renderRoute();

  const melodyNotes = ["do", "re", "mi", "sol"];
  const melodyFrequencies = { do: 261.63, re: 293.66, mi: 329.63, sol: 392 };
  const melodyPads = [...pipeline.querySelectorAll("[data-melody-pad]")];
  const melodySteps = [...pipeline.querySelectorAll("[data-melody-step]")];
  const melodyFeedback = pipeline.querySelector("[data-melody-feedback]");
  let melodyProgress = 0;
  let melodyBusy = false;
  let audioContext;

  const playTone = async (note) => {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) throw new Error("Web Audio is not supported in this browser.");
    audioContext ??= new AudioContextConstructor();
    if (audioContext.state === "suspended") await audioContext.resume();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const start = audioContext.currentTime;
    oscillator.type = "sine";
    oscillator.frequency.value = melodyFrequencies[note];
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.12, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.25);
  };

  const renderMelody = () => {
    melodySteps.forEach((step, index) => {
      step.classList.toggle("is-done", index < melodyProgress);
      step.classList.toggle("is-current", index === melodyProgress && melodyProgress < melodyNotes.length);
    });
  };

  melodyPads.forEach((pad) => {
    pad.addEventListener("click", async () => {
      if (melodyBusy) return;
      const note = pad.dataset.melodyPad;
      if (!note || !(note in melodyFrequencies)) return;
      melodyBusy = true;
      melodyPads.forEach((item) => { item.disabled = true; });
      pad.classList.add("is-playing");
      try {
        await playTone(note);
        pad.classList.remove("is-playing");
        if (completed[3]) {
          if (melodyFeedback) melodyFeedback.textContent = "Phrase complete. You can play the tones again.";
          return;
        }
        if (note === melodyNotes[melodyProgress]) {
          melodyProgress += 1;
          renderMelody();
          if (melodyProgress === melodyNotes.length) {
            if (melodyFeedback) melodyFeedback.textContent = "Phrase complete. Stage 04 solved.";
            completeStage(3);
          } else if (melodyFeedback) {
            melodyFeedback.textContent = `${melodyProgress} of 4 notes played.`;
          }
        } else {
          melodyProgress = note === melodyNotes[0] ? 1 : 0;
          renderMelody();
          if (melodyFeedback) melodyFeedback.textContent = melodyProgress
            ? "Correct first note. Continue with Re."
            : "Not that note. The phrase has reset; start with Do / Mayə.";
        }
      } catch (error) {
        if (melodyFeedback) melodyFeedback.textContent = `Audio playback failed: ${error instanceof Error ? error.message : "unknown error"}`;
      } finally {
        pad.classList.remove("is-playing");
        melodyBusy = false;
        melodyPads.forEach((item) => { item.disabled = false; });
      }
    });
  });

  renderPipeline();
}
