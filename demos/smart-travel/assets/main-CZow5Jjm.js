import{a as e,i as t,n,o as r,r as i,t as a}from"./fujian-KaxBM0pp.js";import{i as o}from"./api-BHVewmBJ.js";var s=`/demos/smart-travel/assets/bg-DpRngdH_.jpg`,c=[{name:`海南`,subtitle:`海岛 · 椰林 · 热带假期`,image:r,className:`explore-card--hero`},{name:`云南`,subtitle:`古城 · 雪山 · 多彩风光`,image:e,className:`explore-card--tall`},{name:`四川`,subtitle:`雪山 · 湖泊 · 巴蜀烟火`,image:t,className:`explore-card--tall`},{name:`湖南`,subtitle:`奇峰 · 云海 · 湘楚风情`,image:i,className:`explore-card--wide`},{name:`广西`,subtitle:`山水 · 江河 · 喀斯特秘境`,image:n,className:`explore-card--medium`},{name:`福建`,subtitle:`海岸 · 古厝 · 山海之间`,image:a,className:`explore-card--medium`}];function l(){let e=document.createElement(`section`);return e.className=`explore`,e.id=`explore`,e.innerHTML=`
    <div class="explore-inner">

      <!-- 标题 -->
      <div class="explore-heading reveal-item">

        <span class="explore-eyebrow">
          DISCOVER CHINA
        </span>

        <h2>
          探索下一站
        </h2>

        <p>
          从海岛到雪山，从山水到古城，
          发现属于你的下一段旅程。
        </p>

      </div>


      <!-- 省份卡片 -->
      <div class="explore-grid">

        ${c.map((e,t)=>`
          
          <article
            class="
              explore-card
              ${e.className}
              reveal-item
            "
            data-index="${t}"
            data-name="${e.name}"
          >

            <img
              src="${e.image}"
              alt="${e.name}"
            >

            <div class="explore-card-shade"></div>


            <div class="explore-card-info">

              <div>

                <h3>
                  ${e.name}
                </h3>

                <p>
                  ${e.subtitle}
                </p>

              </div>


              <button
                class="explore-more"
                type="button"
                aria-label="探索${e.name}"
              >

                探索更多

                <span>
                  →
                </span>

              </button>

            </div>

          </article>

        `).join(``)}

      </div>

    </div>
  `,u(e),e}function u(e){let t=e.querySelectorAll(`.reveal-item`),n=new IntersectionObserver(e=>{e.forEach(e=>{if(!e.isIntersecting)return;let t=e.target,r=Number(t.dataset.index||0);setTimeout(()=>{t.classList.add(`is-visible`)},r*90),n.unobserve(t)})},{threshold:.14});t.forEach(e=>{n.observe(e)}),e.querySelectorAll(`.explore-card`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.name;window.location.href=`/demos/smart-travel/province.html?name=${encodeURIComponent(t)}`})})}var d=document.querySelector(`#app`);d.innerHTML=`
  <main>

    <!-- =================================
         第一屏：极简 AI 旅行入口
    ================================== -->

    <section
      class="cover"
      id="cover"
      style="background-image: url('${s}')"
    >

      <!-- 背景柔化 -->
      <div class="cover-overlay"></div>


      <!-- 左上角品牌 -->
      <div class="brand">

        <div class="brand-icon">
          ✦
        </div>

        <span>
          智能旅游助手
        </span>

      </div>


      <!-- 右上角历史方案 -->

<button
  class="history-entry"
  id="openHomeHistory"
  type="button"
>

  <span class="history-entry-icon">
    ◷
  </span>

  <span>
    历史方案
  </span>

</button>


      <!-- 中央内容 -->
      <div class="hero">

        <!-- 大 Logo -->
        <div
          class="hero-logo"
          id="heroLogo"
        >

          <div class="hero-symbol">
            ✦
          </div>

          <h1>
            智能旅游助手
          </h1>

        </div>


        <!-- 大玻璃输入框 -->
        <div
          class="travel-input"
          id="travelInputBox"
        >

          <input
            type="text"
            id="travelInput"
            placeholder="输入目的地、天数、预算和旅行偏好..."
            autocomplete="off"
          >

          <button
            class="send-btn"
            id="startJourney"
            type="button"
            aria-label="开始规划"
          >
            →
          </button>

        </div>

        <!-- 辅助文字 -->
        <p class="hero-subtitle">
          AI 为您规划下一段旅程
        </p>

        <div
          class="ai-response"
          id="aiResponse"
          aria-live="polite"
          hidden
        ></div>

      </div>


      <!-- 下滑提示 -->
      <button
        class="scroll-tip"
        id="scrollExplore"
        aria-label="下滑进行探索"
      >

        <div class="mouse-icon">
          <span></span>
        </div>

        <span class="scroll-text">
          下滑进行探索
        </span>

        <span class="scroll-arrow">
          ↓
        </span>

      </button>

    </section>



  </main>
`,document.querySelector(`main`).appendChild(l());var f=document.querySelector(`#cover`),p=document.querySelector(`#travelInput`),m=document.querySelector(`#startJourney`),h=document.querySelector(`#aiResponse`);document.querySelector(`#scrollExplore`).addEventListener(`click`,()=>{document.querySelector(`#explore`).scrollIntoView({behavior:`smooth`})});function g(){if(f.classList.contains(`leaving`))return;let e=p.value.trim();e?sessionStorage.setItem(`travelRequest`,e):sessionStorage.removeItem(`travelRequest`),f.classList.add(`leaving`),setTimeout(()=>{f.classList.add(`page-fade-out`)},600),setTimeout(()=>{window.location.href=`/demos/smart-travel/planner.html`},1050)}var _={walk_preference:`步行意愿`,max_walk_minutes:`单段最长步行时间`,budget_level:`预算水平`,pace:`旅行节奏`,photo_preference:`拍照偏好`};function v(e){p.disabled=e,m.disabled=e,m.textContent=e?`…`:`→`}function y(){h.hidden=!0,h.replaceChildren(),h.classList.remove(`is-error`)}function b(e,t,n){let r=document.createElement(e);return r.className=t,r.textContent=n,h.appendChild(r),r}function x(e,t){return e===`max_walk_minutes`?`${t} 分钟`:`${t} / 100`}function S(e){let t=e?.data||{},n=t.patch&&typeof t.patch==`object`?t.patch:{},r=Array.isArray(t.reasons)?t.reasons:[];y(),h.hidden=!1,b(`strong`,`ai-response__title`,e?.message||`AI 已完成需求解析`);let i=Object.entries(n).filter(([e])=>_[e]);if(i.length){let e=document.createElement(`div`);e.className=`ai-response__parameters`,i.forEach(([t,n])=>{let r=document.createElement(`span`);r.textContent=`${_[t]}：${x(t,n)}`,e.appendChild(r)}),h.appendChild(e)}else b(`p`,`ai-response__empty`,`暂未识别到需要调整的偏好；原始需求会一并带入规划页。`);if(r.length){let e=document.createElement(`ul`);e.className=`ai-response__reasons`,r.forEach(t=>{let n=document.createElement(`li`);n.textContent=String(t),e.appendChild(n)}),h.appendChild(e)}let a=document.createElement(`button`);a.type=`button`,a.className=`ai-response__continue`,a.textContent=`确认并进入规划`,a.addEventListener(`click`,g),h.appendChild(a)}function C(e){y(),h.hidden=!1,h.classList.add(`is-error`),b(`strong`,`ai-response__title`,`需求暂时无法解析`),b(`p`,`ai-response__empty`,e?.message||`请确认后端服务已经启动后重试。`)}async function w(){let e=p.value.trim();if(!e){C(Error(`请先输入目的地、天数或旅行偏好。`)),p.focus();return}v(!0);try{let t=await o(e);sessionStorage.setItem(`travelRequest`,e),sessionStorage.setItem(`aiInterpretation`,JSON.stringify(t)),S(t)}catch(e){C(e)}finally{v(!1)}}m.addEventListener(`click`,w),p.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),w())}),p.addEventListener(`input`,()=>{sessionStorage.removeItem(`aiInterpretation`),y()});var T=[{route_id:101,province:`四川`,days:4,start_date:`2026-09-18`,end_date:`2026-09-21`,status:`规划中`,summary:`已安排 6 个地点`},{route_id:102,province:`海南`,days:3,start_date:`2026-09-12`,end_date:`2026-09-14`,status:`已确认`,summary:`6 景点 · 3 餐厅 · 2 住宿`},{route_id:103,province:`云南`,days:5,start_date:`2026-08-20`,end_date:`2026-08-24`,status:`已确认`,summary:`8 景点 · 4 餐厅 · 3 住宿`}];document.querySelector(`#openHomeHistory`)?.addEventListener(`click`,E);function E(){if(document.querySelector(`#homeHistoryOverlay`))return;let e=document.createElement(`div`);e.id=`homeHistoryOverlay`,e.className=`home-history-overlay`,e.innerHTML=`

    <div
      class="home-history-backdrop"
      data-close-home-history
    ></div>


    <aside class="home-history-drawer">


      <!-- 顶部 -->

      <div class="home-history-header">

        <div>

          <span class="home-history-eyebrow">
            YOUR JOURNEYS
          </span>

          <h2>
            我的行程
          </h2>

        </div>


        <button
          class="home-history-close"
          type="button"
          data-close-home-history
          aria-label="关闭历史方案"
        >
          ×
        </button>

      </div>



      <!-- 正在规划 -->

      <div class="home-history-group">

        <div class="home-history-group-title">

          <div>

            <span
              class="
                home-history-dot
                is-draft
              "
            ></span>

            <strong>
              进行中
            </strong>

          </div>

          <span>
            草稿
          </span>

        </div>


        <div class="home-history-list">

          ${T.filter(e=>e.status===`规划中`).map(D).join(``)}

        </div>

      </div>



      <!-- 已完成 -->

      <div class="home-history-group">

        <div class="home-history-group-title">

          <div>

            <span
              class="
                home-history-dot
                is-confirmed
              "
            ></span>

            <strong>
              已完成
            </strong>

          </div>

          <span>
            ${T.filter(e=>e.status===`已确认`).length}
            个方案
          </span>

        </div>


        <div class="home-history-list">

          ${T.filter(e=>e.status===`已确认`).map(D).join(``)}

        </div>

      </div>


    </aside>

  `,document.body.appendChild(e),requestAnimationFrame(()=>{e.classList.add(`is-open`)}),document.body.classList.add(`home-history-open`),k(e)}function D(e){let t=e.status===`规划中`;return`

    <article
      class="
        home-history-card
        ${t?`is-draft`:`is-confirmed`}
      "
    >

      <div class="home-history-card-top">

        <div>

          <h3>
            ${e.province}
          </h3>

          <span>
            ${e.days}
            天
          </span>

        </div>


        <span class="home-history-status">
          ${t?`规划中`:`已确认`}
        </span>

      </div>


      <div class="home-history-date">

        <span>
          ${O(e.start_date)}
        </span>

        <i>
          →
        </i>

        <span>
          ${O(e.end_date)}
        </span>

      </div>


      <p class="home-history-summary">
        ${e.summary}
      </p>


      <button
        class="home-history-action"
        type="button"
        data-history-route="${e.route_id}"
        data-history-status="${e.status}"
      >

        ${t?`继续规划`:`查看行程`}

        <span>
          →
        </span>

      </button>

    </article>

  `}function O(e){if(!e)return``;let[t,n,r]=e.split(`-`);return`
    ${n}.${r}
  `}function k(e){e.querySelectorAll(`[data-close-home-history]`).forEach(e=>{e.addEventListener(`click`,A)}),e.querySelectorAll(`[data-history-route]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.historyRoute,n=e.dataset.historyStatus;sessionStorage.setItem(`selectedRouteId`,t),sessionStorage.setItem(`selectedRouteStatus`,n),window.location.href=`/demos/smart-travel/planner.html`})})}function A(){let e=document.querySelector(`#homeHistoryOverlay`);e&&(e.classList.remove(`is-open`),document.body.classList.remove(`home-history-open`),setTimeout(()=>{e.remove()},360))}window.addEventListener(`keydown`,e=>{e.key===`Escape`&&A()});