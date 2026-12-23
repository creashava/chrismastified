{
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- the 3D pop-up book, only where it can run well ---- */
  if (document.documentElement.classList.contains("book3d")) {
    const s = document.createElement("script"); s.src = "story.js";
    /* if the 3D version breaks or never arrives, show the printed one rather than an empty stage */
    const print = () => document.documentElement.classList.remove("book3d", "book-ready");
    s.onerror = print;
    s.onload = () => { if (!window.storyStarted) print(); };
    setTimeout(() => { if (!document.documentElement.classList.contains("book-ready")) print(); }, 25000);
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
  const pics = document.documentElement.classList.contains("book3d") ? [] : [...document.querySelectorAll(".man img")].map((i) => i.decode().catch(() => {}));
  Promise.race([Promise.all(pics), new Promise((r) => setTimeout(r, 2500))]).then(() => setTimeout(() => { if (!touched) light(true); }, calm ? 0 : 650));

  /* ---- choosing a pass ---- */
  const picker = $("picker"), go = $("go"), note = $("note"), token = $("token");
  const label = { free: "Register for free entry", coffee: "Pay ₹199 and register", snack: "Pay ₹299 and register" };
  const pay = $("pay"), price = { coffee: 199, snack: 299 };
  let first = "";
  const link = (pass, temp) => { const url = SETTINGS.form[pass === "free" ? "free" : pass + temp]; return url && first ? url + "&entry.189391892=" + encodeURIComponent(first) : url; };
  const point = (a, url) => { if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; } };
  const show = () => {
    const { pass, temp } = Object.fromEntries(new FormData(picker));
    picker.dataset.pass = pass;
    picker.dataset.temp = temp;
    go.textContent = label[pass];
    pay.hidden = pass === "free";
    if (pass === "free") point(go, link(pass, temp));
    else {
      go.href = "#pay"; go.removeAttribute("target");
      const n = price[pass], src = `assets/pay-${n}.png`;
      $("qr").src = src; $("qr").alt = `UPI QR code to pay ₹${n} to Divya`;
      $("saveqr").href = src; $("saveqr").download = `christmasified-pay-${n}.png`;
      document.querySelectorAll("[data-amount]").forEach((e) => { e.textContent = "₹" + n; });
      point($("paid"), link(pass, temp));
    }
    note.textContent = !SETTINGS.form.free ? "The registration form opens soon."
      : pass === "free" ? "Opens our Google Form. Your ticket comes by email."
      : "Pay by UPI first, then fill in the form. Your ticket comes by email once we have checked the payment.";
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
  $("upi").addEventListener("click", async (e) => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(SETTINGS.upi); b.textContent = "UPI ID copied"; setTimeout(() => { b.textContent = "Copy the UPI ID"; }, 2500); } catch { b.textContent = SETTINGS.upi; }
  });
  /* links from the form: #pay-199 and #pay-299 open the right payment straight away */
  const jump = () => { const m = { "#pay-199": "p-coffee", "#pay-299": "p-snack" }[location.hash]; if (m) { $(m).checked = true; show(); pay.scrollIntoView({ behavior: "instant" }); } };
  addEventListener("hashchange", jump); addEventListener("load", jump);

  /* ---- after the event, stop selling ---- */
  if (Date.now() > Date.parse(SETTINGS.closes)) {
    document.documentElement.classList.add("over");
    pay.hidden = true;
    document.querySelectorAll("[data-register], #paid").forEach((a) => { a.textContent = "The event is over"; a.href = "#reelmas"; a.removeAttribute("target"); });
    note.textContent = "Thank you for coming. Reelmas winners are announced on 1 January.";
    picker.querySelectorAll("input").forEach((i) => { i.disabled = true; });
  }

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
