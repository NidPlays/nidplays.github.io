const $ = (s) => document.querySelector(s);
const base = new URL("..", document.currentScript.src);
const storage = {
  read(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem("blog:" + key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  write(key, data) {
    try {
      localStorage.setItem("blog:" + key, JSON.stringify(data));
    } catch {}
  },
};
try {
  const image = ["0829", "0834", "0604"][localStorage.getItem("nidishWall")];
  if (image)
    document.body.style.backgroundImage = "url(/img/DSCF" + image + ".jpg)";
} catch {}
$("#zen").onclick = () => {
  document.body.classList.toggle("focus");
  scrollTo(0, 0);
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.body.classList.remove("focus");
});
const saved = new Set(storage.read("saved", []));
const recent = storage.read("recent", []);
function explorer(posts) {
  const input = $("input"),
    files = $("#files");
  let view = "all";
  for (const category of new Set(posts.map((p) => p.category))) {
    const b = document.createElement("button");
    b.dataset.view = "folder:" + category;
    b.textContent = "▰　" + category;
    $("#folders").append(b);
  }
  function render() {
    const list = posts.filter(
      (p) =>
        (view === "all" ||
          (view === "saved" && saved.has(p.file)) ||
          (view === "recent" && recent.includes(p.file)) ||
          view === "folder:" + p.category) &&
        [p.file, p.text]
          .join(" ")
          .toLowerCase()
          .includes(input.value.toLowerCase()),
    );
    if (view === "recent")
      list.sort((a, b) => recent.indexOf(a.file) - recent.indexOf(b.file));
    files.replaceChildren();
    for (const post of list) {
      const link = document.createElement("a");
      link.className = "file";
      link.href = new URL(post.url, base);
      const name = document.createElement("b"),
        meta = document.createElement("small"),
        date = document.createElement("time");
      name.textContent = post.title;
      meta.textContent = post.file + " · " + post.category;
      date.textContent = post.date;
      name.append(meta);
      link.append(name, date);
      files.append(link);
    }
    if (!list.length) files.textContent = "No posts in this view.";
    $("#count").textContent =
      list.length + " file" + (list.length === 1 ? "" : "s");
  }
  input.oninput = render;
  document.querySelectorAll("[data-view]").forEach(
    (b) =>
      (b.onclick = () => {
        $(".active").classList.remove("active");
        b.classList.add("active");
        view = b.dataset.view;
        render();
      }),
  );
  render();
}
function reader(posts) {
  const post = posts.find(
    (p) =>
      new URL(p.url, base).pathname ===
      location.pathname.replace(/index\.html$/, ""),
  );
  if (!post) return;
  const file = post.file;
  storage.write(
    "recent",
    [file, ...recent.filter((f) => f !== file)].slice(0, 20),
  );
  const tabs = new Set(storage.read("tabs", []));
  tabs.add(file);
  storage.write("tabs", [...tabs]);
  $("#close").onclick = () => {
    tabs.delete(file);
    storage.write("tabs", [...tabs]);
  };
  $("#minimize").onclick = () =>
    storage.write("minimized", new URL(post.url, base).pathname);
  for (const p of posts.filter((p) => tabs.has(p.file))) {
    const a = document.createElement("a");
    a.href = new URL(p.url, base);
    a.textContent = p.file;
    if (p === post) a.className = "current";
    $("#tabs").append(a);
  }
  const update = () =>
    ($("#save").textContent = saved.has(file) ? "★ Saved" : "☆ Save");
  update();
  $("#save").onclick = () => {
    if (saved.has(file)) saved.delete(file);
    else saved.add(file);
    storage.write("saved", [...saved]);
    update();
  };
  $("#minutes").textContent =
    Math.ceil(post.text.split(/\s+/).length / 210) + " min read";
  $("#source").textContent = post.text;
  $("#raw").onclick = () => {
    const raw = $("#source").hidden;
    $("#source").hidden = !raw;
    $("#reader").hidden = raw;
    $("#raw").textContent = raw ? "Rendered" : "Markdown";
  };
  const copy = async (b, text) => {
    const label = b.textContent;
    try {
      await navigator.clipboard.writeText(text);
      b.textContent = "Copied";
      setTimeout(() => (b.textContent = label), 1500);
    } catch {
      prompt("Copy", text);
    }
  };
  $("#share").onclick = () => copy($("#share"), location.href);
  $("#print").onclick = () => print();
  document.querySelectorAll("article pre code").forEach((code) => {
    const b = document.createElement("button");
    b.className = "copy";
    b.textContent = "Copy";
    b.onclick = () => copy(b, code.textContent);
    code.before(b);
  });
  const progress = () => {
    const height =
      $("footer").getBoundingClientRect().top + scrollY - innerHeight;
    $("#percent").textContent =
      (height <= 0
        ? 100
        : Math.min(100, Math.round((scrollY * 100) / height))) + "% read";
  };
  if (!location.hash) scrollTo(0, storage.read(file, 0));
  progress();
  addEventListener("scroll", progress);
  addEventListener("pagehide", () => storage.write(file, scrollY));
  let x, y;
  document.addEventListener("touchstart", (e) => {
    x = e.touches[0].clientX;
    y = e.touches[0].clientY;
  });
  document.addEventListener("touchend", (e) => {
    if (
      x < 48 &&
      e.changedTouches[0].clientX - x > 120 &&
      Math.abs(e.changedTouches[0].clientY - y) < 50
    )
      location.href = base.href;
  });
}
if ($("#files") || $("#reader"))
  fetch(new URL("catalog.json", base))
    .then((r) => r.json())
    .then((posts) => ($("#files") ? explorer(posts) : reader(posts)))
    .catch(() => {
      $("footer span").textContent = "Post index unavailable";
    });
