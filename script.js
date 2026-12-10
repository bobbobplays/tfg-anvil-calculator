const darkModeIcon = `<svg width="24" height="24" viewBox="0 0 24 24" fill="#cccccc" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M20.958 15.325c.204-.486-.379-.9-.868-.684a7.684 7.684 0 0 1-3.101.648c-4.185 0-7.577-3.324-7.577-7.425a7.28 7.28 0 0 1 1.134-3.91c.284-.448-.057-1.068-.577-.936C5.96 4.041 3 7.613 3 11.862C3 16.909 7.175 21 12.326 21c3.9 0 7.24-2.345 8.632-5.675Z"/><path fill="currentColor" d="M15.611 3.103c-.53-.354-1.162.278-.809.808l.63.945a2.332 2.332 0 0 1 0 2.588l-.63.945c-.353.53.28 1.162.81.808l.944-.63a2.332 2.332 0 0 1 2.588 0l.945.63c.53.354 1.162-.278.808-.808l-.63-.945a2.332 2.332 0 0 1 0-2.588l.63-.945c.354-.53-.278-1.162-.809-.808l-.944.63a2.332 2.332 0 0 1-2.588 0l-.945-.63Z"/></svg>`;

const lightModeIcon = `<svg width="24" height="24" viewBox="0 0 24 24" fill="#333" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M12 1.25a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-1.5 0V2a.75.75 0 0 1 .75-.75Z"/><path fill="currentColor" fill-rule="evenodd" d="M6.25 12a5.75 5.75 0 1 1 11.5 0a5.75 5.75 0 0 1-11.5 0ZM12 7.75a4.25 4.25 0 1 0 0 8.5a4.25 4.25 0 0 0 0-8.5Z" clip-rule="evenodd"/><path fill="currentColor" d="M5.46 4.399a.75.75 0 0 0-1.061 1.06l.707.707a.75.75 0 1 0 1.06-1.06l-.707-.707ZM22.75 12a.75.75 0 0 1-.75.75h-1a.75.75 0 0 1 0-1.5h1a.75.75 0 0 1 .75.75Zm-3.149-6.54a.75.75 0 1 0-1.06-1.061l-.707.707a.75.75 0 1 0 1.06 1.06l.707-.707ZM12 20.25a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-1.5 0v-1a.75.75 0 0 1 .75-.75Zm6.894-2.416a.75.75 0 1 0-1.06 1.06l.707.707a.75.75 0 1 0 1.06-1.06l-.707-.707ZM3.75 12a.75.75 0 0 1-.75.75H2a.75.75 0 0 1 0-1.5h1a.75.75 0 0 1 .75.75Zm2.416 6.894a.75.75 0 0 0-1.06-1.06l-.707.707a.75.75 0 0 0 1.06 1.06l.707-.707Z"/></svg>`;

document.addEventListener('DOMContentLoaded', function() {
  initializeMode();

  document.querySelectorAll('.action-icon').forEach(icon => {
    icon.src = 'https://raw.githubusercontent.com/AdrianMiller99/tfg-anvil-calculator/main/res/empty.png';
    icon.setAttribute('data-action', '');
  });

  document.querySelectorAll('.priority').forEach(select => {
    select.selectedIndex = 0;
  });

  document.getElementById('starting-value').value = '0';
  document.getElementById('target-value').value = '';
  document.getElementById('result').classList.remove('visible');
});

// Event listener for the dark mode toggle switch
document.getElementById('mode-toggle-checkbox').addEventListener('change', function () {
  if (this.checked) {
    document.body.classList.remove('light-mode');
    document.body.classList.add('dark-mode');
    localStorage.setItem('darkMode', 'true');
    updateGitHubIconColor(true);
  } else {
    document.body.classList.remove('dark-mode');
    document.body.classList.add('light-mode');
    localStorage.setItem('darkMode', 'false');
    updateGitHubIconColor(false);
  }
  updateModeIcon();
});

// Function to update the mode icon
function updateModeIcon() {
  const isDarkMode = document.body.classList.contains('dark-mode');
  const modeIcon = document.getElementById('mode-icon');
  modeIcon.innerHTML = isDarkMode ? darkModeIcon : lightModeIcon;
}

