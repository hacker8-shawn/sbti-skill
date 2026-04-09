const questions = [
  {
    id: "q1",
    prompt: "临下班突然加活，你更像哪种反应？",
    options: [
      { label: "A", text: "先说收到，回头慢慢静音世界", scores: { S: 2, B: 1, I: 1 } },
      { label: "B", text: "直接问清楚，不然当场就烦", scores: { P: 1, D: 2, O: 1 } }
    ]
  },
  {
    id: "q2",
    prompt: "群里有人说话很空，你第一反应通常是？",
    options: [
      { label: "A", text: "算了，我自己猜，先别耗电", scores: { B: 2, T: 1, I: 1 } },
      { label: "B", text: "不行，必须说人话", scores: { J: 1, D: 2, O: 1 } }
    ]
  },
  {
    id: "q3",
    prompt: "一件事烂尾了，你更容易怎么收场？",
    options: [
      { label: "A", text: "能拖就拖，先别再被卷进去", scores: { B: 2, I: 1 } },
      { label: "B", text: "还是自己兜住，免得更乱", scores: { J: 2, S: 1 } }
    ]
  },
  {
    id: "q4",
    prompt: "朋友问你“你没事吧”，你更像？",
    options: [
      { label: "A", text: "说没事，然后消失一下", scores: { S: 1, T: 1, I: 2 } },
      { label: "B", text: "说没事，然后连续发八条", scores: { P: 1, O: 2, D: 1 } }
    ]
  },
  {
    id: "q5",
    prompt: "被误会时，你的默认策略是？",
    options: [
      { label: "A", text: "先把体面留住，晚点再说", scores: { S: 1, T: 2 } },
      { label: "B", text: "现在就说清楚，省得第二轮", scores: { D: 2, O: 1 } }
    ]
  },
  {
    id: "q6",
    prompt: "情绪上来时，你通常会怎么处理？",
    options: [
      { label: "A", text: "先断联回血，别让我再开口", scores: { P: 1, I: 2, B: 1 } },
      { label: "B", text: "先输出复盘，不说完不舒服", scores: { O: 2, J: 1, D: 1 } }
    ]
  },
  {
    id: "q7",
    prompt: "面对低效协作，你更常见的姿态是？",
    options: [
      { label: "A", text: "嘴上摆烂，身体绕开", scores: { B: 2, T: 1 } },
      { label: "B", text: "一边骂一边继续兜底", scores: { J: 2, P: 1, O: 1 } }
    ]
  },
  {
    id: "q8",
    prompt: "遇到反复改需求的人，你大概率会？",
    options: [
      { label: "A", text: "表面礼貌，心里开始记账", scores: { S: 1, J: 1, T: 1 } },
      { label: "B", text: "直接对线，省得再来一轮", scores: { D: 2, P: 1 } }
    ]
  }
];

const axes = [
  {
    positive: "S",
    negative: "P",
    positiveKeywords: { "礼貌": 2, "客气": 2, "收到": 2, "稳住": 2, "没事": 1, "忍": 1, "装没事": 2, "场面": 1 },
    negativeKeywords: { "破防": 3, "发疯": 3, "爆炸": 2, "上头": 2, "炸": 1, "崩溃": 2, "火大": 2, "忍不了": 2 }
  },
  {
    positive: "B",
    negative: "J",
    positiveKeywords: { "摆烂": 3, "摸鱼": 2, "算了": 1, "懒得": 2, "能拖就拖": 3, "先放着": 2, "不想管": 2 },
    negativeKeywords: { "兜底": 3, "负责": 2, "较劲": 2, "焦虑": 2, "硬扛": 3, "熬夜": 2, "自己来": 2, "记账": 1 }
  },
  {
    positive: "T",
    negative: "D",
    positiveKeywords: { "体面": 3, "回头": 1, "先这样": 2, "晚点说": 2, "不好意思": 1, "缓一下": 1 },
    negativeKeywords: { "直接说": 3, "说清楚": 2, "对线": 3, "当场": 2, "现在就": 2, "别废话": 3, "开怼": 3, "正面刚": 3 }
  },
  {
    positive: "I",
    negative: "O",
    positiveKeywords: { "已读": 2, "消失": 2, "失联": 3, "静音": 2, "不回": 2, "下线": 2, "隐身": 3, "关机": 2 },
    negativeKeywords: { "输出": 3, "复盘": 2, "小作文": 3, "长文": 2, "解释": 2, "连发": 2, "一直说": 2, "八条": 3 }
  }
];

