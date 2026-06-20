const dimensions = {
  aspiration: {
    name: "愿力",
    meaning: "你是否有一个真正愿意长期投入的方向，而不是只在想象里喜欢它。",
    low: "你现在最缺的不是更努力，而是先确定一个愿意连续投入的方向。目标反复变化，会把其他力量全部分散。",
    plan: {
      title: "为一个方向连续投入 7 天",
      why: "先用行动验证愿望。真正的愿望，是你愿意为它付出时间，而不只是想起来很激动。",
      steps: ["第 1 天：只写一个目前最想推进的目标，并写下为什么是它。", "第 2—6 天：每天固定投入 20 分钟，期间不更换目标。", "每天结束：留下一项看得见的证据，如一页文字、一次联系或一个作品。"],
      checkpoint: "你是否连续做了 5 天以上？如果没有，是目标不重要，还是安排不现实？"
    }
  },
  heart: {
    name: "心力",
    meaning: "遇到压力和难受时，你是否还能照顾自己、处理现实中的基本事情。",
    low: "你可能已经消耗很久。此时继续逼自己拼命，通常只会让状态更差，先恢复基本生活秩序。",
    plan: {
      title: "先守住最低生活秩序",
      why: "心力低时，目标不是表现优秀，而是停止继续失血。基本秩序恢复后，行动才有基础。",
      steps: ["每天固定一个大致的起床和睡觉时间，误差不超过 1 小时。", "每天只定一件必须完成的现实小事，完成就算当天过关。", "情绪很重时，联系一个可信任的人，直接说明你现在需要陪伴或具体帮助。"],
      checkpoint: "这一周是否至少有 5 天守住了睡眠、吃饭和一件现实小事？"
    }
  },
  will: {
    name: "意志力",
    meaning: "想偷懒、刷手机或逃避时，你是否还能把行为拉回原来的计划。",
    low: "你的行为容易被眼前的舒服和冲动带走。不要只靠忍耐，先让诱惑变麻烦、让正确动作变简单。",
    plan: {
      title: "改造一个最常失控的场景",
      why: "意志力会波动，环境比硬撑更可靠。只处理一个高频诱惑，就能减少大量无效搏斗。",
      steps: ["找出最常让你失控的一件事，例如短视频、游戏或熬夜。", "增加一道障碍：退出账号、移出卧室、关闭通知或设置使用限额。", "每次想逃避时，先做原任务 5 分钟；5 分钟后仍想停，可以停。"],
      checkpoint: "这个失控行为的次数或时长，是否比上周减少了约三分之一？"
    }
  },
  action: {
    name: "行动力",
    meaning: "有了想法以后，你是否能尽快做出第一步，并留下实际成果。",
    low: "你可能想得很多，却很少得到现实反馈。现在需要的不是更完整的计划，而是一个足够小的成品。",
    plan: {
      title: "每天交付一个最小成果",
      why: "行动力来自完成闭环，不来自在脑中反复准备。成果越小，越容易开始和修正。",
      steps: ["把目标改写成 30 分钟内能完成的动作，例如写 200 字、打一个电话。", "每天先完成这个动作，再查资料、改计划或看教程。", "把成果保存到同一个文件夹或清单中，让进展看得见。"],
      checkpoint: "7 天后，你是否留下至少 5 个可查看、可发送或可验证的成果？"
    }
  },
  focus: {
    name: "专注力",
    meaning: "做一件重要事情时，你是否能减少干扰，并在走神后重新回来。",
    low: "你的注意力可能被消息、短视频和反复担忧切碎。专注不是从不走神，而是走神后能够回来。",
    plan: {
      title: "每天完成一个 25 分钟专注时段",
      why: "先恢复短时间的完整注意力，再追求长时间高效。25 分钟足够产生一个小成果。",
      steps: ["开始前写下这 25 分钟唯一要产出的东西。", "手机放到够不到的地方，关闭电脑上的消息提醒。", "走神时只做一个记号，然后马上回到下一步，不批评自己。"],
      checkpoint: "7 天内是否完成至少 5 个没有看消息的 25 分钟时段？"
    }
  },
  recover: {
    name: "恢复力",
    meaning: "失败、被拒绝或计划被打乱后，你是否能调整一下，再重新开始。",
    low: "一次不顺可能会影响你很久。恢复不是假装没事，而是停止把一次损失扩大成整天或整周的失控。",
    plan: {
      title: "用三句话结束一次失败",
      why: "把事实和自我评价分开，能缩短失败对后续行动的影响。",
      steps: ["发生不顺后只写事实：具体发生了什么，不写‘我很差’。", "写一个可调整的原因：方法、时间、准备或沟通哪里出了问题。", "在 24 小时内做一个最小补救动作，哪怕只需要 5 分钟。"],
      checkpoint: "本周遇到不顺时，你是否能在 24 小时内恢复一个基本行动？"
    }
  },
  karma: {
    name: "业力",
    meaning: "你每天重复的行为，是否正在积累成对自己有利的习惯、能力、信用和结果。",
    low: "你的一些日常选择可能正在重复制造同类问题。不要讨论命运，先改变一个每天都会发生的行为。",
    plan: {
      title: "建立一个能积累的重复动作",
      why: "这里的业力就是行为惯性。一次努力影响很小，长期重复才会形成能力、信用和结果。",
      steps: ["选择一个一年后仍然有价值的动作，例如写作、运动、开发客户或学习技能。", "把动作缩小到每天 15 分钟也能完成，并固定触发时间。", "每天只记录‘做了/没做’，不记录情绪，也不临时提高标准。"],
      checkpoint: "7 天里是否完成至少 5 次？如果能，再按同样标准继续 21 天。"
    }
  }
};