// Set dark mode as default and handle mode persistence
function initializeMode() {
  const storedMode = localStorage.getItem('darkMode');
  const darkModeEnabled = storedMode === null ? true : storedMode === 'true';
  const modeToggle = document.getElementById('mode-toggle-checkbox');

  if (darkModeEnabled) {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
    modeToggle.checked = true;
    updateGitHubIconColor(true);
  } else {
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
    modeToggle.checked = false;
    updateGitHubIconColor(false);
  }
  updateModeIcon();
}

// Helper function to create an image element for a given action
function createActionImage(action) {
  const img = document.createElement("img");
  img.src = `` + (action === 'draw' ? 'draw-custom.svg' : `https://raw.githubusercontent.com/AdrianMiller99/tfg-anvil-calculator/main/res/${action}.png`) + ``;  // Assuming all images are named after the action
  img.alt = action;
  const capitalizedAction = action.charAt(0).toUpperCase() + action.slice(1);
  img.title = capitalizedAction;
  img.classList.add("result-icon");
  return img;
}

// Function to apply tooltips to existing action icons in the instruction set and popup
function applyTooltipToIcon(iconElement) {
  const action = iconElement.getAttribute("data-action");
  if (action) {
    const capitalizedAction = action.charAt(0).toUpperCase() + action.slice(1);
    iconElement.title = capitalizedAction;
  } else if (action === "") {
    iconElement.title = "None";
  }
}

