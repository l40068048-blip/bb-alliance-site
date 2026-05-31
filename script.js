(function (root) {
  "use strict";

  const ORGANIZATION_NAME = "BB张浩梁联盟";
  const STORAGE_KEY = "bbAllianceProfiles";
  const DEPARTMENT_ORDER = ["上方来源关系", "核心人物", "特工部", "作曲部", "谣言部", "后勤部"];
  const ALLIANCE_EVENTS = [
    {
      id: "haoliang-xunqi",
      number: "事件 01",
      title: "浩梁寻妻",
      status: "未完待续",
      summary: "浩梁因班级群情头受到刺激，进入网上视频聊天，随后遭遇骗局与勒索，最终成为联盟建立以来的重要事件记录。",
      tags: ["网聊事件", "视频骗局", "十七万", "未完待续"],
      scenes: [
        {
          title: "起因",
          caption: "看到同学们换上情头后，浩梁开始寻找自己的“女朋友”。",
          image: "assets/events/haoliang-event-01.png",
        },
        {
          title: "入局",
          caption: "他整理造型、接通视频，准备进入一场看似普通的网上聊天。",
          image: "assets/events/haoliang-event-02.png",
        },
        {
          title: "转折",
          caption: "视频对面突然变成骗局，对方以照片为由索要十七万。",
          image: "assets/events/haoliang-event-03.png",
        },
        {
          title: "曝光",
          caption: "第二天，他在其他软件上看见了自己的照片，事件仍未结束。",
          image: "assets/events/haoliang-event-04.png",
        },
      ],
    },
  ];
  const DEPARTMENT_BLUEPRINTS = [
    {
      name: "上方来源关系",
      brief: "会长与副会长构成上方命令来源。",
      subteams: [
        { title: "会长", people: ["dong-shuai"] },
        { title: "副会长", people: ["wu-qiwei"] },
      ],
    },
    {
      name: "核心人物",
      brief: "邓米作为总监承接上方来源并向各分支扩散。",
      subteams: [{ title: "总监", people: ["deng-mi"] }],
    },
    {
      name: "特工部",
      brief: "和密探部共同组成右侧侦察关系。",
      subteams: [{ title: "密探 / 特工", people: ["min-agent", "bo-agent", "wu-agent", "sheng-agent", "jie-agent"] }],
    },
    {
      name: "作曲部",
      brief: "下方左侧分支，拆分原创与改编。",
      subteams: [
        { title: "原创部", people: ["ji-composer"] },
        { title: "改编部", people: ["yuan-adapter"] },
      ],
    },
    {
      name: "谣言部",
      brief: "下方中间分支，包含造谣、传谣、反谣三组。",
      subteams: [
        { title: "造谣部", people: ["sheng-rumor", "jie-rumor"] },
        { title: "传谣部", people: ["liang-rumor", "qian-rumor"] },
        { title: "反谣部", people: ["yi-rumor", "fei-rumor"] },
      ],
    },
    {
      name: "后勤部",
      brief: "下方右侧分支，负责财务与配音。",
      subteams: [
        { title: "财务部", people: ["yuan-finance", "rao-finance", "min-finance"] },
        { title: "配音部", people: ["da-voice", "wei-voice", "deng-voice"] },
      ],
    },
  ];

  const DEFAULT_PEOPLE = [
    person("dong-shuai", "董帅", "会长", "上方来源关系"),
    person("wu-qiwei", "吴启威", "副会长", "上方来源关系"),
    person("deng-mi", "邓米", "总监", "核心人物"),
    person("min-agent", "民", "特工部成员", "特工部"),
    person("bo-agent", "博", "特工部成员", "特工部"),
    person("wu-agent", "武", "特工部成员", "特工部"),
    person("sheng-agent", "升", "特工部成员", "特工部"),
    person("jie-agent", "洁", "特工部成员", "特工部"),
    person("ji-composer", "继", "原创部成员", "作曲部"),
    person("yuan-adapter", "源", "改编部成员", "作曲部"),
    person("sheng-rumor", "升", "造谣部成员", "谣言部"),
    person("jie-rumor", "洁", "造谣部成员", "谣言部"),
    person("liang-rumor", "亮", "传谣部成员", "谣言部"),
    person("qian-rumor", "钱", "传谣部成员", "谣言部"),
    person("yi-rumor", "易", "反谣部成员", "谣言部"),
    person("fei-rumor", "飞", "反谣部成员", "谣言部"),
    person("yuan-finance", "源", "财务部成员", "后勤部"),
    person("rao-finance", "饶", "财务部成员", "后勤部"),
    person("min-finance", "敏", "财务部成员", "后勤部"),
    person("da-voice", "达", "配音部成员", "后勤部"),
    person("wei-voice", "薇", "配音部成员", "后勤部"),
    person("deng-voice", "灯", "配音部成员", "后勤部"),
  ];

  let selectedPersonId = "deng-mi";
  const workbenchState = {
    query: "",
    department: "all",
  };

  function person(id, name, role, department) {
    return { id, name, role, department, info: "", type: "person" };
  }

  function getSavedProfiles(storage) {
    if (!storage) {
      return {};
    }

    try {
      const raw = storage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_error) {
      return {};
    }
  }

  function getPeople(storage) {
    const saved = getSavedProfiles(storage);
    return DEFAULT_PEOPLE.map((member) => ({
      ...member,
      role: saved[member.id]?.role ?? member.role,
      info: saved[member.id]?.info ?? member.info,
    }));
  }

  function saveProfile(storage, id, profile) {
    if (!storage) {
      return;
    }

    const saved = getSavedProfiles(storage);
    saved[id] = {
      role: String(profile.role ?? "").trim(),
      info: String(profile.info ?? ""),
    };
    storage.setItem(STORAGE_KEY, JSON.stringify(saved));
  }

  function resetProfiles(storage) {
    if (storage) {
      storage.removeItem(STORAGE_KEY);
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function createLookup(people) {
    return new Map(people.map((member) => [member.id, member]));
  }

  function normalize(value) {
    return String(value ?? "").trim().toLowerCase();
  }

  function getWorkbenchSummary(people) {
    const departments = DEPARTMENT_ORDER.map((name) => ({
      name,
      count: people.filter((member) => member.department === name).length,
    })).filter((item) => item.count > 0);

    return {
      totalPeople: people.length,
      departments,
      totalDepartments: departments.length,
    };
  }

  function getFilteredPeople(people, criteria = {}) {
    const query = normalize(criteria.query);
    const department = criteria.department ?? "all";

    return people.filter((member) => {
      const matchesDepartment = department === "all" || member.department === department;
      const haystack = normalize([member.name, member.role, member.department, member.info].join(" "));
      const matchesQuery = !query || haystack.includes(query);

      return matchesDepartment && matchesQuery;
    });
  }

  function getPeopleInitials(name) {
    return String(name || "").slice(0, 1);
  }

  function renderStatsMarkup(storage) {
    const summary = getWorkbenchSummary(getPeople(storage));
    return [
      `<div class="stat-card"><strong>${summary.totalPeople}</strong><span>人物</span></div>`,
      `<div class="stat-card"><strong>${summary.totalDepartments}</strong><span>部门</span></div>`,
      `<div class="stat-card"><strong>${summary.departments.find((item) => item.name === "谣言部")?.count ?? 0}</strong><span>谣言线</span></div>`,
    ].join("");
  }

  function hasActiveFilter(criteria = workbenchState) {
    return normalize(criteria.query) !== "" || (criteria.department ?? "all") !== "all";
  }

  function getNodeStateClass(id, visibleIds, filterActive) {
    const selectedClass = id === selectedPersonId ? " is-selected" : "";
    const filteredClass = filterActive && !visibleIds.has(id) ? " is-filtered-out" : "";
    return `${selectedClass}${filteredClass}`;
  }

  function personNode(lookup, id, visibleIds, filterActive) {
    const member = lookup.get(id);
    if (!member) {
      return "";
    }

    const stateClass = getNodeStateClass(id, visibleIds, filterActive);
    const groupClass = ` person-${member.department
      .replaceAll(" ", "-")
      .replaceAll("上方来源关系", "leadership")
      .replaceAll("核心人物", "core")
      .replaceAll("特工部", "agent")
      .replaceAll("作曲部", "music")
      .replaceAll("谣言部", "rumor")
      .replaceAll("后勤部", "support")}`;
    return [
      `<button class="person-node${groupClass}${stateClass}" type="button" data-person-id="${escapeHtml(id)}">`,
      `<span class="person-name">${escapeHtml(member.name)}</span>`,
      `<span class="person-role">${escapeHtml(member.role)}</span>`,
      "</button>",
    ].join("");
  }

  function mapPersonNode(lookup, id, left, top, extraClass = "", visibleIds, filterActive) {
    const member = lookup.get(id);
    if (!member) {
      return "";
    }

    const stateClass = getNodeStateClass(id, visibleIds, filterActive);
    const className = `person-node map-person ${extraClass}${stateClass}`.trim();
    return [
      `<button class="${className}" style="left:${left}px;top:${top}px" type="button" data-person-id="${escapeHtml(id)}">`,
      `<span class="person-name">${escapeHtml(member.name)}</span>`,
      `<span class="person-role">${escapeHtml(member.role)}</span>`,
      "</button>",
    ].join("");
  }

  function memberChips(lookup, ids, visibleIds, filterActive) {
    return ids
      .map((id) => {
        const member = lookup.get(id);
        if (!member) {
          return "";
        }

        const stateClass = getNodeStateClass(id, visibleIds, filterActive);
        return `<button class="member-chip${stateClass}" type="button" data-person-id="${escapeHtml(id)}">${escapeHtml(member.name)}</button>`;
      })
      .join("");
  }

  function mapDepartment(left, top, title, className = "map-department", filterActive = false, criteria = workbenchState) {
    const filteredClass = filterActive && criteria.department !== "all" && criteria.department !== title ? " is-filtered-out" : "";
    return `<div class="${className}${filteredClass}" style="left:${left}px;top:${top}px"><strong>${escapeHtml(title)}</strong></div>`;
  }

  function mapSubdepartment(lookup, left, top, title, ids, visibleIds, filterActive) {
    return [
      `<div class="map-subdepartment" style="left:${left}px;top:${top}px">`,
      `<strong>${escapeHtml(title)}</strong>`,
      `<div class="member-chip-row">${memberChips(lookup, ids, visibleIds, filterActive)}</div>`,
      "</div>",
    ].join("");
  }

  function mapLabel(left, top, text, className = "map-label") {
    return `<div class="${className}" style="left:${left}px;top:${top}px">${escapeHtml(text)}</div>`;
  }

  function relationLabel(text) {
    return `<span class="relation-label">${escapeHtml(text)}</span>`;
  }

  function deptNode(text) {
    return `<span class="dept-node">${escapeHtml(text)}</span>`;
  }

  function line() {
    return '<span class="horizontal-line" aria-hidden="true"></span>';
  }

  function connector() {
    return '<span class="connector" aria-hidden="true"></span>';
  }

  function personList(lookup, ids, visibleIds, filterActive) {
    return `<div class="person-list">${ids.map((id) => personNode(lookup, id, visibleIds, filterActive)).join("")}</div>`;
  }

  function subdept(lookup, title, ids, visibleIds, filterActive) {
    return [
      '<div class="subdept">',
      '<span class="subdept-connector" aria-hidden="true"></span>',
      `<span class="subdept-title">${escapeHtml(title)}</span>`,
      '<span class="member-connector" aria-hidden="true"></span>',
      personList(lookup, ids, visibleIds, filterActive),
      "</div>",
    ].join("");
  }

  function branch(lookup, title, subdepartments, visibleIds, filterActive) {
    return [
      '<section class="branch department-branch">',
      `<h3 class="branch-title">${escapeHtml(title)}</h3>`,
      '<div class="subdept-row">',
      subdepartments.map((item) => subdept(lookup, item.title, item.people, visibleIds, filterActive)).join(""),
      "</div>",
      "</section>",
    ].join("");
  }

  function renderChart(documentRef, storage) {
    const chart = documentRef.getElementById("relationChart");
    if (!chart) {
      return;
    }

    const people = getPeople(storage);
    const lookup = createLookup(people);
    const filteredPeople = getFilteredPeople(people, workbenchState);
    const visibleIds = new Set(filteredPeople.map((member) => member.id));
    const filterActive = hasActiveFilter(workbenchState);

    chart.innerHTML = [
      `<div class="source-map${filterActive ? " has-active-filter" : ""}" aria-label="按整理结构展开的人物关系图">`,
      '<svg viewBox="0 0 1420 770" aria-hidden="true">',
      '<line class="map-wire" x1="710" y1="116" x2="710" y2="156" />',
      '<line class="map-wire" x1="710" y1="224" x2="710" y2="286" />',
      '<line class="map-wire" x1="130" y1="326" x2="646" y2="326" />',
      '<line class="map-wire" x1="774" y1="326" x2="970" y2="326" />',
      '<line class="map-wire" x1="1090" y1="326" x2="1130" y2="326" />',
      '<line class="map-wire" x1="710" y1="366" x2="300" y2="490" />',
      '<line class="map-wire" x1="710" y1="366" x2="710" y2="490" />',
      '<line class="map-wire" x1="710" y1="366" x2="1120" y2="490" />',
      '<path class="map-soft-wire" d="M300 552 L300 606 M180 606 L420 606 M180 606 L180 640 M420 606 L420 640" />',
      '<path class="map-soft-wire" d="M710 552 L710 606 M560 606 L860 606 M560 606 L560 640 M710 606 L710 640 M860 606 L860 640" />',
      '<path class="map-soft-wire" d="M1120 552 L1120 606 M1040 606 L1240 606 M1040 606 L1040 640 M1240 606 L1240 640" />',
      "</svg>",
      mapLabel(710, 30, ORGANIZATION_NAME, "map-title"),
      mapPersonNode(lookup, "dong-shuai", 710, 90, "", visibleIds, filterActive),
      mapLabel(710, 139, "下达命令", "map-relation"),
      mapPersonNode(lookup, "wu-qiwei", 710, 198, "", visibleIds, filterActive),
      mapLabel(710, 256, "BB 张浩梁", "map-relation"),
      mapPersonNode(lookup, "deng-mi", 710, 326, "center-person", visibleIds, filterActive),
      mapLabel(84, 326, "普通成员", "map-label"),
      mapLabel(275, 304, "随便", "map-relation"),
      mapLabel(865, 292, "侦察张浩梁一举一动", "map-relation relation-badge"),
      '<div class="right-department" style="left:1090px;top:326px">',
      "<strong>密探部 / 特工部</strong>",
      `<div class="member-chip-row">${memberChips(lookup, ["min-agent", "bo-agent", "wu-agent", "sheng-agent", "jie-agent"], visibleIds, filterActive)}</div>`,
      "</div>",
      mapDepartment(300, 522, "作曲部", "map-department", filterActive, workbenchState),
      mapLabel(240, 600, "创作歌曲", "vertical-note"),
      mapLabel(360, 600, "改编歌曲", "vertical-note"),
      mapDepartment(710, 522, "谣言部", "map-department", filterActive, workbenchState),
      mapLabel(610, 600, "造谣给别人看", "vertical-note"),
      mapLabel(735, 600, "传播谣言", "vertical-note"),
      mapLabel(810, 600, "反驳谣言", "vertical-note"),
      mapDepartment(1120, 522, "后勤部", "map-department", filterActive, workbenchState),
      mapLabel(1080, 600, "财务管理", "vertical-note"),
      mapLabel(1188, 600, "配音入口", "vertical-note"),
      mapSubdepartment(lookup, 180, 682, "原创部", ["ji-composer"], visibleIds, filterActive),
      mapSubdepartment(lookup, 420, 682, "改编部", ["yuan-adapter"], visibleIds, filterActive),
      mapSubdepartment(lookup, 560, 682, "造谣部", ["sheng-rumor", "jie-rumor"], visibleIds, filterActive),
      mapSubdepartment(lookup, 710, 682, "传谣部", ["liang-rumor", "qian-rumor"], visibleIds, filterActive),
      mapSubdepartment(lookup, 860, 682, "反谣部", ["yi-rumor", "fei-rumor"], visibleIds, filterActive),
      mapSubdepartment(lookup, 1040, 682, "财务部", ["yuan-finance", "rao-finance", "min-finance"], visibleIds, filterActive),
      mapSubdepartment(lookup, 1240, 682, "配音部", ["da-voice", "wei-voice", "deng-voice"], visibleIds, filterActive),
      "</div>",
    ].join("");
  }

  function renderWorkbenchStats(documentRef, storage) {
    const stats = documentRef.getElementById("workbenchStats");
    const heroStats = documentRef.getElementById("heroStats");
    const markup = renderStatsMarkup(storage);

    if (stats) {
      stats.innerHTML = markup;
    }

    if (heroStats) {
      heroStats.innerHTML = markup;
    }
  }

  function renderPeopleDirectory(documentRef, storage, criteria = workbenchState) {
    const directory = documentRef.getElementById("peopleDirectory");
    if (!directory) {
      return;
    }

    const people = getFilteredPeople(getPeople(storage), criteria);
    directory.innerHTML = people
      .map(
        (member, index) => [
          `<article class="directory-card" data-department="${escapeHtml(member.department)}" style="--card-index:${index}">`,
          `<button class="directory-person" type="button" data-person-id="${escapeHtml(member.id)}">`,
          `<span class="avatar-mark">${escapeHtml(getPeopleInitials(member.name))}</span>`,
          "<span>",
          `<strong>${escapeHtml(member.name)}</strong>`,
          `<em>${escapeHtml(member.role)}</em>`,
          "</span>",
          "</button>",
          `<p>${escapeHtml(member.department)}</p>`,
          `<small>${escapeHtml(member.info || "资料待补充")}</small>`,
          "</article>",
        ].join("")
      )
      .join("");
  }

  function renderDepartmentBoard(documentRef, storage) {
    const board = documentRef.getElementById("departmentBoard");
    if (!board) {
      return;
    }

    const lookup = createLookup(getPeople(storage));
    board.innerHTML = DEPARTMENT_BLUEPRINTS.map((department, index) => {
      const subteamMarkup = department.subteams
        .map((subteam) => {
          const members = subteam.people
            .map((id) => {
              const member = lookup.get(id);
              return member ? `<button type="button" data-person-id="${escapeHtml(id)}">${escapeHtml(member.name)}</button>` : "";
            })
            .join("");
          return `<div class="subteam-card"><span>${escapeHtml(subteam.title)}</span><div>${members}</div></div>`;
        })
        .join("");

      return [
        `<article class="department-exhibit" style="--dept-index:${index}">`,
        `<div class="department-number">${String(index + 1).padStart(2, "0")}</div>`,
        `<h3>${escapeHtml(department.name)}</h3>`,
        `<p>${escapeHtml(department.brief)}</p>`,
        `<div class="subteam-grid">${subteamMarkup}</div>`,
        "</article>",
      ].join("");
    }).join("");
  }

  function renderAllianceEvents(documentRef) {
    const container = documentRef.getElementById("allianceEvents");
    if (!container) {
      return;
    }

    container.innerHTML = ALLIANCE_EVENTS.map((event) => {
      const tags = event.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");
      const scenes = event.scenes
        .map(
          (scene, index) => [
            '<article class="event-scene">',
            `<figure><img src="${escapeHtml(scene.image)}" alt="${escapeHtml(event.title + scene.title)}"></figure>`,
            '<div class="event-scene-copy">',
            `<span>${String(index + 1).padStart(2, "0")}</span>`,
            `<h4>${escapeHtml(scene.title)}</h4>`,
            `<p>${escapeHtml(scene.caption)}</p>`,
            "</div>",
            "</article>",
          ].join("")
        )
        .join("");

      return [
        '<article class="event-case">',
        '<div class="event-case-head">',
        "<div>",
        `<p>${escapeHtml(event.number)}</p>`,
        `<h3>${escapeHtml(event.title)}</h3>`,
        "</div>",
        `<strong>${escapeHtml(event.status)}</strong>`,
        "</div>",
        `<p class="event-summary">${escapeHtml(event.summary)}</p>`,
        `<div class="event-tags">${tags}</div>`,
        `<div class="event-storyboard">${scenes}</div>`,
        "</article>",
      ].join("");
    }).join("");
  }

  function renderSourceComparison(documentRef) {
    const comparison = documentRef.getElementById("sourceComparison");
    if (!comparison) {
      return;
    }

    const route = ["董帅", "吴启威", "BB 张浩梁", "邓米", "作曲部 / 谣言部 / 后勤部"];
    comparison.innerHTML = [
      '<div class="route-timeline">',
      route.map((item, index) => `<div class="route-step"><span>${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(item)}</strong></div>`).join(""),
      "</div>",
    ].join("");
  }

  function renderInsightPanel(documentRef, storage, options = {}) {
    const panel = documentRef.getElementById("insightPanel");
    if (!panel) {
      return;
    }

    const people = getPeople(storage);
    const criteria = {
      query: options.query ?? workbenchState.query,
      department: options.department ?? workbenchState.department,
    };
    const selectedId = options.selectedPersonId ?? selectedPersonId;
    const selected = people.find((member) => member.id === selectedId) ?? people[0];
    const matches = getFilteredPeople(people, criteria);
    const summary = getWorkbenchSummary(people);
    const departmentStats = summary.departments
      .map((item) => `<span>${escapeHtml(item.name)} ${item.count}</span>`)
      .join("");
    const matchItems = matches
      .slice(0, 7)
      .map(
        (member) =>
          `<button class="match-row${member.id === selected.id ? " is-selected" : ""}" type="button" data-person-id="${escapeHtml(member.id)}"><strong>${escapeHtml(member.name)}</strong><span>${escapeHtml(member.department)}</span></button>`
      )
      .join("");

    panel.innerHTML = [
      '<section class="insight-section selected-card">',
      '<div class="section-label">当前人物</div>',
      `<h2>${escapeHtml(selected.name)}</h2>`,
      `<p class="selected-role">${escapeHtml(selected.role)}</p>`,
      `<p class="path-line">${escapeHtml(`${ORGANIZATION_NAME} / ${selected.department} / ${selected.name}`)}</p>`,
      `<button class="edit-profile-button" type="button" data-edit-selected="${escapeHtml(selected.id)}">编辑资料</button>`,
      "</section>",
      '<section class="insight-section">',
      '<div class="section-label">部门概览</div>',
      `<div class="department-pills">${departmentStats}</div>`,
      "</section>",
      '<section class="insight-section">',
      '<div class="section-label">筛选结果</div>',
      `<p class="match-count">${matches.length} 人匹配</p>`,
      `<div class="match-list">${matchItems || '<p class="empty-panel">没有匹配的人物</p>'}</div>`,
      "</section>",
    ].join("");
  }

  function renderProfile(documentRef, storage, id) {
    const panel = documentRef.getElementById("profilePanel");
    if (!panel) {
      return;
    }

    const member = getPeople(storage).find((item) => item.id === id);
    if (!member) {
      panel.innerHTML = '<p class="empty-panel">请选择人物</p>';
      return;
    }

    panel.innerHTML = [
      '<div class="profile-heading">',
      "<div>",
      `<h2 id="profileTitle">${escapeHtml(member.name)}</h2>`,
      `<p class="profile-meta">${escapeHtml(member.department)}</p>`,
      "</div>",
      `<span class="profile-badge">${escapeHtml(member.role)}</span>`,
      "</div>",
      '<form id="profileForm" class="profile-form">',
      '<div class="field">',
      '<label for="roleInput">职务</label>',
      `<input id="roleInput" name="role" value="${escapeHtml(member.role)}" autocomplete="off">`,
      "</div>",
      '<div class="field">',
      '<label for="infoInput">信息</label>',
      `<textarea id="infoInput" name="info">${escapeHtml(member.info)}</textarea>`,
      "</div>",
      '<div class="actions">',
      '<button class="action-button primary" type="submit">保存</button>',
      '<button class="action-button secondary" type="button" id="resetButton">重置资料</button>',
      "</div>",
      "</form>",
    ].join("");
  }

  function openProfileDialog(documentRef) {
    const dialog = documentRef.getElementById("profileDialog");
    if (dialog) {
      dialog.hidden = false;
    }
  }

  function closeProfileDialog(documentRef) {
    const dialog = documentRef.getElementById("profileDialog");
    if (dialog) {
      dialog.hidden = true;
    }
  }

  function centerCanvas(documentRef) {
    const chartArea = documentRef.querySelector?.("[data-pan-canvas]");
    if (!chartArea) {
      return;
    }

    const schedule = root?.requestAnimationFrame ?? ((callback) => callback());
    schedule(() => {
      const maxScrollLeft = Math.max(0, chartArea.scrollWidth - chartArea.clientWidth);
      chartArea.scrollLeft = maxScrollLeft / 2;
    });
  }

  function enableCanvasPan(documentRef) {
    const chartArea = documentRef.querySelector?.("[data-pan-canvas]");
    if (!chartArea) {
      return;
    }

    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let startScrollLeft = 0;
    let startScrollTop = 0;

    chartArea.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || event.target.closest?.("button, input, textarea, a")) {
        return;
      }

      isDragging = true;
      startX = event.clientX;
      startY = event.clientY;
      startScrollLeft = chartArea.scrollLeft;
      startScrollTop = chartArea.scrollTop;
      chartArea.classList.add("is-dragging");
      chartArea.setPointerCapture?.(event.pointerId);
    });

    chartArea.addEventListener("pointermove", (event) => {
      if (!isDragging) {
        return;
      }

      chartArea.scrollLeft = startScrollLeft - (event.clientX - startX);
      chartArea.scrollTop = startScrollTop - (event.clientY - startY);
    });

    function stopDragging(event) {
      if (!isDragging) {
        return;
      }

      isDragging = false;
      chartArea.classList.remove("is-dragging");
      if (event?.pointerId !== undefined) {
        chartArea.releasePointerCapture?.(event.pointerId);
      }
    }

    chartArea.addEventListener("pointerup", stopDragging);
    chartArea.addEventListener("pointercancel", stopDragging);

    chartArea.addEventListener(
      "wheel",
      (event) => {
        if (event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
          chartArea.scrollLeft += event.deltaX || event.deltaY;
          event.preventDefault();
        }
      },
      { passive: false }
    );
  }

  function init(documentRef, storage) {
    renderWorkbenchStats(documentRef, storage);
    renderChart(documentRef, storage);
    renderInsightPanel(documentRef, storage);
    renderAllianceEvents(documentRef);
    renderDepartmentBoard(documentRef, storage);
    renderSourceComparison(documentRef);
    enableCanvasPan(documentRef);
    centerCanvas(documentRef);

    documentRef.addEventListener("click", (event) => {
      const target = event.target.closest("[data-person-id]");
      if (!target) {
        return;
      }

      selectedPersonId = target.dataset.personId;
      renderChart(documentRef, storage);
      renderProfile(documentRef, storage, selectedPersonId);
      renderInsightPanel(documentRef, storage);
    });

    documentRef.addEventListener("input", (event) => {
      if (event.target.id !== "peopleSearch") {
        return;
      }

      workbenchState.query = event.target.value;
      renderChart(documentRef, storage);
      renderInsightPanel(documentRef, storage);
    });

    documentRef.addEventListener("change", (event) => {
      if (event.target.id !== "departmentFilter") {
        return;
      }

      workbenchState.department = event.target.value;
      renderChart(documentRef, storage);
      renderInsightPanel(documentRef, storage);
    });

    documentRef.addEventListener("click", (event) => {
      const target = event.target.closest("[data-edit-selected]");
      if (!target) {
        return;
      }

      selectedPersonId = target.dataset.editSelected;
      renderProfile(documentRef, storage, selectedPersonId);
      openProfileDialog(documentRef);
    });

    documentRef.addEventListener("click", (event) => {
      if (!event.target.closest("[data-close-profile]")) {
        return;
      }

      closeProfileDialog(documentRef);
    });

    documentRef.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeProfileDialog(documentRef);
      }
    });

    documentRef.addEventListener("submit", (event) => {
      if (event.target.id !== "profileForm") {
        return;
      }

      event.preventDefault();
      const form = event.target;
      saveProfile(storage, selectedPersonId, {
        role: form.elements.role.value,
        info: form.elements.info.value,
      });
      renderWorkbenchStats(documentRef, storage);
      renderChart(documentRef, storage);
      renderProfile(documentRef, storage, selectedPersonId);
      renderInsightPanel(documentRef, storage);
      renderDepartmentBoard(documentRef, storage);
    });

    documentRef.addEventListener("click", (event) => {
      if (event.target.id !== "resetButton") {
        return;
      }

      resetProfiles(storage);
      renderWorkbenchStats(documentRef, storage);
      renderChart(documentRef, storage);
      renderProfile(documentRef, storage, selectedPersonId);
      renderInsightPanel(documentRef, storage);
      renderDepartmentBoard(documentRef, storage);
    });
  }

  const api = {
    ORGANIZATION_NAME,
    STORAGE_KEY,
    DEFAULT_PEOPLE,
    DEPARTMENT_ORDER,
    ALLIANCE_EVENTS,
    getPeople,
    saveProfile,
    resetProfiles,
    getWorkbenchSummary,
    getFilteredPeople,
    renderChart,
    renderWorkbenchStats,
    renderInsightPanel,
    renderAllianceEvents,
    renderPeopleDirectory,
    renderDepartmentBoard,
    renderSourceComparison,
    renderProfile,
    openProfileDialog,
    closeProfileDialog,
    enableCanvasPan,
    centerCanvas,
    init,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }

  if (root && root.document) {
    root.BBAllianceApp = api;
    root.document.addEventListener("DOMContentLoaded", () => {
      init(root.document, root.localStorage);
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