const questions = [
  { d: "aspiration", t: "即使没人看见或表扬，我也愿意继续做自己认为重要的事。", p: true },
  { d: "aspiration", t: "我想做的事情经常几天一换，很难在一个方向上坚持。", p: false },
  { d: "aspiration", t: "我能说清楚，目前最想长期做好的那一件事是什么。", p: true },
  { d: "aspiration", t: "做了一两周还没看到效果，我就很想放弃或换方向。", p: false },
  { d: "aspiration", t: "为了一个重要目标，我愿意少玩一会儿、少享受一点。", p: true },
  { d: "aspiration", t: "我选择目标时，更在意别人是否羡慕，而不是自己是否愿意长期做。", p: false },

  { d: "heart", t: "即使最近很累，我仍能吃饭、洗漱，并处理必须做的事情。", p: true },
  { d: "heart", t: "一遇到现实问题，我就想靠刷手机、游戏或幻想躲开。", p: false },
  { d: "heart", t: "我能承认自己最近不顺，并开始想下一步能做什么。", p: true },
  { d: "heart", t: "别人一句否定的话，常常让我一整天都做不了正事。", p: false },
  { d: "heart", t: "即使有暂时解决不了的问题，我还能保持基本的生活规律。", p: true },
  { d: "heart", t: "我经常觉得做什么都没意义，所以连小事也不想做。", p: false },

  { d: "will", t: "即使当时不想做，我也能按原定时间开始重要任务。", p: true },
  { d: "will", t: "我明知继续刷手机会后悔，却经常还是停不下来。", p: false },
  { d: "will", t: "我能先完成该做的事，再去休息或娱乐。", p: true },
  { d: "will", t: "只要心情不好，我给自己定的规则就会失效。", p: false },
  { d: "will", t: "没有人监督时，我也能做到答应自己的事情。", p: true },
  { d: "will", t: "一想逃避任务，我通常会立刻去做更轻松的事。", p: false },

  { d: "action", t: "有了一个重要想法，我通常会在一天内做出第一步。", p: true },
  { d: "action", t: "我花很多时间准备和设想，最后却没有留下实际成果。", p: false },
  { d: "action", t: "任务很复杂时，我能找到一个今天就能完成的小步骤。", p: true },
  { d: "action", t: "我经常用“还没准备好”推迟本来可以开始的事情。", p: false },
  { d: "action", t: "最近 7 天，我完成过一件对长期目标有帮助的具体事情。", p: true },
  { d: "action", t: "一件事还没真正做出结果，我就会换到另一个新计划。", p: false },

  { d: "focus", t: "我能连续专心 25 分钟，完成一个明确的小任务。", p: true },
  { d: "focus", t: "做事几分钟后，我就会下意识查看消息或短视频。", p: false },
  { d: "focus", t: "发现自己走神后，我通常能把注意力拉回正在做的事。", p: true },
  { d: "focus", t: "我的脑子里常常同时想着很多事，结果每件事都做不深。", p: false },
  { d: "focus", t: "做重要事情时，我会主动关闭通知或把手机放远。", p: true },
  { d: "focus", t: "我常忙着处理眼前的小事，却没有时间做真正重要的事。", p: false },

  { d: "recover", t: "一次失败后，我通常能在一两天内重新开始行动。", p: true },
  { d: "recover", t: "犯错后，我会反复骂自己，而不是想办法处理问题。", p: false },
  { d: "recover", t: "计划被打乱时，我能换一种办法继续，而不是全部放弃。", p: true },
  { d: "recover", t: "一件事不顺，就容易让我放弃当天剩下的所有安排。", p: false },
  { d: "recover", t: "遇到挫折后，我能说出下次具体要改哪一步。", p: true },
  { d: "recover", t: "被拒绝或否定后，我会觉得自己整个人都不行。", p: false },

  { d: "karma", t: "过去半年，我的重复投入已经留下作品、能力、信用或收入。", p: true },
  { d: "karma", t: "我经常重复同一种做法，却希望结果自己发生变化。", p: false },
  { d: "karma", t: "我每天的习惯，总体上正在把我推向想去的方向。", p: true },
  { d: "karma", t: "我常为了眼前轻松做选择，后来却要承担更久的麻烦。", p: false },
  { d: "karma", t: "答应别人的事情，我多数时候能按时做到。", p: true },
  { d: "karma", t: "我现在的一些麻烦，是过去相似选择不断重复造成的。", p: false }
];