document.getElementById("calculate-button").addEventListener("click", function() {
  const startingValueInput = document.getElementById("starting-value");
  const startingValue = startingValueInput.value.trim() === "" ? 0 : Number(startingValueInput.value);
  if (startingValueInput.value.trim() === "") startingValueInput.value = "0";
  const targetValueInput = document.getElementById("target-value");
  const targetValue = targetValueInput.value.trim() === "" ? NaN : Number(targetValueInput.value);
  const errorElement = document.getElementById("calculation-error");
  errorElement.textContent = "";
  const MAX_CALCULATION_VALUE = 10000;
  if (!Number.isSafeInteger(startingValue) || startingValue < 0 || startingValue > MAX_CALCULATION_VALUE ||
      !Number.isSafeInteger(targetValue) || targetValue < 0 || targetValue > MAX_CALCULATION_VALUE) {
    errorElement.textContent = "Enter whole-number starting and target values between 0 and 10,000.";
    return;
  }

  // Collect and filter instructions
  const instructions = [];
  document.querySelectorAll("[class^='instruction-set']").forEach((set) => {
    const actionElement = set.querySelector(".action-icon");
    const action = actionElement.getAttribute("data-action");
    const priority = set.querySelector(".priority").value;
    if (action && priority) {
      instructions.push({ action, priority });
    }
  });

  // Action values
  const actions = {
    punch: 2,
    bend: 7,
    upset: 13,
    shrink: 16,
    hit1: -3,
    hit2: -6,
    hit3: -9,
    draw: -15
  };

  function findSetupActions(startingValue, preTargetValue) {
    // Three instruction slots can add at most 45 negative value, so this
    // bound keeps the search finite while covering every valid instruction set.
    if (!Number.isSafeInteger(preTargetValue) || preTargetValue < 0 ||
        preTargetValue > MAX_CALCULATION_VALUE + 45) return null;
    if (startingValue === preTargetValue) return [];

    const maxValue = Math.max(startingValue, preTargetValue) + 16;
    const queue = [startingValue];
    const previous = new Map([[startingValue, null]]);
    const previousAction = new Map();

    for (let head = 0; head < queue.length; head++) {
      const current = queue[head];
      if (current === preTargetValue) break;

      for (const [action, amount] of Object.entries(actions)) {
        const next = current + amount;
        if (next < 0 || next > maxValue || previous.has(next)) continue;
        previous.set(next, current);
        previousAction.set(next, action);
        queue.push(next);
      }
    }

    if (!previous.has(preTargetValue)) return null;

    const setupActions = [];
    let current = preTargetValue;
    while (current !== startingValue) {
      setupActions.push(previousAction.get(current));
      current = previous.get(current);
    }
    return setupActions.reverse();
  }

  function calculateSetupActions(startingValue, targetValue, instructions) {
    // A Hit can be -3, -6, or -9. Try each valid combination and choose
    // the one that produces the shortest setup sequence.
    let best = null;

    function searchInstructions(index, instructionSum, resolvedInstructions) {
      if (index === instructions.length) {
        const preTargetValue = targetValue - instructionSum;
        const setupActions = findSetupActions(startingValue, preTargetValue);
        if (setupActions !== null &&
            (best === null || setupActions.length < best.setupActions.length)) {
          best = { setupActions, instructions: resolvedInstructions };
        }
        return;
      }

      const instruction = instructions[index];
      if (instruction.action === "hit") {
        for (const hitAction of ["hit1", "hit2", "hit3"]) {
          searchInstructions(
            index + 1,
            instructionSum + actions[hitAction],
            [...resolvedInstructions, { ...instruction, action: hitAction }]
          );
        }
        return;
      }

      const amount = actions[instruction.action];
      if (!Number.isFinite(amount)) return;
      searchInstructions(
        index + 1,
        instructionSum + amount,
        [...resolvedInstructions, { ...instruction }]
      );
    }

    searchInstructions(0, 0, []);
    if (best === null) return null;

    instructions.splice(0, instructions.length, ...best.instructions);
    return best.setupActions;
  }

  function sortInstructions(instructions) {
    const last = instructions.filter(i => i.priority === 'last');
    const secondLast = instructions.filter(i => i.priority === 'second-last');
    const thirdLast = instructions.filter(i => i.priority === 'third-last');
    const notLast = instructions.filter(i => i.priority === 'not-last');
    const anyPriority = instructions.filter(i => i.priority === 'any');

    let sortedInstructions = [...thirdLast, ...secondLast, ...notLast, ...last];

    if (anyPriority.length > 0) {
      const anyHits = anyPriority.map(i => i);

      let insertionPoint = 0;
      if (last.length > 0 && secondLast.length > 0) {
        insertionPoint = sortedInstructions.length - last.length - secondLast.length;
      } else if (last.length > 0) {
        insertionPoint = sortedInstructions.length - last.length;
      } else {
        insertionPoint = sortedInstructions.length;
      }

      sortedInstructions.splice(insertionPoint, 0, ...anyHits);
    }

    return sortedInstructions;
  }

  const setupActions = calculateSetupActions(startingValue, targetValue, instructions);
  if (setupActions === null) {
    errorElement.textContent = "No valid setup sequence was found for those values and instructions.";
    return;
  }
  const sortedInstructions = sortInstructions(instructions);

  // Display results as images
  const setupContainer = document.getElementById("setup-actions");
  const finalContainer = document.getElementById("final-actions");

  // Clear previous results
  setupContainer.innerHTML = "";
  finalContainer.innerHTML = "";

  // Append setup actions as images
  setupActions.forEach(action => {
    setupContainer.appendChild(createActionImage(action));
  });

  // Append final instructions as images
  sortedInstructions.forEach(instr => {
    finalContainer.appendChild(createActionImage(instr.action));
  });

  // Show the result card with a transition
  const resultCard = document.getElementById("result");
  resultCard.classList.add("visible");
});

