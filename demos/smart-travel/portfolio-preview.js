(() => {
  const prefix = "/demos/smart-travel/";
  const path = location.pathname;
  const requested = new URLSearchParams(location.search).get("portfolio-preview");
  const explicit = requested === "map" || requested === "home";
  let followed = false, dismissed = false;
  try {
    if (explicit) sessionStorage.setItem("juzi-travel-portfolio", "1");
    const ref = document.referrer ? new URL(document.referrer) : null;
    followed = !!ref && ref.origin === location.origin && ref.pathname.startsWith(prefix)
      && sessionStorage.getItem("juzi-travel-portfolio") === "1";
    dismissed = sessionStorage.getItem("juzi-travel-tip-dismissed") === "1";
  } catch {}
  if ((!explicit && !followed) || dismissed) return;
  const tip = document.createElement("aside");
  tip.className = "portfolio-demo-tip";
  tip.setAttribute("aria-label", "作品体验提示");
  const body = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = "作品体验提示";
  const message = document.createElement("span");
  message.textContent = path.endsWith("/planner.html")
    ? "地图为原型运行截图，试试切换右侧的日期卡片。"
    : path.endsWith("/province.html")
      ? "点景点卡片看详情，或点「开始规划」看行程。"
      : "往下滑到「探索下一站」，选一个省份看看。";
  body.append(title, message);
  const close = document.createElement("button");
  close.type = "button"; close.textContent = "关闭"; close.setAttribute("aria-label", "关闭作品体验提示");
  close.addEventListener("click", () => {
    try { sessionStorage.setItem("juzi-travel-tip-dismissed", "1"); } catch {}
    tip.remove();
  });
  tip.append(body, close);
  document.body.append(tip);
})();