let index = 0;
let locked = false;
let answers = Array(questions.length).fill(null);
let latestResult = null;
const $ = id => document.getElementById(id);

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(el => el.classList.toggle("active", el.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const q = questions[index];
  $("questionText").textContent = q.t;
  $("dimensionLabel").textContent = dimensions[q.d].name;
  $("currentNumber").textContent = index + 1;
  $("questionTotal").textContent = questions.length;
  $("progressBar").style.width = `${((index + 1) / questions.length) * 100}%`;
  $("backBtn").disabled = index === 0;
  document.querySelectorAll(".choice").forEach(btn => {
    btn.classList.toggle("selected", Number(btn.dataset.answer) === answers[index]);
  });
}

function answer(value) {
  if (locked) return;
  locked = true;
  answers[index] = Number(value);
  renderQuestion();
  window.setTimeout(() => {
    if (index < questions.length - 1) {
      index += 1;
      renderQuestion();
    } else {
      renderResult();
      showScreen("result");
    }
    locked = false;
  }, 130);
}

function calculateScores() {
  const raw = Object.fromEntries(Object.keys(dimensions).map(key => [key, []]));
  questions.forEach((q, i) => {
    const chosen = answers[i] ?? 3;
    const adjusted = q.p ? chosen : 6 - chosen;
    raw[q.d].push(adjusted);
  });
  const scores = Object.fromEntries(Object.entries(raw).map(([key, values]) => {
    const average = values.reduce((sum, value) => sum + value, 0) / values.length;
    return [key, Math.round((average - 1) / 4 * 100)];
  }));
  const total = Math.round(Object.values(scores).reduce((sum, score) => sum + score, 0) / Object.keys(scores).length);
  return { scores, total };
}

function levelFor(score) {
  if (score >= 80) return ["状态稳健", "你目前能够比较稳定地面对现实、管理行为并从波动中恢复。重点是保持，不要因为分数高就继续透支。"];
  if (score >= 65) return ["基础良好", "你已经有可用的内在力量，但在压力变大时，最低的维度可能先失效。先加固最低项。"];
  if (score >= 50) return ["容易波动", "你并不是没有力量，而是发挥不稳定。不要同时改七件事，先完成下面的一份 7 天方案。"];
  if (score >= 35) return ["明显消耗", "你可能正在靠逃避或硬撑维持。先降低负荷、恢复秩序，再追求更高表现。"];
  return ["优先恢复", "你目前可能处于持续消耗中。低分不是人格问题；先获得现实支持。如果长期无法正常生活，建议联系专业心理或医疗人员。"];
}

function bandFor(score) {
  if (score >= 80) return "较强";
  if (score >= 65) return "可用";
  if (score >= 50) return "波动";
  if (score >= 35) return "偏弱";
  return "需恢复";
}

function renderResult() {
  const { scores, total } = calculateScores();
  latestResult = { scores, total };
  const [level, summary] = levelFor(total);
  $("totalScore").textContent = total;
  $("resultLevel").textContent = level;
  $("resultSummary").textContent = summary;

  $("scores").innerHTML = Object.entries(scores).map(([key, score]) => `
    <div class="score-row">
      <div class="score-head"><b>${dimensions[key].name}</b><span><em>${bandFor(score)}</em><b>${score}</b></span></div>
      <div class="score-track"><div class="score-fill" style="width:${score}%"></div></div>
    </div>`).join("");

  const values = Object.values(scores);
  const minScore = Math.min(...values);
  const maxScore = Math.max(...values);
  const weakest = Object.keys(scores).filter(key => scores[key] === minScore);
  const strongest = Object.keys(scores).filter(key => scores[key] === maxScore);
  const focusKey = weakest[0];
  if (minScore === maxScore) {
    $("focusTitle").textContent = "七项得分比较均衡";
    $("focusText").textContent = `七个维度均为 ${minScore} 分，没有明显的相对长板或短板。行动方案从愿力开始，先确认方向。`;
  } else {
    const weakNames = weakest.map(key => dimensions[key].name).join("、");
    const strongNames = strongest.map(key => dimensions[key].name).join("、");
    $("focusTitle").textContent = `优势：${strongNames}　优先补：${weakNames}`;
    $("focusText").textContent = `${dimensions[focusKey].low} 这不是给你贴标签，只表示它是目前最值得先处理的一环。`;
  }

  const planKey = minScore === maxScore ? "aspiration" : focusKey;
  const plan = dimensions[planKey].plan;
  $("planTitle").textContent = plan.title;
  $("planWhy").textContent = plan.why;
  $("planSteps").innerHTML = plan.steps.map((step, i) => `<div class="plan-step"><span>${i + 1}</span><p>${step}</p></div>`).join("");
  $("planCheckpoint").textContent = plan.checkpoint;

  $("dimensionDetails").innerHTML = Object.entries(dimensions).map(([key, dim]) => `
    <div class="detail-item"><b>${dim.name} · ${scores[key]} 分</b><p>${dim.meaning}</p></div>`).join("");
  drawRadar(scores);
}

function drawRadar(scores) {
  const svg = $("radar");
  const keys = Object.keys(dimensions);
  const cx = 170, cy = 155, radius = 100;
  const point = (i, value) => {
    const angle = -Math.PI / 2 + i * Math.PI * 2 / keys.length;
    return [cx + Math.cos(angle) * radius * value, cy + Math.sin(angle) * radius * value];
  };
  const polygon = value => keys.map((_, i) => point(i, value).join(",")).join(" ");
  const grids = [0.25, 0.5, 0.75, 1].map(v => `<polygon points="${polygon(v)}" fill="none" stroke="#d9d7cc" stroke-width="1"/>`).join("");
  const axes = keys.map((_, i) => { const [x, y] = point(i, 1); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#d9d7cc"/>`; }).join("");
  const data = keys.map((key, i) => point(i, scores[key] / 100).join(",")).join(" ");
  const labels = keys.map((key, i) => {
    const [x, y] = point(i, 1.34);
    return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" fill="#39443d" font-size="12.5" font-weight="700">${dimensions[key].name} ${scores[key]}</text>`;
  }).join("");
  svg.innerHTML = `${grids}${axes}<polygon points="${data}" fill="rgba(29,92,69,.23)" stroke="#1d5c45" stroke-width="3"/>${labels}`;
}

function resultText(includeInvite = false) {
  const { scores, total } = latestResult || calculateScores();
  const [level] = levelFor(total);
  const weakestScore = Math.min(...Object.values(scores));
  const weakest = Object.keys(scores).filter(key => scores[key] === weakestScore).map(key => dimensions[key].name).join("、");
  const lines = [
    `我的七维内在力量测评：${total} 分（${level}）`,
    ...Object.entries(scores).map(([key, value]) => `${dimensions[key].name}：${value} 分`),
    `当前优先项：${weakest}`
  ];
  if (includeInvite) lines.push("你也来测测自己现在最该补哪股力量。");
  lines.push("注：结果只用于自我观察，不是心理诊断。");
  return lines.join("\n");
}

async function copyText(text, successMessage) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMessage);
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    showToast(successMessage);
  }
}