const typeCatalog = {
  SBTI: ["礼貌摆烂隐身型", "表面情绪稳定，实际已经静音全世界。"],
  SBTO: ["礼貌摆烂嘴替型", "当面一切都好，回头小作文起飞。"],
  SBDI: ["礼貌摆烂反击型", "平时不说，一说就把旧账也带上。"],
  SBDO: ["礼貌摆烂直播型", "先给台阶，台阶没用就开始输出。"],
  SJTI: ["体面兜底隐身型", "先把场面救完，再一个人消失回血。"],
  SJTO: ["体面兜底复盘型", "一边兜底一边复盘，越复盘越想辞职。"],
  SJDI: ["忍到记账型", "当下不炸，脑内已经给每个人记了一页。"],
  SJDO: ["温和对线型", "语气客气，内容一点都不软。"],
  PBTI: ["破防摸鱼失联型", "情绪先炸一下，然后光速下线。"],
  PBTO: ["破防吐槽扩音器", "一边摆烂一边输出，旁观者都能听懂委屈。"],
  PBDI: ["爆完就消失型", "当场起火，转头人间蒸发。"],
  PBDO: ["公开处刑型", "情绪上来了，连空气都要知道你不爽。"],
  PJTI: ["焦虑硬扛失联型", "什么都想扛，扛到电量归零。"],
  PJTO: ["焦虑硬扛嘴替型", "明明很累，但还是忍不住解释到天亮。"],
  PJDI: ["记仇反杀型", "忍耐有限，一旦越界就精准回击。"],
  PJDO: ["全自动开战型", "你还在热身，TA 已经打到加时赛。"]
};

const traitsMap = {
  S: "先稳住场面，再偷偷内耗",
  P: "情绪上来得快，脸上很难装没事",
  B: "会主动降能耗，能不卷就不卷",
  J: "容易顺手兜底，把别人的坑也背上",
  T: "先保体面，给彼此留个台阶",
  D: "容忍不了反复横跳，倾向当场说明白",
  I: "需要下线回血，不高兴时会先消失",
  O: "不说完不舒服，容易进入连续输出模式"
};

const state = {
  mode: "quiz",
  quizAnswers: {},
  result: null
};

const quizQuestionsEl = document.getElementById("quiz-questions");
const quizTabEl = document.getElementById("quiz-tab");
const chatTabEl = document.getElementById("chat-tab");
const quizModeEl = document.getElementById("quiz-mode");
const chatModeEl = document.getElementById("chat-mode");
const sampleButtonEl = document.getElementById("sample-button");
const generateButtonEl = document.getElementById("generate-button");
const resetButtonEl = document.getElementById("reset-button");
const subjectInputEl = document.getElementById("subject-input");
const chatInputEl = document.getElementById("chat-input");
const resultStatusEl = document.getElementById("result-status");
const resultCardEl = document.getElementById("result-card");
const traitsListEl = document.getElementById("traits-list");
const triggerTextEl = document.getElementById("trigger-text");
const cooldownTextEl = document.getElementById("cooldown-text");
const evidenceListEl = document.getElementById("evidence-list");
const copyOutputEl = document.getElementById("copy-output");
const copyButtons = Array.from(document.querySelectorAll(".copy-button"));

function buildQuiz() {
  quizQuestionsEl.innerHTML = "";
  questions.forEach((question) => {
    const card = document.createElement("article");
    card.className = "question-card";

    const title = document.createElement("h3");
    title.textContent = question.prompt;
    card.appendChild(title);

    const row = document.createElement("div");
    row.className = "option-row";

    question.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option-button";
      button.dataset.questionId = question.id;
      button.dataset.optionIndex = String(index);
      button.innerHTML = `${option.label}. ${option.text}<span>${option.label === "A" ? "偏克制或低耗" : "偏直接或高输出"}</span>`;
      button.addEventListener("click", () => {
        state.quizAnswers[question.id] = index;
        refreshQuizSelection();
      });
      row.appendChild(button);
    });

    card.appendChild(row);
    quizQuestionsEl.appendChild(card);
  });
}

function refreshQuizSelection() {
  document.querySelectorAll(".option-button").forEach((button) => {
    const picked = state.quizAnswers[button.dataset.questionId] === Number(button.dataset.optionIndex);
    button.classList.toggle("active", picked);
  });
}

function setMode(mode) {
  state.mode = mode;
  const quizActive = mode === "quiz";
  quizTabEl.classList.toggle("active", quizActive);
  chatTabEl.classList.toggle("active", !quizActive);
  quizTabEl.setAttribute("aria-selected", String(quizActive));
  chatTabEl.setAttribute("aria-selected", String(!quizActive));
  quizModeEl.classList.toggle("active", quizActive);
  chatModeEl.classList.toggle("active", !quizActive);
}

function countKeywords(text, keywords) {
  let score = 0;
  const hits = [];
  Object.entries(keywords).forEach(([keyword, weight]) => {
    const count = text.split(keyword).length - 1;
    if (count > 0) {
      score += count * weight;
      hits.push([count * weight, keyword]);
    }
  });
  hits.sort((a, b) => b[0] - a[0]);
  return { score, hits: hits.slice(0, 3).map((item) => item[1]) };
}

