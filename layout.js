// Loads header.html / footer.html into every page, then wires up the header.
(async function () {
    const load = async (id, file) => {
        const el = document.getElementById(id);
        if (!el) return false;
        try {
            const r = await fetch(file);
            if (!r.ok) throw new Error(r.status);
            el.outerHTML = await r.text();   // replaces the placeholder, so the sticky nav still works
            return true;
        } catch (err) { console.error("Could not load " + file, err); return false; }
    };

    const [h, f] = await Promise.all([load("site-header", "header.html"), load("site-footer", "footer.html")]);
    if (h) initHeader();
    if (f) document.getElementById("yr").textContent = new Date().getFullYear();

    function initHeader() {
        const enc = encodeURIComponent;
        const hesc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
        const norm = s => (s || "").toLowerCase().trim();

        // highlight the current page in the menu
        const here = location.pathname.split("/").pop() || "index.html";
        document.querySelectorAll("#links a[data-page]").forEach(a => a.classList.toggle("active", a.dataset.page === here));

        // close the phone menu after tapping a normal link
        document.querySelectorAll("#links > a").forEach(a =>
            a.addEventListener("click", () => document.getElementById("links").classList.remove("open")));

        // ---- categories dropdown ----
        const dd = document.getElementById("catDD");
        const menu = document.getElementById("catMenu");
        menu.innerHTML = cats.map(c => {
            const has = c.subs.length > 0;
            const base = "catalog2.html?cat=" + enc(c.name);
            return `<div class="col">
                <div class="chrow">
                    <a class="ch" style="--c:${catColors[c.name]}" href="${base}">${hesc(c.name)}</a>
                    ${has ? '<span class="tgl" aria-hidden="true">▾</span>' : ""}
                </div>
                ${has ? `<div class="subs">
                    <a class="allc" href="${base}">All ${hesc(c.name)}</a>
                    ${c.subs.map(s => `<a href="${base}&sub=${enc(s)}">${hesc(s)}</a>`).join("")}
                </div>` : ""}
            </div>`;
        }).join("") + `<a class="all" href="catalog2.html">View all products →</a>`;

        dd.querySelector(".ddt").addEventListener("click", e => {
            if (matchMedia("(max-width:980px), (hover:none)").matches) { e.preventDefault(); dd.classList.toggle("open"); }
        });
        menu.addEventListener("click", e => {
            if (!matchMedia("(max-width:980px)").matches) return;
            const row = e.target.closest(".chrow");
            if (!row) return;
            const col = row.parentElement;
            if (!col.querySelector(".subs")) return;
            e.preventDefault();
            const was = col.classList.contains("open");
            menu.querySelectorAll(".col.open").forEach(x => x.classList.remove("open"));
            col.classList.toggle("open", !was);
        });
        document.addEventListener("click", e => { if (!dd.contains(e.target)) dd.classList.remove("open"); });

        // ---- search with suggestions ----
        const form = document.getElementById("homeSearch");
        const input = document.getElementById("homeQ");
        const box = document.createElement("ul");
        box.className = "sugg"; box.hidden = true;
        form.appendChild(box);
        let items = [], active = -1;

        const find = q => {
            const words = norm(q).split(/\s+/).filter(Boolean);
            if (!words.length) return [];
            return products
                .filter(p => { const hay = norm([p.n, p.b, p.c, p.s].join(" ")); return words.every(w => hay.includes(w)); })
                .sort((a, b) => (norm(b.n).startsWith(words[0]) - norm(a.n).startsWith(words[0])))
                .slice(0, 8);
        };
        const show = () => {
            const q = input.value;
            items = find(q); active = -1;
            if (!norm(q)) { box.hidden = true; return; }
            box.innerHTML = items.length
                ? items.map(p => `<li><a href="product.html?p=${slug(p.n)}">${hesc(p.n)}<small>${hesc(p.b)} · ${hesc(p.c)}</small></a></li>`).join("")
                : `<li class="none">No products found. <a href="catalog2.html?q=${enc(q.trim())}">Search the catalogue</a></li>`;
            box.hidden = false;
        };
        const mark = () => {
            const links = box.querySelectorAll("a");
            links.forEach((a, i) => a.classList.toggle("act", i === active));
            if (links[active]) links[active].scrollIntoView({ block: "nearest" });
        };
        input.addEventListener("input", show);
        input.addEventListener("focus", show);
        input.addEventListener("keydown", e => {
            if (box.hidden || !items.length) return;
            if (e.key === "ArrowDown") { e.preventDefault(); active = (active + 1) % items.length; mark(); }
            else if (e.key === "ArrowUp") { e.preventDefault(); active = (active - 1 + items.length) % items.length; mark(); }
            else if (e.key === "Escape") box.hidden = true;
        });
        form.addEventListener("submit", e => {
            e.preventDefault();
            const q = input.value.trim();
            if (!q) return;
            const pick = items[active >= 0 ? active : 0];
            location.href = pick ? "product.html?p=" + slug(pick.n) : "catalog2.html?q=" + enc(q);
        });
        document.addEventListener("click", e => { if (!form.contains(e.target)) box.hidden = true; });
    }
})();