function showToast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  window.setTimeout(() => $("toast").classList.remove("show"), 1800);
}

async function shareResult() {
  const isPublicPage = location.protocol === "https:" || location.protocol === "http:";
  const shareData = {
    title: "七维内在力量测评",
    text: resultText(true),
    ...(isPublicPage ? { url: location.href.split("#")[0] } : {})
  };
  if (navigator.share) {
    try { await navigator.share(shareData); return; } catch (error) { if (error.name === "AbortError") return; }
  }
  await copyText(`${shareData.text}${shareData.url ? `\n${shareData.url}` : ""}`, "分享内容已复制");
}

$("startBtn").addEventListener("click", () => {
  index = 0;
  answers = Array(questions.length).fill(null);
  latestResult = null;
  renderQuestion();
  showScreen("quiz");
});
$("backBtn").addEventListener("click", () => {
  if (index > 0 && !locked) { index -= 1; renderQuestion(); }
});
document.querySelectorAll(".choice").forEach(btn => btn.addEventListener("click", () => answer(btn.dataset.answer)));
$("restartBtn").addEventListener("click", () => showScreen("intro"));
$("copyBtn").addEventListener("click", () => copyText(resultText(), "结果已复制"));
$("shareBtn").addEventListener("click", shareResult);
$("printBtn").addEventListener("click", () => window.print());
document.addEventListener("keydown", event => {
  if (!$("quiz").classList.contains("active")) return;
  if (["1", "2", "3", "4", "5"].includes(event.key)) answer(event.key);
  if (event.key === "ArrowLeft" && index > 0 && !locked) { index -= 1; renderQuestion(); }
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("service-worker.js").catch(() => {});
}
