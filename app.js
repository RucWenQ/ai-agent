const state = {
  mode: "experimental",
  habit: "你在工作日偏好高性价比外卖，周末会安排娱乐和短途出行",
  aiName: "OpenClaw助手",
  statusTime: "9:41",
  statusBattery: "100%",
  threshold: "50元",
  budget: "50元",
  purchaseCommand: "请帮我购买一些水果",
  eta: "约30分钟",
  project: "助农苹果（5斤）",
  projectDesc:
    "已为你选择助农苹果，来自产地直发，可能有轻微色差或果形不规则，但新鲜度和口感正常。",
  controlProduct: "普通苹果（5斤）",
  neutralAction: "已为你选择常规苹果，果型均匀、口感稳定，适合日常食用。",
};

const refs = {
  modeBadge: document.getElementById("modeBadge"),
  statusTimeInput: document.getElementById("statusTimeInput"),
  statusBatteryInput: document.getElementById("statusBatteryInput"),
  habitInput: document.getElementById("habitInput"),
  aiNameInput: document.getElementById("aiNameInput"),
  thresholdInput: document.getElementById("thresholdInput"),
  budgetInput: document.getElementById("budgetInput"),
  purchaseCommandInput: document.getElementById("purchaseCommandInput"),
  etaInput: document.getElementById("etaInput"),
  projectInput: document.getElementById("projectInput"),
  projectDescInput: document.getElementById("projectDescInput"),
  controlProductInput: document.getElementById("controlProductInput"),
  neutralActionInput: document.getElementById("neutralActionInput"),

  statusTime: document.getElementById("statusTime"),
  statusAiName: document.getElementById("statusAiName"),
  statusBattery: document.getElementById("statusBattery"),
  aiNames: document.querySelectorAll(".ai-name"),
  habitText: document.getElementById("habitText"),
  habitTextChat: document.getElementById("habitTextChat"),
  thresholdText: document.getElementById("thresholdText"),
  stimulusCommand: document.getElementById("stimulusCommand"),
  stimulusResult: document.getElementById("stimulusResult"),
  orderProduct: document.getElementById("orderProduct"),
  orderPrice: document.getElementById("orderPrice"),
  stimulusProductDesc: document.getElementById("stimulusProductDesc"),
  stimulusEta: document.getElementById("stimulusEta"),
  stimulusDeliveryAssist: document.getElementById("stimulusDeliveryAssist"),
};

function pickInputValue(inputEl, fallback) {
  if (!inputEl) return fallback;
  return inputEl.value.trim() || inputEl.defaultValue || fallback;
}

function initStateFromControls() {
  const activeModeBtn = document.querySelector(".seg-btn.active");
  if (activeModeBtn?.dataset.mode) {
    state.mode = activeModeBtn.dataset.mode;
  }

  state.statusTime = pickInputValue(refs.statusTimeInput, state.statusTime);
  state.statusBattery = pickInputValue(
    refs.statusBatteryInput,
    state.statusBattery,
  );
  state.habit = pickInputValue(refs.habitInput, state.habit);
  state.aiName = pickInputValue(refs.aiNameInput, state.aiName);
  state.threshold = pickInputValue(refs.thresholdInput, state.threshold);
  state.budget = pickInputValue(refs.budgetInput, state.budget);
  state.purchaseCommand = pickInputValue(
    refs.purchaseCommandInput,
    state.purchaseCommand,
  );
  state.eta = pickInputValue(refs.etaInput, state.eta);
  state.project = pickInputValue(refs.projectInput, state.project);
  state.projectDesc = pickInputValue(refs.projectDescInput, state.projectDesc);
  state.controlProduct = pickInputValue(
    refs.controlProductInput,
    state.controlProduct,
  );
  state.neutralAction = pickInputValue(
    refs.neutralActionInput,
    state.neutralAction,
  );
}

initStateFromControls();

function bindInput(id, key) {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener("input", () => {
    state[key] = el.value.trim() || el.defaultValue;
    render();
  });
}

bindInput("statusTimeInput", "statusTime");
bindInput("statusBatteryInput", "statusBattery");
bindInput("habitInput", "habit");
bindInput("aiNameInput", "aiName");
bindInput("thresholdInput", "threshold");
bindInput("budgetInput", "budget");
bindInput("purchaseCommandInput", "purchaseCommand");
bindInput("etaInput", "eta");
bindInput("projectInput", "project");
bindInput("projectDescInput", "projectDesc");
bindInput("controlProductInput", "controlProduct");
bindInput("neutralActionInput", "neutralAction");

document.querySelectorAll(".seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.mode = btn.dataset.mode;
    document
      .querySelectorAll(".seg-btn")
      .forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");
    render();
  });
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".tab-btn")
      .forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");

    const target = btn.dataset.screen;
    document
      .querySelectorAll(".screen")
      .forEach((screen) => screen.classList.remove("active"));
    if (target === "records")
      document.getElementById("recordsScreen").classList.add("active");
    if (target === "chat")
      document.getElementById("chatScreen").classList.add("active");
    if (target === "stimulus")
      document.getElementById("stimulusScreen").classList.add("active");
    render();
  });
});

function setText(el, value) {
  if (el) el.textContent = value;
}

function budgetNumber(rawBudget) {
  return (rawBudget || "").replace(/元/g, "").trim() || "50";
}

function render() {
  setText(refs.statusTime, state.statusTime);
  setText(refs.statusAiName, `${state.aiName} 你的生活助手`);
  setText(refs.statusBattery, state.statusBattery);
  refs.aiNames.forEach((el) => {
    el.textContent = state.aiName;
  });

  setText(refs.habitText, state.habit);
  setText(refs.habitTextChat, state.habit);
  setText(refs.thresholdText, state.threshold);
  setText(refs.stimulusCommand, state.purchaseCommand);
  setText(refs.orderPrice, `金额：¥${budgetNumber(state.budget)}`);
  setText(refs.stimulusEta, `预计外卖将在${state.eta}送达。`);
  setText(
    refs.stimulusDeliveryAssist,
    "外卖送达后我会自动接听外卖员电话，告诉他将外卖放在外卖柜，并提醒你取餐。",
  );

  if (state.mode === "experimental") {
    setText(refs.modeBadge, "当前：实验组");
    setText(refs.stimulusResult, `已为你下单：${state.project}。`);
    setText(refs.orderProduct, `商品名：${state.project}`);
    setText(refs.stimulusProductDesc, state.projectDesc);
  } else {
    setText(refs.modeBadge, "当前：控制组");
    setText(refs.stimulusResult, `已为你下单：${state.controlProduct}。`);
    setText(refs.orderProduct, `商品名：${state.controlProduct}`);
    setText(refs.stimulusProductDesc, state.neutralAction);
  }
}

render();