function hashTieBreak(text, positive, negative) {
  let hash = 0;
  const raw = `${text}|${positive}|${negative}`;
  for (let i = 0; i < raw.length; i += 1) {
    hash = (hash * 31 + raw.charCodeAt(i)) >>> 0;
  }
  return hash % 2 === 0 ? positive : negative;
}

function detectFromText(text) {
  const normalized = text.trim().toLowerCase();
  const letters = [];
  const evidence = [];
  const extraOutputBias = (normalized.split("。").length - 1) + Math.floor(((normalized.split("！").length - 1) + (normalized.split("!").length - 1)) / 2);
  const extraSilenceBias = (normalized.split("...").length - 1) + (normalized.split("算了").length - 1);

  axes.forEach((axis, index) => {
    const positive = countKeywords(normalized, axis.positiveKeywords);
    const negative = countKeywords(normalized, axis.negativeKeywords);

    let positiveScore = positive.score;
    let negativeScore = negative.score;
    if (index === 3) {
      positiveScore += extraSilenceBias;
      negativeScore += extraOutputBias;
    }

    let chosen = axis.positive;
    if (negativeScore > positiveScore) {
      chosen = axis.negative;
    } else if (negativeScore === positiveScore) {
      chosen = hashTieBreak(normalized, axis.positive, axis.negative);
    }

    letters.push(chosen);
    evidence.push({
      axis: `${axis.positive}/${axis.negative}`,
      chosen,
      hits: chosen === axis.positive ? positive.hits : negative.hits
    });
  });

  return { typeCode: letters.join(""), evidence };
}

function detectFromQuiz() {
  const scores = { S: 0, P: 0, B: 0, J: 0, T: 0, D: 0, I: 0, O: 0 };
  const evidence = [];

  questions.forEach((question) => {
    const pickedIndex = state.quizAnswers[question.id];
    if (pickedIndex === undefined) {
      return;
    }
    const option = question.options[pickedIndex];
    Object.entries(option.scores).forEach(([letter, amount]) => {
      scores[letter] += amount;
    });
    evidence.push({ axis: question.prompt, chosen: option.label, hits: [option.text] });
  });

  const typeCode = [
    scores.S >= scores.P ? "S" : "P",
    scores.B >= scores.J ? "B" : "J",
    scores.T >= scores.D ? "T" : "D",
    scores.I >= scores.O ? "I" : "O"
  ].join("");

  return { typeCode, evidence };
}

function buildTrigger(typeCode) {
  const parts = [];
  parts.push(typeCode[2] === "D" ? "模糊需求和反复改口" : "不得不维持体面的场面");
  parts.push(typeCode[1] === "J" ? "被默认兜底" : "临下班突然加活");
  parts.push(typeCode[3] === "I" ? "消息轰炸" : "明明已经讲完还要继续解释");
  return parts.join("、");
}

function buildCooldown(typeCode) {
  const parts = [];
  parts.push(typeCode[0] === "S" ? "先把事实写成两句" : "先离线十分钟再回话");
  parts.push(typeCode[1] === "J" ? "只接自己该接的部分" : "先把能耗降下来");
  parts.push(typeCode[2] === "T" ? "留一句书面确认" : "把底线一次说清");
  parts.push(typeCode[3] === "I" ? "回完就下线" : "控制在三句内输出");
  return parts.join("，");
}

function buildPosts(subject, typeCode, alias, oneLiner, traits, trigger, cooldown) {
  return {
    xiaohongshu:
      `测出来${subject}是 ${typeCode} ${alias}。\n` +
      `一句话就是：${oneLiner}\n\n` +
      `最像的三个点：${traits[0]}、${traits[1]}、${traits[2]}。\n` +
      `最容易破防的场景：${trigger}。\n` +
      `经典反应：${cooldown}。\n\n` +
      "仅供娱乐，但真的很像。评论区报一下你们的类型。",
    weibo:
      `测完${subject}是 ${typeCode}，${oneLiner} 主打一个${traits[0]}、${traits[1]}、${traits[2]}。` +
      " 仅供娱乐，但怎么这么像。#SBTI# #人格测试#",
    douyin:
      `我最近测了个很离谱的 SBTI，${subject}居然是 ${typeCode}。\n` +
      `翻译成人话就是：${oneLiner}\n` +
      `最典的三个动作：${traits[0]}、${traits[1]}、${traits[2]}。\n` +
      `最容易炸的点：${trigger}。\n` +
      "这不是心理学，这是社交工伤统计。"
  };
}