// Single function to manage icon selection
function setupInstructionListener(selector) {
  const icon = document.querySelector(selector + ' .action-icon');
  const container = document.querySelector('.container');
  const popup = document.getElementById('action-popup');
  const popupContent = document.querySelector('.action-popup-content');
  const header = document.querySelector('.app-header');


  icon.addEventListener('click', function() {
    const currentIcon = this;
    popup.classList.remove('hidden');
    container.classList.add('blurred');

    // Remove all existing listeners on popup icons
    document.querySelectorAll('.popup-action-icon').forEach(popupIcon => {
      popupIcon.onclick = null;
    });

    // Add listener to popup icons for the current selection
    document.querySelectorAll('.popup-action-icon').forEach(popupIcon => {
      // Apply tooltip to each popup icon
      applyTooltipToIcon(popupIcon);

      popupIcon.onclick = function() {
        currentIcon.src = this.src;
        currentIcon.setAttribute('data-action', this.getAttribute('data-action'));
        closePopup();
      };
    });

    // Close popup when clicking outside of it
    function handleOutsideClick(event) {
      if (!popupContent.contains(event.target) &&
          !icon.contains(event.target) &&
          !header.contains(event.target)) {
        closePopup();
      }
    }

    document.addEventListener('click', handleOutsideClick);

    function closePopup() {
      popup.classList.add('hidden');
      container.classList.remove('blurred');
      document.removeEventListener('click', handleOutsideClick);
    }

    document.getElementById('close-popup').onclick = closePopup;
  });

  // Apply tooltip to the instruction set icon on load
  applyTooltipToIcon(icon);
}

// Function to reset all inputs and selections
function resetPage() {
  // Reset value inputs
  document.getElementById('starting-value').value = '0';
  document.getElementById('target-value').value = '';

  // Reset instruction sets
  document.querySelectorAll('.instruction-set').forEach(set => {
    const actionIcon = set.querySelector('.action-icon');
    actionIcon.src = 'https://raw.githubusercontent.com/AdrianMiller99/tfg-anvil-calculator/main/res/empty.png';
    actionIcon.setAttribute('data-action', '');
    actionIcon.title = 'None';

    const prioritySelect = set.querySelector('.priority');
    if (prioritySelect) {
      prioritySelect.selectedIndex = 0;
    }
  });

  // Hide result card
  const resultCard = document.getElementById('result');
  resultCard.classList.remove('visible');

  // Clear setup and final actions
  document.getElementById('setup-actions').innerHTML = '';
  document.getElementById('final-actions').innerHTML = '';
}

function updateGitHubIconColor(isDarkMode) {
  const githubIcon = document.getElementById('github-icon');
  if (githubIcon) {
    githubIcon.style.fill = isDarkMode ? '#ffffff' : '#24292f';
  }
}

// Call resetPage on window load
window.addEventListener('load', resetPage);

// Apply listeners to each instruction set
setupInstructionListener('.instruction-set-1');
setupInstructionListener('.instruction-set-2');
setupInstructionListener('.instruction-set-3');





// Saved recipes: recipes are stored in this browser using localStorage.
const SAVED_RECIPES_KEY = "tfgAnvilCalculator.savedRecipes.v1";
const SAVED_RECIPES_COLLAPSED_KEY = "tfgAnvilCalculator.savedRecipesCollapsed";

function readSavedRecipes() {
  try {
    const recipes = JSON.parse(localStorage.getItem(SAVED_RECIPES_KEY) || "[]");
    return Array.isArray(recipes) ? recipes : [];
  } catch {
    return [];
  }
}

function writeSavedRecipes(recipes) {
  localStorage.setItem(SAVED_RECIPES_KEY, JSON.stringify(recipes));
}

function getCurrentRecipeData(name) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    startingValue: document.getElementById("starting-value").value,
    targetValue: document.getElementById("target-value").value,
    instructions: Array.from(document.querySelectorAll(".instruction-set")).map(set => ({
      action: set.querySelector(".action-icon").getAttribute("data-action") || "",
      priority: set.querySelector(".priority").value
    }))
  };
}

