const journey = document.querySelector("[data-journey-game]");

if (journey) {
  const canvas = journey.querySelector("[data-journey-canvas]");
  const context = canvas?.getContext("2d");
  const milestoneButtons = [...journey.querySelectorAll("[data-journey-stage]")];
  const transcriptItems = [...journey.querySelectorAll(".journey-transcript li")];
  const locationLabel = journey.querySelector("[data-journey-location]");
  const progressLabel = journey.querySelector("[data-journey-progress]");
  const title = journey.querySelector("[data-journey-title]");
  const detail = journey.querySelector("[data-journey-detail]");
  const announcement = journey.querySelector("[data-journey-announcement]");
  const interactionHint = journey.querySelector("[data-journey-interaction-hint]");
  const interactionName = journey.querySelector("[data-journey-interaction-name]");
  const interactionButton = journey.querySelector("[data-journey-interact]");
  const infoCard = journey.querySelector("[data-journey-card]");
  const infoCardContent = journey.querySelector(".journey-card-content");
  const infoCardTitle = journey.querySelector("[data-journey-card-title]");
  const infoCardDetail = journey.querySelector("[data-journey-card-detail]");
  const hourProjectsLink = journey.querySelector("[data-journey-hour-projects]");
  const fritlPhoto = journey.querySelector("[data-journey-fritl-photo]");
  const adaPhoto = journey.querySelector("[data-journey-ada-photo]");
  const rfoPhoto = journey.querySelector("[data-journey-rfo-photo]");
  const hourPhoto = journey.querySelector("[data-journey-hour-photo]");
  const infoCardClose = journey.querySelector("[data-journey-card-close]");
  const floor = 300;
  const viewWidth = 960;
  const viewHeight = 360;
  const worldWidth = 3300;
  const playerWidth = 24;
  const playerHeight = 36;
  const gaps = [[660, 748], [1270, 1360], [1900, 1990], [2530, 2620]];
  const stagePositions = [390, 970, 1550, 2140, 2810];
  const adaPlatformCenter = (gaps[0][1] + gaps[1][0]) / 2;
  const stages = milestoneButtons.map((button, index) => ({
    name: button.querySelector("strong")?.textContent?.trim() ?? `Milestone ${index + 1}`,
    title: transcriptItems[index]?.querySelector("strong")?.textContent?.trim() ?? "Journey milestone",
    detail: transcriptItems[index]?.querySelector("p")?.textContent?.trim() ?? "",
    short: ["FRİTL", "ADA", "RFO", "ICPC", "HOUR OF AI"][index],
    x: stagePositions[index],
  }));
  const palettes = [
    ["#172820", "#405d44", "#68834f"],
    ["#182932", "#3b6570", "#6e9470"],
    ["#27233b", "#63537b", "#a78357"],
    ["#172c34", "#3c6471", "#8b9b61"],
    ["#332335", "#775166", "#b67b50"],
  ];
  const adaCampusImage = new Image();
  adaCampusImage.src = "assets/images/ada-campus-pixel.png";
  const adaCampusHeight = 270;
  const adaCampusWidth = 435;
  const fritlCampusImage = new Image();
  fritlCampusImage.src = "assets/images/fritl-campus-pixel.png";
  const fritlCampusWidth = 540;
  const fritlCampusHeight = 191;
  const playerImage = new Image();
  playerImage.src = "assets/images/player-pixel.png";
  const hourOfAiLogo = new Image();
  hourOfAiLogo.src = "assets/images/hour-of-ai-logo-pixel.png";
  const flagPositions = [
    gaps[0][0] / 2,
    adaPlatformCenter,
    (gaps[1][1] + gaps[2][0]) / 2,
    (gaps[2][1] + gaps[3][0]) / 2,
    (gaps[3][1] + worldWidth) / 2,
  ];
  const input = { left: false, right: false };
  const player = { x: 70, y: floor - playerHeight, velocityY: 0, grounded: true };
  let currentStage = 0;
  let checkpointX = player.x;
  let cameraX = 0;
  let finished = false;
  let nearbyFlagIndex = -1;
  let cardOpen = false;

  const setStage = (index, shouldAnnounce = true) => {
    currentStage = index;
    const stage = stages[index];
    if (locationLabel) locationLabel.textContent = stage.short;
    if (progressLabel) progressLabel.textContent = `${String(index + 1).padStart(2, "0")} / ${String(stages.length).padStart(2, "0")}`;
    if (title) title.textContent = stage.title;
    if (detail) detail.textContent = stage.detail;
    milestoneButtons.forEach((button, buttonIndex) => {
      if (buttonIndex === index) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    });
    if (shouldAnnounce && announcement) announcement.textContent = `Milestone ${index + 1} of ${stages.length}: ${stage.title}. ${stage.detail}`;
  };

  const jump = () => {
    if (!cardOpen && player.grounded) {
      player.velocityY = -10.5;
      player.grounded = false;
      requestFrame();
    }
  };

  const overGap = (x) => gaps.some(([start, end]) => x > start && x < end);

  const updateInteraction = () => {
    const playerCenterX = player.x + playerWidth / 2;
    nearbyFlagIndex = player.grounded
      ? flagPositions.findIndex((flagX, index) => index <= currentStage && Math.abs(playerCenterX - flagX) <= 72)
      : -1;
    const canOpenCard = nearbyFlagIndex >= 0 && !cardOpen;
    if (interactionHint) interactionHint.hidden = !canOpenCard;
    if (interactionName) interactionName.textContent = nearbyFlagIndex >= 0 ? stages[nearbyFlagIndex].title : "";
    if (interactionButton) interactionButton.disabled = !canOpenCard;
  };

  const closeCard = (restoreCanvasFocus = true) => {
    if (!cardOpen) return;
    cardOpen = false;
    if (infoCard) infoCard.hidden = true;
    updateInteraction();
    if (restoreCanvasFocus) canvas?.focus({ preventScroll: true });
    requestFrame();
  };

  const openCard = () => {
    if (nearbyFlagIndex < 0 || cardOpen) return;
    const stage = stages[nearbyFlagIndex];
    if (infoCardTitle) infoCardTitle.textContent = stage.title;
    if (infoCardDetail) infoCardDetail.textContent = stage.detail;
    if (fritlPhoto) fritlPhoto.hidden = nearbyFlagIndex !== 0;
    if (adaPhoto) adaPhoto.hidden = nearbyFlagIndex !== 1;
    if (rfoPhoto) rfoPhoto.hidden = nearbyFlagIndex !== 2;
    if (hourPhoto) hourPhoto.hidden = nearbyFlagIndex !== 4;
    if (hourProjectsLink) hourProjectsLink.hidden = nearbyFlagIndex !== 4;
    cardOpen = true;
    if (infoCard) infoCard.hidden = false;
    input.left = false;
    input.right = false;
    updateInteraction();
    infoCardClose?.focus({ preventScroll: true });
  };

  infoCardClose?.addEventListener("click", () => closeCard());
  infoCard?.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      const focusTargets = [
        infoCardContent,
        ...(hourProjectsLink && !hourProjectsLink.hidden ? [hourProjectsLink] : []),
        infoCardClose,
      ];
      const currentIndex = focusTargets.indexOf(event.target);
      const nextIndex =
        (currentIndex + (event.shiftKey ? -1 : 1) + focusTargets.length) % focusTargets.length;
      const nextTarget = focusTargets[nextIndex];
      nextTarget?.focus({ preventScroll: true });
      return;
    }
    if (event.key === "Escape" || event.key.toLowerCase() === "e") {
      event.preventDefault();
      closeCard();
    }
  });
  interactionButton?.addEventListener("click", openCard);

  const reset = () => {
    input.left = false;
    input.right = false;
    cardOpen = false;
    nearbyFlagIndex = -1;
    if (infoCard) infoCard.hidden = true;
    player.x = 70;
    player.y = floor - playerHeight;
    player.velocityY = 0;
    player.grounded = true;
    checkpointX = player.x;
    cameraX = 0;
    finished = false;
    setStage(0, false);
    if (announcement) announcement.textContent = "My journey restarted. Explore the milestones.";
  };

  const drawBackground = () => {
    const activePaletteIndex = Math.min(stages.length - 1, Math.max(0, Math.floor((cameraX + viewWidth / 2) / (worldWidth / stages.length))));
    const palette = palettes[activePaletteIndex];
    const gradient = context.createLinearGradient(0, 0, 0, floor);
    gradient.addColorStop(0, palette[0]);
    gradient.addColorStop(1, palette[1]);
    context.fillStyle = gradient;
    context.fillRect(0, 0, viewWidth, floor);

    context.fillStyle = "rgba(239, 218, 154, .82)";
    context.fillRect(730, 46, 34, 34);
    context.fillStyle = "rgba(230, 242, 210, .08)";
    for (let index = 0; index < 8; index += 1) {
      const x = ((index * 157 - cameraX * 0.18) % (viewWidth + 120) + viewWidth + 120) % (viewWidth + 120) - 60;
      const height = 50 + (index % 4) * 21;
      context.fillRect(x, floor - height - 20, 42 + (index % 3) * 17, height);
      context.fillStyle = "rgba(240, 242, 236, .12)";
      for (let row = 0; row < 3; row += 1) context.fillRect(x + 8 + row * 12, floor - height + 4, 4, 6);
      context.fillStyle = "rgba(230, 242, 210, .08)";
    }
    context.fillStyle = "rgba(18, 30, 23, .28)";
    context.fillRect(0, floor - 18, viewWidth, 18);
  };

  const drawAdaCampusImage = (x) => {
    if (!adaCampusImage.complete || !adaCampusImage.naturalWidth) return;
    context.save();
    context.imageSmoothingEnabled = false;
    context.drawImage(adaCampusImage, x - adaCampusWidth / 2, floor - adaCampusHeight, adaCampusWidth, adaCampusHeight);
    context.restore();
  };

  const drawFritlCampusImage = (x) => {
    if (!fritlCampusImage.complete || !fritlCampusImage.naturalWidth) return;
    context.save();
    context.imageSmoothingEnabled = false;
    context.drawImage(
      fritlCampusImage,
      Math.round(x - fritlCampusWidth / 2),
      floor - fritlCampusHeight,
      fritlCampusWidth,
      fritlCampusHeight
    );
    context.restore();
  };

  adaCampusImage.addEventListener("load", () => requestFrame());
  adaCampusImage.addEventListener("error", () => {
    if (announcement) announcement.textContent = "My ADA pixel-art image could not be loaded.";
  });

  fritlCampusImage.addEventListener("load", () => requestFrame());
  fritlCampusImage.addEventListener("error", () => {
    if (announcement) announcement.textContent = "My FRİTL pixel-art image could not be loaded.";
  });

  playerImage.addEventListener("load", () => requestFrame());
  playerImage.addEventListener("error", () => {
    if (announcement) announcement.textContent = "My player pixel-art image could not be loaded.";
  });

  hourOfAiLogo.addEventListener("load", () => requestFrame());
  hourOfAiLogo.addEventListener("error", () => {
    if (announcement) announcement.textContent = "The Hour of AI logo could not be loaded.";
  });

  const drawLandmark = (stage, index) => {
    const x = Math.round(stage.x - cameraX);
    const margin = index === 0 ? fritlCampusWidth / 2 : index === 1 ? 400 : 180;
    const markerX = flagPositions[index] - cameraX;
    if (x < -margin || x > viewWidth + margin) return;

    if (index === 0) {
      drawFritlCampusImage(x);
    } else if (index === 1) {
      drawAdaCampusImage(x + adaPlatformCenter - stage.x);
    } else if (index === 2) {
      context.fillStyle = "#a78357";
      context.fillRect(x - 48, floor - 36, 30, 36);
      context.fillStyle = "#c5a35d";
      context.fillRect(x - 14, floor - 56, 30, 56);
      context.fillStyle = "#89734f";
      context.fillRect(x + 20, floor - 27, 30, 27);
      context.fillStyle = "#f1d27c";
      context.beginPath();
      context.arc(x + 1, floor - 72, 9, 0, Math.PI * 2);
      context.fill();
    } else if (index === 3) {
      context.fillStyle = "#263c43";
      context.fillRect(x - 48, floor - 83, 96, 65);
      context.fillStyle = "#9cc8b3";
      context.fillRect(x - 42, floor - 77, 84, 52);
      context.fillStyle = "#253628";
      context.fillRect(x - 33, floor - 66, 42, 4);
      context.fillRect(x - 33, floor - 55, 59, 4);
      context.fillStyle = "#c4f06a";
      context.fillRect(x - 33, floor - 44, 30, 4);
      context.fillStyle = "#89948b";
      context.beginPath();
      context.moveTo(x - 58, floor - 18);
      context.lineTo(x + 58, floor - 18);
      context.lineTo(x + 44, floor - 8);
      context.lineTo(x - 44, floor - 8);
      context.closePath();
      context.fill();
    } else if (index === 4) {
      if (hourOfAiLogo.complete && hourOfAiLogo.naturalWidth) {
        context.save();
        context.imageSmoothingEnabled = false;
        context.drawImage(hourOfAiLogo, Math.round(markerX + 80), floor - 72, 72, 72);
        context.restore();
      }
    } else {
      context.save();
      context.translate(x, floor - 32);
      context.rotate(-0.45);
      context.fillStyle = "#b87a4c";
      context.beginPath();
      context.ellipse(0, 3, 12, 17, 0, 0, Math.PI * 2);
      context.ellipse(0, 19, 9, 11, 0, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#ead19a";
      context.fillRect(-3, -52, 6, 58);
      context.fillRect(-5, -57, 10, 8);
      context.fillStyle = "#382e2c";
      context.beginPath();
      context.arc(0, 8, 2, 0, Math.PI * 2);
      context.fill();
      context.restore();
    }
    if (index !== 1 && index !== 4) {
      context.fillStyle = index === 0 ? "#e9eddd" : "#142018";
      context.font = "bold 12px monospace";
      context.textAlign = "center";
      const labelY = index === 0 ? floor - fritlCampusHeight - 8 : floor - 95;
      context.fillText(stage.short, x, labelY);
    }

    context.fillStyle = "#293a31";
    context.fillRect(markerX, floor - 60, 3, 60);
    context.fillStyle = index <= currentStage ? "#c4f06a" : "#87917f";
    context.beginPath();
    context.moveTo(markerX + 3, floor - 58);
    context.lineTo(markerX + 36, floor - 48);
    context.lineTo(markerX + 3, floor - 35);
    context.closePath();
    context.fill();
    if (index > 1 && index !== 4) {
      context.fillStyle = "#e9eddd";
      context.font = "10px monospace";
      context.textAlign = "center";
      context.fillText(`${String(index + 1).padStart(2, "0")}  ${stage.short}`, markerX + 19, floor - 18);
    }
  };

  const drawGround = () => {
    context.fillStyle = "#253628";
    context.fillRect(0, floor, viewWidth, viewHeight - floor);
    context.fillStyle = "#82995a";
    context.fillRect(0, floor, viewWidth, 7);
    context.fillStyle = "rgba(15, 23, 18, .32)";
    for (let worldX = 0; worldX < worldWidth; worldX += 36) {
      if (overGap(worldX + 18)) continue;
      const screenX = worldX - cameraX;
      if (screenX > -36 && screenX < viewWidth) context.fillRect(screenX, floor + 18 + (worldX % 3) * 8, 14, 3);
    }
    context.fillStyle = "#17231b";
    gaps.forEach(([start, end]) => {
      const x = start - cameraX;
      context.fillRect(x, floor, end - start, viewHeight - floor);
      context.fillStyle = "#bb8059";
      context.fillRect(x, floor, 5, 6);
      context.fillRect(end - cameraX - 5, floor, 5, 6);
      context.fillStyle = "#17231b";
    });
  };

  const drawPlayer = () => {
    const x = Math.round(player.x - cameraX);
    const y = Math.round(player.y);
    if (!playerImage.complete || !playerImage.naturalWidth) return;
    context.save();
    context.imageSmoothingEnabled = false;
    context.drawImage(playerImage, x, y, playerWidth, playerHeight);
    context.restore();
  };

  const draw = () => {
    if (!context) return;
    drawBackground();
    for (let index = 0; index < stages.length; index += 1) drawLandmark(stages[index], index);
    drawGround();
    drawPlayer();
    if (finished) {
      context.fillStyle = "rgba(15, 20, 16, .78)";
      context.fillRect(310, 24, 340, 42);
      context.fillStyle = "#c4f06a";
      context.font = "bold 16px monospace";
      context.textAlign = "center";
      context.fillText("JOURNEY COMPLETE!", viewWidth / 2, 51);
    }
  };

  const update = (frameScale) => {
    if (cardOpen) return;
    if (input.left) player.x -= 3.4 * frameScale;
    if (input.right) player.x += 3.4 * frameScale;
    player.x = Math.max(0, Math.min(worldWidth - playerWidth, player.x));

    player.velocityY += 0.55 * frameScale;
    player.y += player.velocityY * frameScale;
    player.grounded = false;
    if (!overGap(player.x + playerWidth / 2) && player.y + playerHeight >= floor && player.velocityY >= 0) {
      player.y = floor - playerHeight;
      player.velocityY = 0;
      player.grounded = true;
    }

    if (player.y > viewHeight + 50) {
      player.x = checkpointX;
      player.y = floor - playerHeight;
      player.velocityY = 0;
      player.grounded = true;
      if (announcement) announcement.textContent = `Back to ${stages[currentStage].title}. Keep going!`;
    }

    for (let index = currentStage + 1; index < stages.length; index += 1) {
      if (player.x + playerWidth >= stages[index].x) {
        checkpointX = stages[index].x + 30;
        setStage(index);
      } else break;
    }

    if (!finished && player.x >= worldWidth - 120) {
      finished = true;
      if (announcement) announcement.textContent = "Journey complete! Thanks for playing and learning more about me.";
    }

    const targetCameraX = Math.max(0, Math.min(worldWidth - viewWidth, player.x - viewWidth * 0.38));
    cameraX += (targetCameraX - cameraX) * (1 - 0.88 ** frameScale);
    updateInteraction();
  };

  let previousFrameTime = 0;
  let animationFrame = 0;
  const frame = (time) => {
    animationFrame = 0;
    const frameScale = previousFrameTime ? Math.min((time - previousFrameTime) / (1000 / 60), 2) : 1;
    previousFrameTime = time;
    update(frameScale);
    draw();
    const targetCameraX = Math.max(0, Math.min(worldWidth - viewWidth, player.x - viewWidth * 0.38));
    if (input.left || input.right || !player.grounded || Math.abs(targetCameraX - cameraX) > 0.3) requestFrame();
  };
  function requestFrame() {
    if (!animationFrame) animationFrame = window.requestAnimationFrame(frame);
  }

  canvas?.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && cardOpen) {
      event.preventDefault();
      closeCard();
      return;
    }
    if (event.key.toLowerCase() === "e" && nearbyFlagIndex >= 0) {
      event.preventDefault();
      openCard();
      return;
    }
    if (["ArrowLeft", "ArrowRight", "ArrowUp", " ", "a", "A", "d", "D", "w", "W"].includes(event.key)) event.preventDefault();
    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") input.left = true;
    if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") input.right = true;
    if (event.key === "ArrowUp" || event.key === " " || event.key.toLowerCase() === "w") jump();
    requestFrame();
  });
  canvas?.addEventListener("keyup", (event) => {
    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") input.left = false;
    if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") input.right = false;
  });
  canvas?.addEventListener("pointerdown", () => canvas.focus({ preventScroll: true }));
  window.addEventListener("blur", () => { input.left = false; input.right = false; });

  journey.querySelectorAll("[data-journey-move]").forEach((button) => {
    const direction = button.dataset.journeyMove;
    if (direction !== "left" && direction !== "right") return;
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      if (cardOpen) return;
      button.setPointerCapture(event.pointerId);
      input[direction] = true;
      requestFrame();
    });
    const stop = () => { input[direction] = false; };
    button.addEventListener("pointerup", stop);
    button.addEventListener("pointercancel", stop);
    button.addEventListener("lostpointercapture", stop);
  });
  journey.querySelector("[data-journey-jump]")?.addEventListener("click", jump);

  milestoneButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      closeCard(false);
      player.x = stages[index].x + 18;
      player.y = floor - playerHeight;
      player.velocityY = 0;
      player.grounded = true;
      checkpointX = player.x;
      finished = false;
      setStage(index);
      requestFrame();
    });
  });
  journey.querySelector("[data-journey-restart]")?.addEventListener("click", () => {
    reset();
    requestFrame();
  });
  setStage(0, false);
  draw();
}
