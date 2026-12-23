{
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- the 3D pop-up book, only where it can run well ---- */
  if (document.documentElement.classList.contains("book3d")) {
    const s = document.createElement("script"); s.src = "story.js";
    s.onerror = () => document.documentElement.classList.remove("book3d");
    document.body.append(s);
  }

  /* ---- the lights come on once, then the button switches them ---- */
  const open = $("top"), sw = $("lights");
  const light = (on) => {
    open.classList.toggle("on", on);
    sw.textContent = on ? "Switch off the lights" : "Switch on the lights";
  };
  sw.hidden = false;
  let touched = false;
  sw.addEventListener("click", () => { touched = true; light(!open.classList.contains("on")); });
  const pics = [...document.querySelectorAll(".man img")].map((i) => i.decode().catch(() => {}));
  Promise.race([Promise.all(pics), new Promise((r) => setTimeout(r, 2500))]).then(() => setTimeout(() => { if (!touched) light(true); }, calm ? 0 : 650));

  /* ---- choosing a pass ---- */
  const picker = $("picker"), go = $("go"), note = $("note"), token = $("token");
  const label = { free: "Register for free entry", coffee: "Register with Coffee pass", snack: "Register with Coffee + Snack" };
  let first = "";
  const link = (pass, temp) => { const url = SETTINGS.form[pass === "free" ? "free" : pass + temp]; return url && first ? url + "&entry.189391892=" + encodeURIComponent(first) : url; };
  const point = (a, url) => { if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; } };
  const show = () => {
    const { pass, temp } = Object.fromEntries(new FormData(picker));
    picker.dataset.pass = pass;
    picker.dataset.temp = temp;
    go.textContent = label[pass];
    point(go, link(pass, temp));
    note.textContent = !SETTINGS.form.free ? "The registration form opens soon."
      : pass === "free" ? "Opens our Google Form. Your ticket comes by email."
      : "Opens our Google Form. " + SETTINGS.payment;
  };
  picker.addEventListener("change", (e) => {
    show();
    if (e.target.name === "pass") { token.classList.remove("turn"); token.getBoundingClientRect(); token.classList.add("turn"); }
  });
  picker.addEventListener("submit", (e) => e.preventDefault());
  show();
  const free = () => document.querySelectorAll("[data-register=free]").forEach((a) => point(a, link("free")));
  free();
  /* a name given in the story is carried into the form */
  addEventListener("named", (e) => { first = e.detail; show(); free(); });
  document.querySelectorAll("[data-payment]").forEach((e) => { e.textContent = SETTINGS.payment; });

  /* ---- copy tags ---- */
  $("copy").addEventListener("click", async (e) => {
    const b = e.currentTarget;
    try {
      await navigator.clipboard.writeText("@taranga_org @tribalbrewdaily #CHRISTMASIFIED26 #Reelmas");
      b.textContent = "Tags copied";
    } catch {
      b.textContent = "Could not copy, please type them";
    }
    setTimeout(() => { b.textContent = "Copy the tags"; }, 2500);
  });

  /* ---- on the night, mark what is happening now ---- */
  const rows = [...$("schedule").children];
  const mark = () => {
    const now = Date.now();
    const at = rows.map((r) => Date.parse("2026-12-26T" + r.dataset.at + ":00+05:30"));
    const end = Date.parse("2026-12-26T21:30:00+05:30");
    rows.forEach((r, i) => r.classList.toggle("now", now >= at[i] && now < (at[i + 1] ?? end)));
  };
  mark();
  setInterval(mark, 60000);
}