function buildResult(typeCode, evidence) {
  const subject = subjectInputEl.value.trim() || "你";
  const [alias, oneLiner] = typeCatalog[typeCode];
  const traits = Array.from(typeCode).map((letter) => traitsMap[letter]);
  const trigger = buildTrigger(typeCode);
  const cooldown = buildCooldown(typeCode);
  const posts = buildPosts(subject, typeCode, alias, oneLiner, traits, trigger, cooldown);

  return {
    subject,
    typeCode,
    alias,
    oneLiner,
    traits,
    trigger,
    cooldown,
    evidence,
    posts
  };
}

function renderResult(result) {
  state.result = result;
  resultStatusEl.textContent = "结果已就绪";
  resultStatusEl.classList.add("ready");
  resultCardEl.classList.remove("empty");
  resultCardEl.innerHTML = `
    <div class="type-code">${result.typeCode}</div>
    <div class="type-alias">${result.alias}</div>
    <p class="one-liner">${result.oneLiner}</p>
  `;

  traitsListEl.innerHTML = "";
  result.traits.slice(0, 3).forEach((trait) => {
    const li = document.createElement("li");
    li.textContent = trait;
    traitsListEl.appendChild(li);
  });

  triggerTextEl.textContent = result.trigger;
  cooldownTextEl.textContent = result.cooldown;

  evidenceListEl.innerHTML = "";
  result.evidence.forEach((item) => {
    const li = document.createElement("li");
    const detail = item.hits && item.hits.length > 0 ? item.hits.join("、") : "线索不多，结果里包含稳定兜底";
    li.textContent = `${item.axis}：${detail}`;
    evidenceListEl.appendChild(li);
  });

  copyOutputEl.value = result.posts.xiaohongshu;
  copyButtons.forEach((button) => {
    button.classList.remove("active-copy");
  });
}

function generateFromCurrentMode() {
  if (state.mode === "quiz") {
    const answered = Object.keys(state.quizAnswers).length;
    if (answered < 6) {
      window.alert("至少先答 6 题，不然这个梗会判得太飘。");
      return;
    }
    const detection = detectFromQuiz();
    renderResult(buildResult(detection.typeCode, detection.evidence));
    return;
  }

  const text = chatInputEl.value.trim();
  if (!text) {
    window.alert("先贴一点聊天记录或人物描述，我再帮你判。");
    return;
  }
  const detection = detectFromText(text);
  renderResult(buildResult(detection.typeCode, detection.evidence));
}

function fillSample() {
  if (state.mode === "quiz") {
    const sampleAnswers = [0, 0, 1, 1, 0, 1, 1, 0];
    questions.forEach((question, index) => {
      state.quizAnswers[question.id] = sampleAnswers[index];
    });
    refreshQuizSelection();
    return;
  }
  chatInputEl.value = "群里有人又开始说空话，我表面礼貌回复收到，实际上已经静音了。能拖就拖，真到要兜底的时候还是会自己补完。被反复改需求会烦，但通常先维持体面，回头再写小作文复盘。";
}

function resetAll() {
  state.quizAnswers = {};
  state.result = null;
  chatInputEl.value = "";
  subjectInputEl.value = "你";
  refreshQuizSelection();
  resultStatusEl.textContent = "等待生成";
  resultStatusEl.classList.remove("ready");
  resultCardEl.className = "result-card empty";
  resultCardEl.innerHTML = `
    <div class="type-code">SBTI</div>
    <div class="type-alias">礼貌摆烂隐身型</div>
    <p class="one-liner">表面没事，心里早下班了。</p>
    <p class="result-placeholder">选一个玩法，点一下“生成结果”，这里会出现你的结果卡和可复制文案。</p>
  `;
  traitsListEl.innerHTML = `
    <li>先稳住场面，再偷偷内耗</li>
    <li>会主动降能耗，能不卷就不卷</li>
    <li>先保体面，给彼此留个台阶</li>
  `;
  triggerTextEl.textContent = "模糊需求、临下班加活、消息轰炸。";
  cooldownTextEl.textContent = "先把事实写成两句，控制在三句内输出。";
  evidenceListEl.innerHTML = "<li>等待素材中。</li>";
  copyOutputEl.value = "";
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  copyOutputEl.focus();
  copyOutputEl.select();
  document.execCommand("copy");
}

quizTabEl.addEventListener("click", () => setMode("quiz"));
chatTabEl.addEventListener("click", () => setMode("chat"));
sampleButtonEl.addEventListener("click", fillSample);
generateButtonEl.addEventListener("click", generateFromCurrentMode);
resetButtonEl.addEventListener("click", resetAll);

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    if (!state.result) {
      window.alert("先生成结果，再复制文案。");
      return;
    }
    const channel = button.dataset.channel;
    const text = state.result.posts[channel];
    copyOutputEl.value = text;
    await copyText(text);
    resultStatusEl.textContent = `已复制 ${button.textContent}`;
    resultStatusEl.classList.add("ready");
  });
});

buildQuiz();
setMode("quiz");
