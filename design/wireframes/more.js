// "更多" dropdown shared by every wireframe page.
(() => {
  const trigger = [...document.querySelectorAll(".btn")].find(b => b.textContent.trim().startsWith("更多"));
  if (!trigger) return;
  const css = document.createElement("style");
  css.textContent = `
  .more-wrap{position:relative;display:inline-block}
  .more-wrap > .btn{cursor:pointer}
  .more-menu{position:absolute;right:0;top:calc(100% + 6px);width:260px;background:#fff;border:1.5px solid #000;box-shadow:4px 4px 0 #0001;z-index:50;font-size:13px;display:none}
  .more-wrap.open .more-menu{display:block}
  .more-menu .grp{padding:6px 0;border-top:1px solid #000}.more-menu .grp:first-child{border-top:0}
  .more-menu .lbl{font-size:11px;color:#777;padding:4px 14px}
  .more-menu .row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:7px 14px;cursor:pointer}
  .more-menu .row:hover{background:#f2f2f2}
  .more-menu .row .sub{font-size:11px;color:#777}
  .more-menu .tg{width:30px;height:16px;border:1.5px solid #000;border-radius:8px;position:relative;flex:none}
  .more-menu .tg::after{content:"";position:absolute;left:2px;top:2px;width:9px;height:9px;border-radius:50%;background:#000;transition:left .15s}
  .more-menu .tg.on{background:#000}.more-menu .tg.on::after{left:15px;background:#fff}
  .more-menu .seg2{display:inline-flex;border:1.5px solid #000}.more-menu .seg2 span{padding:1px 8px;font-size:12px}.more-menu .seg2 span.on{background:#000;color:#fff}
  .more-menu .danger{color:#d23b2e}
  .more-menu .ok{color:#1f9d55;font-size:12px}
  body.blur-names .nm, body.blur-names td:first-child, body.blur-names .seat b, body.blur-names .wholine{filter:blur(5px)}
  body.dark-preview{filter:invert(1) hue-rotate(180deg)}`;
  document.head.appendChild(css);
  const wrap = document.createElement("span");
  wrap.className = "more-wrap";
  trigger.replaceWith(wrap);
  wrap.appendChild(trigger);
  const menu = document.createElement("div");
  menu.className = "more-menu";
  menu.innerHTML = `
    <div class="grp"><div class="lbl">外观</div>
      <div class="row" data-act="theme"><span>主题</span><span class="seg2"><span class="on">浅色</span><span>深色</span></span></div></div>
    <div class="grp"><div class="lbl">隐私</div>
      <div class="row" data-act="blur"><span>防窥模糊<div class="sub">遮住名字，方便截图或投屏</div></span><span class="tg"></span></div>
      <div class="row" data-act="anon"><span>匿名占比视图<div class="sub">名字换成「成员 1、2、3」</div></span><span class="tg"></span></div></div>
    <div class="grp"><div class="lbl">分享</div>
      <div class="row" data-act="copy"><span>复制状态卡<div class="sub">脱敏配额摘要，可直接发到群里</div></span><span></span></div></div>
    <div class="grp"><div class="lbl">密钥箱</div>
      <div class="row"><span>状态</span><span class="ok">● 已解锁</span></div>
      <div class="row"><span>锁定并清除内存</span><span class="sub">15 分钟后自动锁</span></div></div>
    <div class="grp"><div class="row danger"><span>退出登录</span><span></span></div></div>`;
  wrap.appendChild(menu);
  trigger.addEventListener("click", e => { e.stopPropagation(); wrap.classList.toggle("open"); });
  document.addEventListener("click", e => { if (!wrap.contains(e.target)) wrap.classList.remove("open"); });
  menu.addEventListener("click", e => {
    const row = e.target.closest(".row"); if (!row) return;
    const act = row.dataset.act, tg = row.querySelector(".tg");
    if (act === "blur") { tg.classList.toggle("on"); document.body.classList.toggle("blur-names", tg.classList.contains("on")); }
    if (act === "anon") { tg.classList.toggle("on"); }
    if (act === "theme") { const s = row.querySelectorAll(".seg2 span"); s.forEach(x => x.classList.toggle("on")); document.body.classList.toggle("dark-preview"); }
    if (act === "copy") { row.querySelector("span").firstChild.textContent = "已复制 ✓"; setTimeout(() => row.querySelector("span").firstChild.textContent = "复制状态卡", 1500); }
  });
})();
