(function () {
  "use strict";

  // -------------------------------------------------------------------------
  // 1. 6-Question Deterministic Input Funnel Definition
  // -------------------------------------------------------------------------
  const QUESTIONS = [
    {
      id: "q1_schedule",
      title: "평일과 주말의 기상·취침 시각 차이는 어느 정도인가요?",
      desc: "생체시계(일주기 리듬)의 사회적 시차(Social Jetlag) 크기를 측정합니다.",
      options: [
        { label: "30분 이내로 거의 일정함", sub: "주말에도 비슷한 시각에 일어남", eff: 10, cons: 26, rec: 8, env: 4, tag: "stable" },
        { label: "1시간~1시간 30분 정도 차이", sub: "주말에 살짝 늦잠 자는 편", eff: 4, cons: 14, rec: 4, env: 2, tag: "mild_lag" },
        { label: "2시간 이상 크게 밀림", sub: "주말 몰아자기 후 월요일이 가장 힘듦", eff: -4, cons: -10, rec: -4, env: 0, tag: "jetlag" },
        { label: "평일에도 매일 들쭉날쭉함", sub: "취침 시각이 1~3시간씩 매일 바뀜", eff: -8, cons: -18, rec: -8, env: -2, tag: "chaotic" }
      ]
    },
    {
      id: "q2_sleep_quality",
      title: "잠자리에 누운 뒤 잠드는 속도와 새벽 각성 빈도는?",
      desc: "수면 잠복기와 깊은 수면(서파 수면) 유지 효율을 평가합니다.",
      options: [
        { label: "15분 내 바로 잠들고 아침까지 푹 잠", sub: "중간 각성이 거의 없음", eff: 26, cons: 8, rec: 14, env: 8, tag: "deep" },
        { label: "눕고 30분 이상 뒤척이다 잠듦", sub: "머릿속 생각이 멈추지 않는 편", eff: 2, cons: -2, rec: 0, env: -2, tag: "onset_delay" },
        { label: "새벽에 1~2회 이상 꼭 깸", sub: "화장실·열감·작은 소리에 깼다 다시 잠듦", eff: -6, cons: -4, rec: -6, env: -10, tag: "fragmented" },
        { label: "7시간 넘게 자도 아침에 전혀 개운하지 않음", sub: "몸이 무겁고 붓기·피로가 그대로 남음", eff: -12, cons: -6, rec: -14, env: -6, tag: "shallow" }
      ]
    },
    {
      id: "q3_dip_window",
      title: "하루 중 집중력과 체력이 가장 급격히 꺼지는 시간대는?",
      desc: "24시간 에너지 커브의 주 방전 구간(Crash Window)을 특정합니다.",
      options: [
        { label: "오전 10시~12시 (시동이 안 걸림)", sub: "점심 전까지 멍하고 카페인이 필수", eff: -4, cons: -6, rec: -8, env: 0, dipHour: 10, tag: "am_fog" },
        { label: "오후 2시~4시 (극심한 식곤증·방전)", sub: "점심 직후 졸음과 집중력 급락", eff: 2, cons: 4, rec: -6, env: 2, dipHour: 15, tag: "pm_crash" },
        { label: "오후 5시~7시 (퇴근 무렵 완전 방전)", sub: "저녁 약속이나 운동할 체력이 0", eff: 4, cons: 6, rec: -10, env: 2, dipHour: 18, tag: "eve_drain" },
        { label: "낮엔 피곤한데 밤 11시 이후 갑자기 말똥해짐", sub: "전형적인 지연성 각성 패턴", eff: -8, cons: -14, rec: -6, env: -2, dipHour: 14, tag: "night_spike" }
      ]
    },
    {
      id: "q4_stimulants",
      title: "마지막 카페인·야식(또는 침대 스마트폰) 마감 시각은?",
      desc: "멜라토닌 분비 억제 및 야간 심부체온 하강 방해 요인을 점검합니다.",
      options: [
        { label: "카페인 오후 2시 전 · 저녁 식사 7시 전 마감", sub: "취침 전 소화·각성 자극 최소화", eff: 16, cons: 14, rec: 18, env: 6, tag: "clean_cutoff" },
        { label: "오후 3~5시 추가 커피로 버팀", sub: "오후 방전을 카페인으로 덮는 편", eff: -4, cons: -2, rec: -6, env: 0, tag: "late_caffeine" },
        { label: "저녁 9시 이후 야식·간식 또는 음주 잦음", sub: "밤에 소화 부담으로 수면이 얕아짐", eff: -10, cons: -8, rec: -14, env: -4, tag: "late_meal" },
        { label: "밤 11시 이후까지 밝은 화면·카페인 노출", sub: "잠들기 직전까지 릴스·유튜브 시청", eff: -14, cons: -14, rec: -12, env: -8, tag: "blue_light" }
      ]
    },
    {
      id: "q5_environment",
      title: "침실 환경(이불 온도·습도·소재·빛)에 얼마나 민감한가요?",
      desc: "심부체온 조절과 미세 각성을 좌우하는 물리 환경 적합도를 산출합니다.",
      options: [
        { label: "환경에 크게 구애받지 않고 잘 자는 편", sub: "어디서든 비교적 수월하게 숙면", eff: 8, cons: 4, rec: 8, env: 26, tag: "env_tough" },
        { label: "이불이 조금만 답답하거나 추워도 바로 깸", sub: "온도·통기성 변화에 민감한 편", eff: -4, cons: 0, rec: -2, env: -12, tag: "temp_sensitive" },
        { label: "땀·열감·먼지·피부 자극이 자주 신경 쓰임", sub: "아침 코막힘이나 침구 쾌적도에 민감", eff: -6, cons: -2, rec: -4, env: -16, tag: "allergy_heat" },
        { label: "작은 빛·소음에도 얕게 자고 자주 뒤척임", sub: "암막·소음 차단이 안 되면 회복 저하", eff: -8, cons: -4, rec: -6, env: -14, tag: "light_noise" }
      ]
    },
    {
      id: "q6_goal",
      title: "이번 주 가장 먼저 해결하고 싶은 1순위 목표는?",
      desc: "7일 액션 플랜과 맞춤 루틴 처방의 최우선 축을 고정합니다.",
      options: [
        { label: "아침에 알람 1번으로 개운하게 일어나기", sub: "기상 관성(아침 멍함) 제거", eff: 2, cons: 4, rec: 2, env: 2, goal: "morning" },
        { label: "오후 2~4시 집중력 방전 완벽 방어하기", sub: "업무 몰입도·체력 평탄화", eff: 2, cons: 2, rec: 4, env: 2, goal: "afternoon" },
        { label: "눕자마자 깊게 자고 새벽 각성 줄이기", sub: "수면 효율 및 침실 쾌적도 개선", eff: 4, cons: 2, rec: 2, env: 4, goal: "deep_sleep" },
        { label: "아침 붓기·무거움 줄이고 가벼운 하루 루틴 만들기", sub: "저녁 소화·순환·데일리 웰니스 정착", eff: 2, cons: 2, rec: 4, env: 4, goal: "light_routine" }
      ]
    }
  ];

  // -------------------------------------------------------------------------
  // 2. State & Funnel Event Telemetry (GA4 / Meta CAPI Compatible Schema)
  // -------------------------------------------------------------------------
  const state = {
    startedAt: Date.now(),
    stepStartedAt: Date.now(),
    qIndex: 0,
    answers: [],
    result: null,
    unlocked: false,
    unlockMethod: null,
    events: [],
    simChannel: "web"
  };

  function trackEvent(name, params = {}) {
    const now = Date.now();
    const elapsedMs = now - state.startedAt;
    const ev = {
      event: name,
      ts: new Date(now).toISOString().slice(11, 23),
      elapsed_ms: elapsedMs,
      params
    };
    state.events.push(ev);
    renderEventLog();
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, Math.round(v)));
  }

  // -------------------------------------------------------------------------
  // 3. Deterministic Scoring & Persona Engine (0% Hallucination)
  // -------------------------------------------------------------------------
  function computeDiagnosis(answers) {
    let eff = 58;
    let cons = 56;
    let rec = 58;
    let env = 60;

    answers.forEach((a) => {
      eff += a.eff || 0;
      cons += a.cons || 0;
      rec += a.rec || 0;
      env += a.env || 0;
    });

    eff = clamp(eff, 18, 96);
    cons = clamp(cons, 16, 96);
    rec = clamp(rec, 18, 96);
    env = clamp(env, 18, 96);

    const total = Math.round(eff * 0.30 + cons * 0.25 + rec * 0.25 + env * 0.20);
    const axes = [
      { key: "eff", name: "수면 효율 (깊은 수면 유지)", score: eff },
      { key: "cons", name: "리듬 일관성 (생체시계 안정)", score: cons },
      { key: "rec", name: "회복 탄력성 (오후 방전 방어)", score: rec },
      { key: "env", name: "침실 환경 적합도 (온도·자극)", score: env }
    ];

    const weakest = [...axes].sort((a, b) => a.score - b.score)[0];
    const q3 = answers[2];
    const q4 = answers[3];
    const q5 = answers[4];
    const q6 = answers[5];
    const dipHour = q3.dipHour || 15;

    // 8-Persona Deterministic Classification
    let persona;
    if (total >= 78) {
      persona = {
        code: "TYPE · R-01",
        name: "고효율 밸런스 리듬 아키텍트",
        bottleneck: "기본 리듬은 상위권이지만, 미세한 오후 피로 구간과 침실 온도 편차만 다듬으면 최상 컨디션을 고정할 수 있습니다."
      };
    } else if (q3.tag === "night_spike" || weakest.key === "cons") {
      persona = {
        code: "TYPE · R-02",
        name: "야간 역각성 · 사회적 시차 누적형",
        bottleneck: `낮에는 에너지가 꺾이고 밤 11시 이후 각성하는 지연 리듬 때문에, 매주 월~수요일 만성 피로가 누적되고 있습니다.`
      };
    } else if (weakest.key === "env" || q5.tag === "temp_sensitive" || q5.tag === "allergy_heat") {
      persona = {
        code: "TYPE · R-03",
        name: "환경 민감 · 미세 각성 피로형",
        bottleneck: `수면 시간 자체보다 침실 열감·통기성·소재 자극으로 새벽 미세 각성이 반복되어 깊은 회복 구간이 잘리고 있습니다.`
      };
    } else if (q4.tag === "late_caffeine" || q3.tag === "pm_crash") {
      persona = {
        code: "TYPE · R-04",
        name: "오후 3시 급방전 · 카페인 보정형",
        bottleneck: `오후 ${dipHour}시 급격한 에너지 하락을 늦은 카페인으로 덮으면서 야간 깊은 수면이 다시 얕아지는 악순환 루프에 걸려 있습니다.`
      };
    } else if (q4.tag === "late_meal" || q6.goal === "light_routine") {
      persona = {
        code: "TYPE · R-05",
        name: "야간 소화 부하 · 아침 붓기 누적형",
        bottleneck: `취침 3시간 이내 식사·간식 부하로 야간 심부체온 하강이 지연되며 아침 무거움과 붓기가 반복되는 패턴입니다.`
      };
    } else if (weakest.key === "eff") {
      persona = {
        code: "TYPE · R-06",
        name: "얕은 수면 · 회복 미완료형",
        bottleneck: `침대에 머무는 시간 대비 실제 깊은 수면(서파 수면) 비율이 낮아, 자고 일어나도 피로 잔여량이 크게 남는 상태입니다.`
      };
    } else {
      persona = {
        code: "TYPE · R-07",
        name: "저녁 고갈 · 회복 탄력 저하형",
        bottleneck: `오전·오후 에너지 배분이 앞쪽에 쏠려 오후 ${dipHour}시 이후 체력과 의지력이 급격히 바닥나는 패턴입니다.`
      };
    }

    // Build 24h energy curve (hours: 06, 08, 10, 12, 14, 15, 17, 19, 21, 23, 01)
    const hours = [6, 8, 10, 12, 14, 15, 17, 19, 21, 23, 1];
    const baseCurve = [42, 68, 82, 74, 60, 52, 62, 58, 48, 34, 20];
    const curve = hours.map((hr, idx) => {
      let val = baseCurve[idx] + Math.round((total - 60) * 0.25);
      if (hr === dipHour || Math.abs(hr - dipHour) === 1) {
        val -= Math.round((100 - rec) * 0.34);
      }
      if (q3.tag === "am_fog" && hr <= 10) val -= 20;
      if (q3.tag === "night_spike" && hr >= 21) val += 26;
      if (q4.tag === "blue_light" && hr >= 23) val += 18;
      return { hr, val: clamp(val, 14, 95) };
    });

    const minPoint = curve.slice(1, 9).reduce((acc, p) => (p.val < acc.val ? p : acc), curve[1]);

    // Free insights (20%)
    const freePoints = [
      `가장 취약한 지표는 [${weakest.name}: ${weakest.score}점]입니다. 이 1개 축만 +15점 끌어올려도 체감 피로가 가장 빠르게 줄어듭니다.`,
      `예측 24시간 곡선상 [${String(minPoint.hr).padStart(2, "0")}시 전후(에너지 ${minPoint.val}%)]가 주 방전 지점으로 계산되었습니다.`,
      q4.tag === "clean_cutoff"
        ? "카페인·야식 마감 규율은 양호하므로, 수면 환경(온도·빛)과 기상 직후 광노출 타이밍 최적화에 집중하는 것이 유리합니다."
        : "야간 각성 자극(늦은 카페인·식사·화면)이 다음 날 오후 방전을 재유발하는 24시간 지연 루프가 감지되었습니다."
    ];

    // Locked Section 1: 24h Personalized Timetable
    const timetable = [
      { time: "07:00~08:00", act: q3.tag === "am_fog" ? "기상 직후 10분 야외 자연광 노출 + 미온수 300ml (첫 커피는 기상 90분 후로 지연)" : "기상 시각 편차를 주말 포함 ±45분 이내로 고정하고 창가 자연광 5분 확보" },
      { time: "10:00~12:00", act: "고인지·핵심 의사결정 업무 배치 (아데노신 축적 최저 골든타임)" },
      { time: `${String(minPoint.hr).padStart(2, "0")}:00 전후`, act: "방전 구간 선제 방어: 카페인 대신 10분 보행·스트레칭 또는 15분 파워냅으로 2차 하락 차단" },
      { time: "19:30~21:00", act: q4.tag === "late_meal" ? "저녁 식사 최소 취침 3시간 전 마감 + 가벼운 효소·온수 루틴으로 야간 소화 부하 최소화" : "실내 조도를 난색(3000K 이하)으로 낮추고 심부체온 하강 준비 시작" },
      { time: "22:30~23:30", act: q5.tag === "temp_sensitive" || q5.tag === "allergy_heat" ? "침실 온도 19~21℃ · 통기성 침구 세팅 후 침대 위 스마트폰 30분 오프" : "미온수 샤워(취침 60분 전)로 말초 혈관 이완 후 15분 내 입면 유도" }
    ];

    // Locked Section 2: 7-Day Action Plan & Habits to Cut
    const planItems = [
      "Day 1~2 [리셋]: 주말 포함 기상 시각을 1개 숫자로 고정하고, 오후 2시 이후 카페인을 디카페인/허브티로 전면 대체",
      "Day 3~4 [방전 차단]: 방전 구간 30분 전(예: 14:30) 5분 산책 + 단백질 위주 점심으로 혈당 스파이크 제거",
      "Day 5~7 [환경·루틴 고정]: 취침 60분 전 화면 밝기 20% 제한 + 침실 열감/습도 점검 체크리스트 3일 연속 달성"
    ];
    const cutHabits = [
      q4.tag === "blue_light" ? "1순위 중단: 침대에 누운 채 15분 이상 밝은 스마트폰 화면 시청 (멜라토닌 분비 40~60분 지연)" : "1순위 중단: 오후 방전 시 15시 이후 추가 커피 섭취 (6시간 반감기로 야간 서파 수면 감소)",
      q1_isLag(answers[0]) ? "2순위 중단: 주말 2시간 이상 몰아자기 (매주 월요일 시차 적응 피로 반복)" : "2순위 중단: 잠이 안 올 때 침대에서 30분 이상 시계 보며 뒤척이기",
      q5.tag === "temp_sensitive" || q5.tag === "allergy_heat"
        ? "3순위 중단: 통기성 떨어지는 두꺼운 침구·높은 난방 유지 (새벽 2~4시 열감 미세 각성 주원인)"
        : "3순위 중단: 취침 2시간 이내 야식·당류 간식 섭취 (야간 심부체온 상승 및 아침 붓기 유발)"
    ];

    // Locked Section 3: Environment & D2C Cross-Sell Matching Slot
    const isBeddingPriority = q5.tag === "temp_sensitive" || q5.tag === "allergy_heat" || q6.goal === "deep_sleep";
    const envGuide = isBeddingPriority
      ? "응답 결과, 침실 열감·통기성·소재 자극이 수면 효율을 가장 크게 깎고 있습니다. 침실 온도는 19~21℃, 습도는 45~55%를 유지하고, 수분·열 배출이 빠른 통기성·알러지케어 베딩 레이어링으로 새벽 2~4시 미세 각성을 차단해야 합니다."
      : "응답 결과, 야간 소화 부담과 다음 날 오후 에너지 급락이 핵심 병목입니다. 저녁 식사 마감 시각을 앞당기고, 기상 직후 수분·가벼운 데일리 바디 루틴과 취침 전 저자극 쿨다운 환경을 결합하면 7일 내 아침 개운함 지표가 크게 개선됩니다.";

    const crossSell = isBeddingPriority
      ? {
          title: "✨ [D2C 교차추천 슬롯 데모] 통기성·알러지케어 숙면 베딩 기준",
          desc: "열감·새벽 각성이 잦은 유형(R-03/환경 민감)에게 적합한 고밀도 알러지케어·사계절 온도 조절 침구 체크리스트와 맞춤 상품 큐레이션으로 자연스럽게 연결되는 퍼널 슬롯입니다."
        }
      : {
          title: "✨ [D2C 교차추천 슬롯 데모] 가벼운 하루 · 데일리 이너뷰티 루틴 기준",
          desc: "오후 방전·아침 무거움이 반복되는 유형(R-04/R-05)에게 적합한 저녁 소화 부담 완화·데일리 바디 루틴 큐레이션으로 연결해 실물 커머스 신규 고객 획득 비용(CAC)을 낮추는 퍼널 슬롯입니다."
        };

    return {
      total,
      axes,
      weakest,
      persona,
      curve,
      minPoint,
      freePoints,
      timetable,
      planItems,
      cutHabits,
      envGuide,
      crossSell
    };
  }

  function q1_isLag(a0) {
    return a0 && (a0.tag === "jetlag" || a0.tag === "chaotic");
  }

  // -------------------------------------------------------------------------
  // 4. Pure SVG 24h Curve Renderer
  // -------------------------------------------------------------------------
  function buildEnergySvg(curve, minPoint) {
    const W = 360, H = 132, padL = 24, padR = 16, padT = 18, padB = 28;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const pts = curve.map((p, i) => {
      const x = padL + (i / (curve.length - 1)) * plotW;
      const y = padT + (1 - p.val / 100) * plotH;
      return { ...p, x: +x.toFixed(1), y: +y.toFixed(1) };
    });

    let lineD = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const cur = pts[i];
      const cx = +((prev.x + cur.x) / 2).toFixed(1);
      lineD += ` C ${cx} ${prev.y}, ${cx} ${cur.y}, ${cur.x} ${cur.y}`;
    }
    const areaD = `${lineD} L ${pts[pts.length - 1].x} ${padT + plotH} L ${pts[0].x} ${padT + plotH} Z`;
    const minPt = pts.find((p) => p.hr === minPoint.hr) || pts[5];
    const labelX = Math.min(Math.max(minPt.x - 36, 26), W - 96);

    const xLabels = pts
      .filter((_, idx) => idx % 2 === 0)
      .map((p) => `<text x="${p.x}" y="${H - 8}" text-anchor="middle" font-size="10" fill="#8B95A1">${String(p.hr).padStart(2, "0")}시</text>`)
      .join("");

    return `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="24시간 예측 에너지 커브">
        <defs>
          <linearGradient id="resGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3182F6" stop-opacity="0.30" />
            <stop offset="100%" stop-color="#3182F6" stop-opacity="0.02" />
          </linearGradient>
        </defs>
        <line x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}" stroke="#F1F3F5" stroke-dasharray="3 3" />
        <line x1="${padL}" y1="${padT + plotH / 2}" x2="${W - padR}" y2="${padT + plotH / 2}" stroke="#F1F3F5" stroke-dasharray="3 3" />
        <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="#E2E8F0" />
        <path d="${areaD}" fill="url(#resGrad)" />
        <path d="${lineD}" fill="none" stroke="#3182F6" stroke-width="3" stroke-linecap="round" />
        <circle cx="${minPt.x}" cy="${minPt.y}" r="5.5" fill="#F04452" stroke="#FFFFFF" stroke-width="2" />
        <rect x="${labelX}" y="${Math.max(minPt.y - 28, 2)}" width="86" height="19" rx="6" fill="#FFECEE" />
        <text x="${labelX + 43}" y="${Math.max(minPt.y - 15, 15)}" text-anchor="middle" font-size="10" font-weight="800" fill="#C92A38">${String(minPt.hr).padStart(2, "0")}시 최저 ${minPt.val}%</text>
        ${xLabels}
      </svg>
    `;
  }

  // -------------------------------------------------------------------------
  // 5. Screen Switching & UI Rendering
  // -------------------------------------------------------------------------
  const $ = (id) => document.getElementById(id);

  function showScreen(screenId) {
    ["screen-landing", "screen-quiz", "screen-loading", "screen-result"].forEach((id) => {
      $(id).classList.toggle("active", id === screenId);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function renderQuestion() {
    const q = QUESTIONS[state.qIndex];
    const step = state.qIndex + 1;
    const pct = Math.round((step / QUESTIONS.length) * 100);
    $("quiz-step-label").textContent = `문항 ${step} / ${QUESTIONS.length}`;
    $("quiz-pct-label").textContent = `${pct}%`;
    $("quiz-progress-fill").style.width = `${pct}%`;
    $("quiz-question").textContent = q.title;
    $("quiz-desc").textContent = q.desc;

    const wrap = $("quiz-options");
    wrap.innerHTML = "";
    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt-btn";
      if (state.answers[state.qIndex] === opt) btn.classList.add("selected");
      btn.innerHTML = `<span class="opt-main">${opt.label}</span><span class="opt-sub">${opt.sub}</span>`;
      btn.addEventListener("click", () => {
        const stepMs = Date.now() - state.stepStartedAt;
        state.answers[state.qIndex] = opt;
        trackEvent(`complete_q${step}`, { q_id: q.id, option_idx: idx, tag: opt.tag || opt.goal, dwell_ms: stepMs });
        if (state.qIndex < QUESTIONS.length - 1) {
          state.qIndex += 1;
          state.stepStartedAt = Date.now();
          renderQuestion();
        } else {
          runAnalysisFlow(false);
        }
      });
      wrap.appendChild(btn);
    });

    $("btn-quiz-back").style.visibility = state.qIndex === 0 ? "visible" : "visible";
    $("btn-quiz-back").textContent = state.qIndex === 0 ? "← 처음으로" : "← 이전 문항";
  }

  function runAnalysisFlow(isQuickSample) {
    showScreen("screen-loading");
    const delay = isQuickSample ? 320 : 850;
    setTimeout(() => {
      state.result = computeDiagnosis(state.answers);
      state.unlocked = false;
      state.unlockMethod = null;
      renderResult();
      showScreen("screen-result");
      trackEvent("view_free_result", {
        persona: state.result.persona.code,
        total_score: state.result.total,
        weakest_axis: state.result.weakest.key,
        quick_sample: isQuickSample
      });
    }, delay);
  }

  function renderResult() {
    const r = state.result;
    $("res-type-code").textContent = r.persona.code;
    $("res-type-name").textContent = r.persona.name;
    $("res-total-score").textContent = r.total;
    $("res-bottleneck").textContent = r.persona.bottleneck;

    // 4-axis bars
    $("res-axes").innerHTML = r.axes
      .map((ax) => {
        const color = ax.score >= 70 ? "#00B894" : ax.score >= 50 ? "#3182F6" : "#F04452";
        return `
          <div class="axis-row">
            <div class="axis-head">
              <span>${ax.name}</span>
              <span style="color: ${color};">${ax.score}점</span>
            </div>
            <div class="axis-track">
              <div class="axis-bar" style="width: ${ax.score}%; background: ${color};"></div>
            </div>
          </div>
        `;
      })
      .join("");

    // SVG Curve
    $("res-dip-badge").textContent = `${String(r.minPoint.hr).padStart(2, "0")}시 최저 ${r.minPoint.val}%`;
    $("res-svg-curve").innerHTML = buildEnergySvg(r.curve, r.minPoint);
    $("res-curve-caption").textContent = `응답 패턴 기준, ${String(r.minPoint.hr).padStart(2, "0")}시 전후에 에너지 최저점(${r.minPoint.val}%)이 형성됩니다. 이 시점 30분 전 선제 개입이 핵심입니다.`;

    // Free points
    $("res-free-points").innerHTML = r.freePoints.map((p) => `<li>${p}</li>`).join("");

    // Locked sections content
    $("res-teaser-1").textContent = `미리보기: [${r.timetable[0].time}] ${r.timetable[0].act}`;
    $("res-timetable").innerHTML = r.timetable
      .map((row) => `<div class="timetable-item"><div class="tt-time">${row.time}</div><div class="tt-act">${row.act}</div></div>`)
      .join("");

    $("res-teaser-2").textContent = `미리보기: ${r.planItems[0]}`;
    $("res-plan").innerHTML = `
      <div style="font-size: 13px; font-weight: 800; margin-bottom: 6px; color: var(--text);">7일 리셋 로드맵</div>
      <ul class="free-list" style="margin-bottom: 12px;">${r.planItems.map((x) => `<li>${x}</li>`).join("")}</ul>
      <div style="font-size: 13px; font-weight: 800; margin-bottom: 6px; color: #C92A38;">즉시 중단할 치명 습관 Top 3</div>
      <ul class="free-list">${r.cutHabits.map((x) => `<li>${x}</li>`).join("")}</ul>
    `;

    $("res-teaser-3").textContent = `미리보기: ${r.envGuide.slice(0, 56)}...`;
    $("res-env-guide").textContent = r.envGuide;
    $("res-cross-title").textContent = r.crossSell.title;
    $("res-cross-desc").textContent = r.crossSell.desc;

    applyLockUI(false);
  }

  function applyLockUI(unlocked) {
    state.unlocked = unlocked;
    ["lock-sec-1", "lock-sec-2", "lock-sec-3"].forEach((id) => {
      const el = $(id);
      el.classList.toggle("is-locked", !unlocked);
      const badge = el.querySelector("[data-lock-badge]");
      if (badge) {
        badge.className = unlocked ? "unlock-badge" : "lock-badge";
        badge.textContent = unlocked ? "🔓 열람 가능" : "🔒 유료";
      }
    });
    $("paywall-box").classList.toggle("hidden", unlocked);
    $("unlocked-banner").classList.toggle("show", unlocked);
    $("ad-progress").classList.remove("active");
  }

  // -------------------------------------------------------------------------
  // 6. PM Analytics Drawer (Event Log + ROAS Unit Economics Simulator)
  // -------------------------------------------------------------------------
  function renderEventLog() {
    $("ev-count").textContent = state.events.length;
    const box = $("pm-event-log");
    box.innerHTML = state.events
      .slice()
      .reverse()
      .map((ev) => `
        <div class="ev-row">
          <div class="ev-top"><span>${ev.event}</span><span>+${ev.elapsed_ms}ms (${ev.ts})</span></div>
          <div class="ev-meta">${JSON.stringify(ev.params)}</div>
        </div>
      `)
      .join("");
  }

  function updateUnitEconomics() {
    const cpc = Number($("sim-cpc").value);
    const compRate = Number($("sim-comp").value) / 100;
    const payRate = Number($("sim-pay").value) / 100;
    const price = Number($("sim-price").value);
    const feeRate = state.simChannel === "web" ? 0.035 : 0.15;
    const apiCost = 100;

    $("lbl-cpc").textContent = `${cpc.toLocaleString()}원`;
    $("lbl-comp").textContent = `${Math.round(compRate * 100)}%`;
    $("lbl-pay").textContent = `${(payRate * 100).toFixed(1)}%`;
    $("lbl-price").textContent = `${price.toLocaleString()}원`;

    const finalCvr = compRate * payRate; // visit -> paid
    const cpa = finalCvr > 0 ? Math.round(cpc / finalCvr) : 0;
    const roas = cpa > 0 ? Math.round((price / cpa) * 100) : 0;
    const netRevenue = Math.round(price * (1 - feeRate)) - apiCost;
    const contribMargin = netRevenue - cpa;
    const bepCvr = netRevenue > 0 ? ((cpc / netRevenue) * 100).toFixed(2) : "∞";

    $("kpi-cvr").textContent = `${(finalCvr * 100).toFixed(2)}%`;
    $("kpi-cpa").textContent = `${cpa.toLocaleString()}원`;
    $("kpi-roas").textContent = `${roas}%`;
    $("kpi-roas").className = `v ${contribMargin >= 0 ? "good" : "bad"}`;

    $("kpi-margin").textContent = `${contribMargin >= 0 ? "+" : ""}${contribMargin.toLocaleString()}원`;
    $("kpi-margin").className = `v ${contribMargin >= 0 ? "good" : "bad"}`;

    const verdict = $("kpi-verdict");
    if (contribMargin >= 0) {
      verdict.className = "verdict-bar good";
      verdict.textContent = `✅ 흑자 스케일업 가능 (건당 +${contribMargin.toLocaleString()}원) — 채널 수수료(${(feeRate * 100).toFixed(1)}%)·API(100원) 차감 후 손익분기 최소 CVR은 ${bepCvr}%입니다.`;
    } else {
      verdict.className = "verdict-bar bad";
      verdict.textContent = `⚠️ 적자 구간 (건당 ${contribMargin.toLocaleString()}원) — 흑자 전환을 위해 최종 CVR ≥ ${bepCvr}% 달성, 객단가 상향, 또는 CPC 절감이 필요합니다.`;
    }
  }

  // -------------------------------------------------------------------------
  // 7. Wire Up All Controls
  // -------------------------------------------------------------------------
  $("btn-home-logo").addEventListener("click", (e) => {
    e.preventDefault();
    showScreen("screen-landing");
  });

  $("btn-start-quiz").addEventListener("click", () => {
    state.qIndex = 0;
    state.answers = [];
    state.stepStartedAt = Date.now();
    trackEvent("start_quiz", { source: "hero_primary_cta" });
    renderQuestion();
    showScreen("screen-quiz");
  });

  $("btn-quick-sample").addEventListener("click", () => {
    state.answers = [
      QUESTIONS[0].options[2],
      QUESTIONS[1].options[2],
      QUESTIONS[2].options[1],
      QUESTIONS[3].options[1],
      QUESTIONS[4].options[1],
      QUESTIONS[5].options[1]
    ];
    trackEvent("click_quick_sample", { preset: "pm_crash_temp_sensitive" });
    runAnalysisFlow(true);
  });

  $("btn-quiz-back").addEventListener("click", () => {
    if (state.qIndex === 0) {
      showScreen("screen-landing");
    } else {
      state.qIndex -= 1;
      state.stepStartedAt = Date.now();
      renderQuestion();
    }
  });

  $("btn-unlock-pay").addEventListener("click", () => {
    trackEvent("click_paywall", { method: "web_pg_4900", demo: true });
    applyLockUI(true);
    state.unlockMethod = "web_pg_4900";
    trackEvent("unlock_demo_pay", { price_krw: 4900, fee_rate: 0.035 });
    showToast("🔓 데모 결제 완료 — 풀 리포트가 열렸습니다!");
  });

  $("btn-unlock-ad").addEventListener("click", () => {
    const adBox = $("ad-progress");
    if (adBox.classList.contains("active")) return;
    trackEvent("click_paywall", { method: "apps_in_toss_reward_ad", demo: true });
    adBox.classList.add("active");
    let sec = 3;
    $("ad-countdown").textContent = sec;
    const timer = setInterval(() => {
      sec -= 1;
      if (sec <= 0) {
        clearInterval(timer);
        applyLockUI(true);
        state.unlockMethod = "reward_ad";
        trackEvent("unlock_demo_ad", { reward_sec: 3, channel: "apps_in_toss" });
        showToast("🎬 리워드 체험 완료 — 풀 리포트가 열렸습니다!");
      } else {
        $("ad-countdown").textContent = sec;
      }
    }, 1000);
  });

  $("btn-cross-sell").addEventListener("click", () => {
    trackEvent("click_cross_sell", {
      persona: state.result ? state.result.persona.code : "none",
      slot_title: state.result ? state.result.crossSell.title : ""
    });
    showToast("📌 D2C 교차판매 클릭 이벤트가 PM 분석 뷰에 기록되었습니다.");
  });

  $("btn-print-pdf").addEventListener("click", () => {
    trackEvent("click_print_pdf", { unlocked: state.unlocked });
    window.print();
  });

  $("btn-copy-share").addEventListener("click", async () => {
    if (!state.result) return;
    const r = state.result;
    const summary = `[RhythmLab 리듬 진단 결과]\n• 유형: ${r.persona.name} (${r.total}점/100점)\n• 주 방전 구간: ${String(r.minPoint.hr).padStart(2, "0")}시 전후 (${r.minPoint.val}%)\n• 최우선 보완 지표: ${r.weakest.name} (${r.weakest.score}점)\n• 무료 체험: ${window.location.href}`;
    try {
      await navigator.clipboard.writeText(summary);
      showToast("📋 내 리듬 진단 요약이 클립보드에 복사되었습니다!");
    } catch {
      showToast("📋 요약 복사를 지원하지 않는 환경입니다.");
    }
    trackEvent("share_result", { persona: r.persona.code, total_score: r.total });
  });

  $("btn-restart").addEventListener("click", () => {
    trackEvent("click_restart", {});
    showScreen("screen-landing");
  });

  // PM Drawer Toggle & Tabs
  function setPmOpen(open) {
    $("pm-panel").classList.toggle("open", open);
    $("btn-pm-toggle").classList.toggle("active", open);
    $("btn-pm-toggle").setAttribute("aria-expanded", String(open));
    trackEvent("toggle_pm_view", { open });
  }

  $("btn-pm-toggle").addEventListener("click", () => {
    setPmOpen(!$("pm-panel").classList.contains("open"));
  });
  $("btn-pm-close").addEventListener("click", () => setPmOpen(false));

  document.querySelectorAll("[data-pm-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-pm-tab");
      document.querySelectorAll("[data-pm-tab]").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".pm-pane").forEach((p) => p.classList.toggle("active", p.id === `pm-pane-${target}`));
    });
  });

  $("btn-copy-events").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(state.events, null, 2));
      showToast("📋 퍼널 이벤트 JSON이 복사되었습니다!");
    } catch {
      showToast("복사에 실패했습니다.");
    }
  });

  document.querySelectorAll("[data-channel]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.simChannel = btn.getAttribute("data-channel");
      document.querySelectorAll("[data-channel]").forEach((b) => b.classList.toggle("active", b === btn));
      updateUnitEconomics();
    });
  });

  ["sim-cpc", "sim-comp", "sim-pay", "sim-price"].forEach((id) => {
    $(id).addEventListener("input", updateUnitEconomics);
  });

  // Init
  updateUnitEconomics();
  trackEvent("view_landing", { viewport: `${window.innerWidth}x${window.innerHeight}`, ua_mobile: window.innerWidth <= 480 });
})();
