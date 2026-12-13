/* Mode admin di situs utama.
   Hanya aktif bila admin sudah masuk lewat /admin (cookie penanda dpm_admin_ada).
   Menampilkan bilah atas tipis dan tombol "Edit" di bagian bertanda data-edit="<tab panel>". */
(async () => {
  if (!document.cookie.split("; ").includes("dpm_admin_ada=1")) return;
  let siapa;
  try {
    const r = await fetch("/api/admin/saya", { credentials: "same-origin" });
    if (!r.ok) return;
    siapa = (await r.json()).siapa;
  } catch { return; }

  const css = document.createElement("style");
  css.textContent = `
  .ma-bar{position:fixed;inset:0 0 auto 0;z-index:1000;height:40px;display:flex;align-items:center;gap:8px;padding:0 12px;background:#17213A;color:#fff;font:600 13px/1 "Plus Jakarta Sans",system-ui,sans-serif;box-shadow:0 2px 10px rgba(23,33,58,.2)}
  .ma-bar .ma-t{display:flex;align-items:center;gap:8px;margin-right:auto;min-width:0}
  .ma-bar .ma-t i{width:8px;height:8px;border-radius:50%;background:#7FE0C9;flex:none}
  .ma-bar .ma-t span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#C8D0E4}
  .ma-bar a,.ma-bar button{display:inline-flex;align-items:center;height:28px;padding:0 12px;border-radius:8px;border:1px solid rgba(255,255,255,.25);background:none;color:#fff;font:inherit;text-decoration:none;cursor:pointer;white-space:nowrap}
  .ma-bar a.ma-p{background:#2F66D0;border-color:#2F66D0}
  body.ma-aktif{padding-top:40px}
  body.ma-aktif .topbar{top:40px}
  [data-edit]{position:relative}
  .ma-edit{position:absolute;top:8px;right:8px;z-index:20;display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 10px;border-radius:999px;background:#2F66D0;color:#fff;font:700 12.5px/1 "Plus Jakarta Sans",system-ui,sans-serif;text-decoration:none;box-shadow:0 4px 12px rgba(47,102,208,.3);opacity:.92}
  .ma-edit:hover{opacity:1}
  .ma-edit svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
  @media(max-width:520px){.ma-bar .ma-t span{display:none}}`;
  document.head.append(css);

  const pensil = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/></svg>';
  const tabSaatIni = () => {
    const el = document.querySelector("[data-edit-halaman]");
    if (el) return el.dataset.editHalaman;
    const h = location.hash.slice(1);
    return { komunitas: "live", sekolah: "layanan" }[h] || "profil";
  };
  const bar = document.createElement("div");
  bar.className = "ma-bar"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Mode admin");
  bar.innerHTML = `<span class="ma-t"><i aria-hidden="true"></i><b>Mode admin</b><span></span></span><a class="ma-p" href="/admin/">Edit halaman</a><button type="button">Keluar</button>`;
  bar.querySelector(".ma-t span").textContent = siapa === "sandi" ? "" : `· ${siapa}`;
  const tautan = bar.querySelector("a");
  const perbarui = () => { tautan.href = `/admin/#${tabSaatIni()}`; };
  perbarui(); addEventListener("hashchange", perbarui);
  bar.querySelector("button").addEventListener("click", async () => {
    await fetch("/api/admin/keluar", { method: "POST", credentials: "same-origin" }).catch(() => {});
    location.reload();
  });
  document.body.prepend(bar);
  document.body.classList.add("ma-aktif");

  const pasang = () => document.querySelectorAll("[data-edit]").forEach(el => {
    if (el.querySelector(":scope > .ma-edit")) return;
    const a = document.createElement("a");
    a.className = "ma-edit"; a.href = `/admin/#${el.dataset.edit}`; a.innerHTML = `${pensil}Edit`;
    a.setAttribute("aria-label", `Edit bagian ini di panel admin`);
    el.append(a);
  });
  pasang();
  new MutationObserver(pasang).observe(document.body, { childList: true, subtree: true });
})();