function renderSavedRecipes() {
  const list = document.getElementById("saved-recipes-list");
  if (!list) return;

  const recipes = readSavedRecipes();
  list.replaceChildren();

  if (recipes.length === 0) {
    const empty = document.createElement("p");
    empty.className = "saved-recipes-empty";
    empty.textContent = "No saved recipes yet.";
    list.appendChild(empty);
    return;
  }

  recipes.forEach(recipe => {
    const item = document.createElement("div");
    item.className = "saved-recipe-item";

    const loadButton = document.createElement("button");
    loadButton.type = "button";
    loadButton.className = "saved-recipe-load";
    loadButton.textContent = recipe.name;
    loadButton.title = "Load this saved recipe";
    loadButton.addEventListener("click", () => loadSavedRecipe(recipe.id));

    const targetBadge = document.createElement("span");
    targetBadge.className = "saved-recipe-target";
    targetBadge.textContent = recipe.targetValue ?? "—";
    targetBadge.title = `Target Value: ${recipe.targetValue ?? "not set"}`;
    targetBadge.setAttribute("aria-label", `Target Value: ${recipe.targetValue ?? "not set"}`);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "saved-recipe-delete";
    deleteButton.textContent = "Delete";
    deleteButton.title = `Delete ${recipe.name}`;
    deleteButton.addEventListener("click", () => deleteSavedRecipe(recipe.id));

    item.append(loadButton, targetBadge, deleteButton);
    list.appendChild(item);
  });
}

function loadSavedRecipe(id) {
  const recipe = readSavedRecipes().find(item => item.id === id);
  if (!recipe) return;

  document.getElementById("starting-value").value = recipe.startingValue ?? "0";
  document.getElementById("target-value").value = recipe.targetValue ?? "";

  document.querySelectorAll(".instruction-set").forEach((set, index) => {
    const saved = recipe.instructions?.[index] || { action: "", priority: "" };
    const icon = set.querySelector(".action-icon");
    const action = saved.action || "";
    icon.setAttribute("data-action", action);
    icon.src = action
      ? `` + (action === 'draw' ? 'draw-custom.svg' : `https://raw.githubusercontent.com/AdrianMiller99/tfg-anvil-calculator/main/res/${action}.png`) + ``
      : "https://raw.githubusercontent.com/AdrianMiller99/tfg-anvil-calculator/main/res/empty.png";
    icon.alt = action || "None";
    applyTooltipToIcon(icon);
    set.querySelector(".priority").value = saved.priority || "";
  });

  document.getElementById("calculation-error").textContent = "";
  document.getElementById("recipe-save-message").textContent = `Loaded "${recipe.name}".`;
  document.getElementById("result").classList.remove("visible");
}

function deleteSavedRecipe(id) {
  const recipes = readSavedRecipes().filter(recipe => recipe.id !== id);
  writeSavedRecipes(recipes);
  renderSavedRecipes();
  document.getElementById("recipe-save-message").textContent = "Recipe deleted.";
}

document.addEventListener("DOMContentLoaded", () => {
  const nameInput = document.getElementById("recipe-name");
  const saveButton = document.getElementById("save-recipe-button");
  const message = document.getElementById("recipe-save-message");
  const panel = document.getElementById("saved-recipes");
  const toggleButton = document.getElementById("toggle-saved-recipes");

  if (!nameInput || !saveButton || !panel || !toggleButton) return;

  renderSavedRecipes();

  const startCollapsed = localStorage.getItem(SAVED_RECIPES_COLLAPSED_KEY) === "true";
  panel.classList.toggle("collapsed", startCollapsed);
  toggleButton.textContent = startCollapsed ? "Expand" : "Collapse";
  toggleButton.setAttribute("aria-expanded", String(!startCollapsed));

  saveButton.addEventListener("click", () => {
    const name = nameInput.value.trim();
    if (!name) {
      message.textContent = "Enter a name for this recipe first.";
      nameInput.focus();
      return;
    }

    const recipes = readSavedRecipes();
    recipes.unshift(getCurrentRecipeData(name));
    writeSavedRecipes(recipes);
    renderSavedRecipes();
    nameInput.value = "";
    message.textContent = `Saved "${name}".`;
  });

  nameInput.addEventListener("keydown", event => {
    if (event.key === "Enter") saveButton.click();
  });

  toggleButton.addEventListener("click", () => {
    const collapsed = panel.classList.toggle("collapsed");
    toggleButton.textContent = collapsed ? "Expand" : "Collapse";
    toggleButton.setAttribute("aria-expanded", String(!collapsed));
    localStorage.setItem(SAVED_RECIPES_COLLAPSED_KEY, String(collapsed));
  });
});
