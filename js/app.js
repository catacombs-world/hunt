(function () {
  const data = CATACOMBS_DATA;
  const overview = window.OVERVIEW_DATA || [];

  let currentWeekIndex = 0;
  let mobileWeekIndex = 0;
  let mobileTierIndex = 0;

  /* ---------- Общие ---------- */

  function formatNumber(n) {
    if (n === null || n === undefined) return "";
    return n.toLocaleString("ru-RU");
  }

  function sortMonstersAsc(monsters) {
    return [...monsters].sort((a, b) => {
      const getBaseHp = (m) => {
        if (!m || !m.gradations) return Infinity;
        const first = m.gradations.find(g => g && g.hp !== null && g.hp !== undefined);
        return first ? first.hp : Infinity;
      };
      return getBaseHp(a) - getBaseHp(b);
    });
  }

  function getWeekData(weekIndex) {
    const cycle = data.cycles[0];
    return cycle.weeks.find(w => w.week === weekIndex + 1) || null;
  }

  /* ---------- ДЕСКТОП ---------- */

  const weekTabs = document.getElementById("weekTabs");
  const overviewBody = document.getElementById("overviewBody");
  const weekTitle = document.getElementById("weekTitle");
  const weekSubtitle = document.getElementById("weekSubtitle");
  const tiersContainer = document.getElementById("tiersContainer");

  function renderDesktopWeekTabs() {
    weekTabs.innerHTML = "";

    for (let i = 1; i <= 9; i++) {
      const btn = document.createElement("button");
      btn.className = "week-tab" + (i === 9 ? " rune" : "");
      if (i - 1 === currentWeekIndex) btn.classList.add("active");
      btn.textContent = i;
      btn.addEventListener("click", () => {
        currentWeekIndex = i - 1;
        mobileWeekIndex = currentWeekIndex;
        mobileTierIndex = 0;
        renderAll();
      });
      weekTabs.appendChild(btn);
    }
  }

  function createOverviewEntityCell(entity) {
    const td = document.createElement("td");
    td.className = "ov-cell";

    const isEmpty = !entity || !entity.name || entity.name === "Нет данных";

    const wrap = document.createElement("div");
    wrap.className = "ov-entity";

    const icon = document.createElement("div");
    icon.className = "ov-icon" + (isEmpty ? " empty" : "");

    if (entity && entity.icon) {
      const img = document.createElement("img");
      img.src = entity.icon;
      img.alt = entity.name;
      img.onerror = () => {
        icon.classList.add("empty");
        icon.textContent = (entity.name || "?").charAt(0);
      };
      icon.appendChild(img);
    } else {
      icon.classList.add("empty");
      icon.textContent = isEmpty ? "—" : entity.name.charAt(0);
    }

    const label = document.createElement("div");
    label.className = "ov-label" + (isEmpty ? " empty" : "");
    label.textContent = isEmpty ? "Нет данных" : entity.name;

    wrap.appendChild(icon);
    wrap.appendChild(label);

    if (!isEmpty && entity.race && entity.race !== "—") {
      const race = document.createElement("div");
      race.className = "ov-race";
      race.textContent = entity.race;
      wrap.appendChild(race);
    }

    td.appendChild(wrap);
    return td;
  }

  function renderOverview() {
    if (!overviewBody) return;
    overviewBody.innerHTML = "";

    overview.forEach(item => {
      const tr = document.createElement("tr");
      if (item.week - 1 === currentWeekIndex) tr.classList.add("active");
      if (item.isRune) tr.classList.add("rune");

      tr.addEventListener("click", () => {
        currentWeekIndex = item.week - 1;
        mobileWeekIndex = currentWeekIndex;
        mobileTierIndex = 0;
        renderAll();
      });

      const tdWeek = document.createElement("td");
      tdWeek.className = "week-cell";

      const weekName = document.createElement("div");
      weekName.className = "week-name";
      weekName.textContent = item.title;

      const weekSub = document.createElement("div");
      weekSub.className = "week-sub";
      weekSub.textContent = item.subtitle || "";

      tdWeek.appendChild(weekName);
      tdWeek.appendChild(weekSub);

      tr.appendChild(tdWeek);
      tr.appendChild(createOverviewEntityCell(item.bigBoss));
      tr.appendChild(createOverviewEntityCell(item.elite350));
      tr.appendChild(createOverviewEntityCell(item.elite75));
      tr.appendChild(createOverviewEntityCell(item.cannon));

      overviewBody.appendChild(tr);
    });
  }

  function renderMonsterCard(monster) {
    const card = document.createElement("div");
    const isEmpty = !monster || monster.name === "Нет данных";
    card.className = "monster-card" + (isEmpty ? " empty" : "");

    const head = document.createElement("div");
    head.className = "monster-head";

    const icon = document.createElement("div");
    icon.className = "monster-icon";

    if (monster && monster.icon) {
      const img = document.createElement("img");
      img.src = monster.icon;
      img.alt = monster.name;
      img.onerror = () => {
        icon.textContent = (monster.name || "?").charAt(0);
      };
      icon.appendChild(img);
    } else {
      icon.textContent = monster && monster.name ? monster.name.charAt(0) : "?";
    }

    const info = document.createElement("div");
    const name = document.createElement("div");
    name.className = "monster-name";
    name.textContent = monster ? monster.name : "Нет данных";

    const race = document.createElement("div");
    race.className = "monster-race";
    race.textContent = monster && monster.race && monster.race !== "—"
      ? monster.race
      : "Раса не указана";

    info.appendChild(name);
    info.appendChild(race);
    head.appendChild(icon);
    head.appendChild(info);

    const table = document.createElement("table");
    table.className = "grad-table";
    table.innerHTML = `
      <thead>
        <tr>
          <th>Град.</th>
          <th>Здоровье</th>
          <th>Очки</th>
        </tr>
      </thead>
      <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");
    const grads = monster && monster.gradations
      ? monster.gradations
      : [null, null, null, null, null, null];

    grads.forEach((g, idx) => {
      const tr = document.createElement("tr");
      const tdNum = document.createElement("td");
      tdNum.textContent = idx + 1;

      const tdHp = document.createElement("td");
      const tdPts = document.createElement("td");

      if (g) {
        tdHp.textContent = formatNumber(g.hp);
        tdPts.textContent = formatNumber(g.points);
      } else {
        tdHp.textContent = "—";
        tdHp.className = "empty-cell";
        tdPts.textContent = "—";
        tdPts.className = "empty-cell";
      }

      tr.appendChild(tdNum);
      tr.appendChild(tdHp);
      tr.appendChild(tdPts);
      tbody.appendChild(tr);
    });

    card.appendChild(head);
    card.appendChild(table);
    return card;
  }

  function renderTiers(week) {
    tiersContainer.innerHTML = "";

    if (!week) {
      tiersContainer.innerHTML =
        `<div class="tier-block"><div class="muted">Данные по мобам для этой недели пока не заполнены.</div></div>`;
      return;
    }

    week.tiers.forEach(tierData => {
      const block = document.createElement("section");
      block.className = "tier-block";

      const header = document.createElement("div");
      header.className = "tier-header";

      const title = document.createElement("h3");
      title.textContent = `Тир ${tierData.tier}`;
      header.appendChild(title);

      if (tierData.powerRequired) {
        const badge = document.createElement("span");
        badge.className = "power-badge" +
          (tierData.powerExact === false ? " warn" : "");
        badge.textContent = `Мощь колоды: ${formatNumber(tierData.powerRequired)}` +
          (tierData.powerExact === false ? " (не точно)" : "");
        header.appendChild(badge);
      }

      const grid = document.createElement("div");
      grid.className = "monsters-grid";

      const sorted = sortMonstersAsc(tierData.monsters || []);
      sorted.forEach(m => grid.appendChild(renderMonsterCard(m)));

      block.appendChild(header);
      block.appendChild(grid);
      tiersContainer.appendChild(block);
    });
  }

  function renderDesktop() {
    const weekNumber = currentWeekIndex + 1;
    const week = getWeekData(currentWeekIndex);

    weekTitle.textContent = `Неделя ${weekNumber}`;
    weekSubtitle.textContent = weekNumber === 9
      ? "Рунная неделя"
      : week
        ? "Обычная Охота"
        : "Мобы за эту неделю пока не внесены";

    renderDesktopWeekTabs();
    renderOverview();
    renderTiers(week);
  }

  /* ---------- МОБИЛЬНАЯ ВЕРСИЯ ---------- */

  const mWeekBar = document.getElementById("mWeekBar");
  const mContent = document.getElementById("mContent");

  function createIconBox(className, entity) {
    const box = document.createElement("div");
    const isEmpty = !entity || !entity.name || entity.name === "Нет данных";
    box.className = className + (isEmpty ? " empty" : "");

    if (entity && entity.icon) {
      const img = document.createElement("img");
      img.src = entity.icon;
      img.alt = entity.name;
      img.onerror = () => {
        box.classList.add("empty");
        box.textContent = (entity.name || "?").charAt(0);
      };
      box.appendChild(img);
    } else {
      box.classList.add("empty");
      box.textContent = isEmpty ? "—" : entity.name.charAt(0);
    }
    return box;
  }

  function renderMobileWeekBar() {
    mWeekBar.innerHTML = "";

    for (let i = 1; i <= 9; i++) {
      const btn = document.createElement("button");
      btn.className = "m-week-pill" + (i === 9 ? " rune" : "");
      if (i - 1 === mobileWeekIndex) btn.classList.add("active");
      btn.textContent = i;
      btn.addEventListener("click", () => {
        mobileWeekIndex = i - 1;
        currentWeekIndex = mobileWeekIndex;
        mobileTierIndex = 0;
        renderAll();
      });
      mWeekBar.appendChild(btn);
    }
  }

  function renderMobileMiniCard(label, entity) {
    const card = document.createElement("div");
    card.className = "m-mini-card";

    const lbl = document.createElement("div");
    lbl.className = "m-mini-label";
    lbl.textContent = label;

    const isEmpty = !entity || !entity.name || entity.name === "Нет данных";
    const icon = createIconBox("m-mini-icon", entity);

    const name = document.createElement("div");
    name.className = "m-mini-name";
    name.textContent = isEmpty ? "Нет данных" : entity.name;

    card.appendChild(lbl);
    card.appendChild(icon);
    card.appendChild(name);

    if (!isEmpty && entity.race && entity.race !== "—") {
      const race = document.createElement("div");
      race.className = "m-mini-race";
      race.textContent = entity.race;
      card.appendChild(race);
    }

    return card;
  }

  function renderMobileMonster(monster) {
    const card = document.createElement("div");
    const isEmpty = !monster || monster.name === "Нет данных";
    card.className = "m-monster-card" + (isEmpty ? " empty" : "");

    const top = document.createElement("div");
    top.className = "m-monster-top";

    const icon = document.createElement("div");
    icon.className = "m-monster-icon";
    if (monster && monster.icon) {
      const img = document.createElement("img");
      img.src = monster.icon;
      img.alt = monster.name;
      img.onerror = () => {
        icon.textContent = (monster.name || "?").charAt(0);
      };
      icon.appendChild(img);
    } else {
      icon.textContent = monster && monster.name ? monster.name.charAt(0) : "?";
    }

    const info = document.createElement("div");
    const name = document.createElement("div");
    name.className = "m-monster-name";
    name.textContent = monster ? monster.name : "Нет данных";

    const race = document.createElement("div");
    race.className = "m-monster-race";
    race.textContent = monster && monster.race && monster.race !== "—"
      ? monster.race
      : "Раса не указана";

    info.appendChild(name);
    info.appendChild(race);
    top.appendChild(icon);
    top.appendChild(info);

    const table = document.createElement("table");
    table.className = "m-grad-table";
    table.innerHTML = `
      <thead>
        <tr>
          <th>Град.</th>
          <th>Здоровье</th>
          <th>Очки</th>
        </tr>
      </thead>
      <tbody></tbody>
    `;

    const tbody = table.querySelector("tbody");
    const grads = monster && monster.gradations
      ? monster.gradations
      : [null, null, null, null, null, null];

    grads.forEach((g, idx) => {
      const tr = document.createElement("tr");

      const tdNum = document.createElement("td");
      tdNum.textContent = idx + 1;

      const tdHp = document.createElement("td");
      const tdPts = document.createElement("td");

      if (g) {
        tdHp.textContent = formatNumber(g.hp);
        tdPts.textContent = formatNumber(g.points);
      } else {
        tdHp.textContent = "—";
        tdHp.className = "empty-cell";
        tdPts.textContent = "—";
        tdPts.className = "empty-cell";
      }

      tr.appendChild(tdNum);
      tr.appendChild(tdHp);
      tr.appendChild(tdPts);
      tbody.appendChild(tr);
    });

    card.appendChild(top);
    card.appendChild(table);
    return card;
  }

  function renderMobile() {
    renderMobileWeekBar();
    mContent.innerHTML = "";

    const weekNumber = mobileWeekIndex + 1;
    const overviewItem = overview.find(o => o.week === weekNumber) || {};
    const weekData = getWeekData(mobileWeekIndex);

    // Заголовок недели
    const head = document.createElement("div");
    head.className = "m-week-head";

    const h2 = document.createElement("h2");
    h2.textContent = overviewItem.title || `Неделя ${weekNumber}`;

    const sub = document.createElement("p");
    sub.textContent = overviewItem.subtitle ||
      (weekNumber === 9 ? "Рунная неделя" : "Обычная Охота");

    head.appendChild(h2);
    head.appendChild(sub);
    mContent.appendChild(head);

    // Главные цели
    const titleTargets = document.createElement("div");
    titleTargets.className = "m-section-title";
    titleTargets.textContent = "Главное на неделе";
    mContent.appendChild(titleTargets);

    const bigBoss = overviewItem.bigBoss || null;
    const isBossEmpty = !bigBoss || !bigBoss.name || bigBoss.name === "Нет данных";

    const bossCard = document.createElement("div");
    bossCard.className = "m-bigboss-card";

    const bossLabel = document.createElement("div");
    bossLabel.className = "m-card-label";
    bossLabel.textContent = "Большой босс · главная награда";

    const bossBody = document.createElement("div");
    bossBody.className = "m-bigboss-body";

    const bossIcon = createIconBox("m-bigboss-icon", bigBoss);

    const bossInfo = document.createElement("div");
    const bossName = document.createElement("div");
    bossName.className = "m-entity-name";
    bossName.textContent = isBossEmpty ? "Нет данных" : bigBoss.name;

    bossInfo.appendChild(bossName);

    if (!isBossEmpty && bigBoss.race && bigBoss.race !== "—") {
      const bossRace = document.createElement("div");
      bossRace.className = "m-entity-race";
      bossRace.textContent = bigBoss.race;
      bossInfo.appendChild(bossRace);
    }

    bossBody.appendChild(bossIcon);
    bossBody.appendChild(bossInfo);
    bossCard.appendChild(bossLabel);
    bossCard.appendChild(bossBody);
    mContent.appendChild(bossCard);

    // 3 карточки: 350кк, 7.5кк, Пушка
    const subGrid = document.createElement("div");
    subGrid.className = "m-sub-grid";
    subGrid.appendChild(renderMobileMiniCard("Элитка 350кк", overviewItem.elite350));
    subGrid.appendChild(renderMobileMiniCard("Элитка 7.5кк", overviewItem.elite75));
    subGrid.appendChild(renderMobileMiniCard("Пушка", overviewItem.cannon));
    mContent.appendChild(subGrid);

    // Мобы
    const titleMonsters = document.createElement("div");
    titleMonsters.className = "m-section-title";
    titleMonsters.textContent = "Мобы по тирам";
    mContent.appendChild(titleMonsters);

    const tiers = weekData && weekData.tiers ? weekData.tiers : [];
    const tabs = document.createElement("div");
    tabs.className = "m-tier-tabs";

    for (let i = 0; i < 4; i++) {
      const btn = document.createElement("button");
      btn.className = "m-tier-tab" + (i === mobileTierIndex ? " active" : "");
      btn.textContent = `Тир ${i + 1}`;
      btn.addEventListener("click", () => {
        mobileTierIndex = i;
        renderMobile();
      });
      tabs.appendChild(btn);
    }
    mContent.appendChild(tabs);

    const tierData = tiers[mobileTierIndex];

    const info = document.createElement("div");
    info.className = "m-tier-info";
    const infoLeft = document.createElement("span");
    infoLeft.textContent = tierData ? `Мобы · Тир ${tierData.tier}` : "Нет данных";
    info.appendChild(infoLeft);

    if (tierData && tierData.powerRequired) {
      const badge = document.createElement("span");
      badge.className = "m-tier-power" + (tierData.powerExact === false ? " warn" : "");
      badge.textContent = `Мощь: ${formatNumber(tierData.powerRequired)}` +
        (tierData.powerExact === false ? " (?)" : "");
      info.appendChild(badge);
    }
    mContent.appendChild(info);

    const list = document.createElement("div");
    list.className = "m-monster-list";

    if (!tierData) {
      const empty = document.createElement("div");
      empty.className = "m-monster-card empty";
      empty.textContent = "Данные по этому тиру пока не внесены.";
      list.appendChild(empty);
    } else {
      const sorted = sortMonstersAsc(tierData.monsters || []);
      sorted.forEach(m => list.appendChild(renderMobileMonster(m)));
    }

    mContent.appendChild(list);
  }

  /* ---------- Запуск ---------- */

  function renderAll() {
    renderDesktop();
    renderMobile();
  }

  renderAll();
})();