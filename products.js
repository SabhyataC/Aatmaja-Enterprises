const WA = "918779269090"; // country code + number, no + or spaces
const wl = t => "https://wa.me/" + WA + "?text=" + encodeURIComponent(t);
const waGeneral = () => window.open(wl("Hello Aatmaja Enterprises, I’d like to enquire about dental equipment."), "_blank");
const waProduct = n => window.open(wl("Hello, I’m interested in: " + n + "\nPage: " + location.href), "_blank");

const ic = n => `<svg class="i"><use href="#i-${n}"/></svg>`;
// One colour per category (client palette); used for category tiles and product image areas.
const catColors = {
    "Consumables": "#f0a5dd",
    "Endodontics": "#b0e7e4",
    "Instruments": "#60c1e4",
    "Pedodontics": "#ffc0dd",
    "Periodontics": "#a1bc99",
    "Prosthodontics": "#d8b7e2",
    "Restorative": "#fed41d",
    "Surgical": "#76d3db"
};

const cats = [
    {
        icon: "package", name: "Consumables", desc: "Materials & disposables",
        subs: ["Cotton & Gauze", "Healthcare", "Disposables"]
    },
    {
        icon: "tooth", name: "Endodontics", desc: "Root canal supplies",
        subs: ["Obturation", "Pain Relief", "Post & Core", "Pulp Devitalisation", "Shaping", "Temporary Filling", "Bleaching Products"]
    },
    {
        icon: "scissors", name: "Instruments", desc: "Hand instruments",
        subs: ["Dispensing"]
    },
    {
        icon: "smile", name: "Pedodontics", desc: "Paediatric dentistry",
        subs: []
    },
    {
        icon: "shield", name: "Periodontics", desc: "Gum care & scaling",
        subs: ["Bone Graft", "Membrane"]
    },
    {
        icon: "crown", name: "Prosthodontics", desc: "Crowns, dentures & bridges",
        subs: ["Bite Registration", "Gingival Retraction", "Impression Material"]
    },
    {
        icon: "zap", name: "Restorative", desc: "Fillings & composites",
        subs: ["Bond & Etchant", "Composite", "Cements", "Amalgam"]
    },
    {
        icon: "syringe", name: "Surgical", desc: "Oral surgery",
        subs: ["Anaesthetic", "Suture & Needle", "Syringes"]
    }
];

const icons = Object.fromEntries(cats.map(c => [c.name, c.icon]));


const products = [
    // ---- Products with real photos (file name in /prod without extension) ----
    { n: "GC Flexceed Impression Kit", b: "GC", c: "Prosthodontics", s: "Impression Material", d: "VPS impression material, complete kit", t: "New", img: "Flexceed Kit", best: "true" },
    { n: "GC Flexceed Light Body", b: "GC", c: "Prosthodontics", s: "Impression Material", d: "VPS wash / light body", t: "", img: "Flexceed Light Body" },
    { n: "GC Flexceed Putty", b: "GC", c: "Prosthodontics", s: "Impression Material", d: "VPS putty", t: "", img: "Flexceed Putty", best: "true" },
    { n: "GC FujiCEM", b: "GC", c: "Prosthodontics", d: "Resin-reinforced glass ionomer luting cement", t: "", img: "GC FujiCEM" },
    { n: "GC 1 Lute GIC- Regular", b: "GC", c: "Prosthodontics", d: "Glass ionomer luting cement", t: "", img: "GC1" },
    { n: "GC 1 Lute GIC- Mini", b: "GC", c: "Prosthodontics", d: "Glass ionomer luting cement, mini pack", t: "", img: "GC1 Mini", best: "true" },
    { n: "GC 2 Universal Restorative GIC Regular", b: "GC", c: "Restorative", d: "Glass ionomer restorative cement", t: "", img: "GC2" },
    { n: "GC 2 Universal Restorative GIC Mini", b: "GC", c: "Restorative", d: "Glass ionomer restorative, mini pack", t: "", img: "GC2 Mini" },
    { n: "GC 9 Regular Posterior Extra Restorative GIC", b: "GC", c: "Restorative", d: "Glass ionomer restorative cement", t: "", img: "GC9" },
    { n: "GC 9 Mini Posterior Extra Restorative GIC", b: "GC", c: "Restorative", d: "Glass ionomer restorative, mini pack", t: "", img: "GC9 Mini", best: "true" },
    { n: "GC Hybrid", b: "GC", c: "Restorative", d: "Glass hybrid restorative", t: "", img: "GC Hybrid" },
    { n: "GC Miracle Mix", b: "GC", c: "Restorative", d: "Metal-reinforced glass ionomer", t: "", img: "GC Miracle Mix", best: "true" },
    { n: "GC Tooth Mousse", b: "GC", c: "Consumables", s: "Healthcare", d: "Remineralising tooth cream", t: "", img: "GC Tooth Mousse" },


    // ---- Amalgam ----
    { n: "DPI Silver Alloy 30gm", b: "DPI", c: "Restorative", s: "Amalgam", d: "Dental amalgam alloy", t: "", img: "Amalgam/DPI Alloy" },
    { n: "DPI Mercury 30gm", b: "DPI", c: "Restorative", s: "Amalgam", d: "Dental mercury for amalgam", t: "", img: "Amalgam/DPI Mercury" },
    { n: "Maarc Mercury 30gm", b: "Maarc", c: "Restorative", s: "Amalgam", d: "Dental mercury for amalgam", t: "", img: "Amalgam/Maarc Mercury" },

    // ---- Bleaching Products: gingival barriers ----
    { n: "FGM Top Dam", b: "FGM", c: "Endodontics", s: "Bleaching Products", d: "Light-cure gingival barrier", t: "", img: "Whitening/Top Dam", more: ["Whitening/TopDam", "Whitening/Top-Dam"] },
    { n: "Ultradent OpalDam", b: "Ultradent", c: "Endodontics", s: "Bleaching Products", d: "Light-cure gingival barrier", t: "", img: "Whitening/OpalDam", more: ["Whitening/OpalDam_Green"] },
    { n: "Maarc Gingival Barrier", b: "Maarc", c: "Endodontics", s: "Bleaching Products", d: "Light-cure gingival barrier", t: "", img: "Whitening/Gingival Barrier" },
    { n: "Prevest Gingiva Shield VLC", b: "Prevest", c: "Endodontics", s: "Bleaching Products", d: "Light-cure resin gingival barrier", t: "", img: "Whitening/Gingiva Shield VLC" },

    // ---- Bleaching Products: in-office kits ----
    { n: "Ultradent Opalescence Boost Kit", b: "Ultradent", c: "Endodontics", s: "Bleaching Products", d: "In-office tooth whitening kit", t: "", img: "Whitening/Opalence Boost" },
    { n: "SDI Pola Office Plus Whitening Kit", b: "SDI", c: "Endodontics", s: "Bleaching Products", d: "In-office tooth whitening kit", t: "", img: "Whitening/SDI_Pola_Office_Plus_1_Patient_Kit-2" },
    { n: "SDI Pola Office Whitening Kit", b: "SDI", c: "Endodontics", s: "Bleaching Products", d: "In-office tooth whitening kit", t: "", img: "Whitening/Pola-Office-1-patient-kit" },
    { n: "Maarc Blitz White Tooth Whitening Kit", b: "Maarc", c: "Endodontics", s: "Bleaching Products", d: "In-office tooth whitening kit", t: "", img: "Whitening/Blitz_White" }
];

// ---- Product photos ----
const IMG_DIR = "prod/";
const IMG_EXTS = [".jpg", ".jpeg", ".JPG", ".JPEG", ".png", ".webp"];
const imgPath = (name, k) => IMG_DIR + name.split("/").map(encodeURIComponent).join("/") + IMG_EXTS[k];
const imgNext = el => {
    const k = +el.dataset.k + 1;
    if (k < IMG_EXTS.length) { el.dataset.k = k; el.src = imgPath(el.dataset.b, k); }
    else { el.replaceWith(Object.assign(document.createElement("span"), { className: "noimg", textContent: el.alt })); }
};
// one <img> for a photo name (folder/name without extension); tries each extension in IMG_EXTS
const pimgOf = (name, alt) =>
    `<img class="photo" data-b="${name.replace(/"/g, "&quot;")}" data-k="0" src="${imgPath(name, 0)}" alt="${alt.replace(/"/g, "&quot;")}" loading="lazy" onerror="imgNext(this)">`;
// first photo of a product (used on cards); falls back to the category icon
const pimg = p => p.img ? pimgOf(p.img, p.n) : ic(icons[p.c]);

document.head.insertAdjacentHTML("beforeend", `<style>
.pimg{overflow:hidden}
.pimg .photo{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#fff;padding:10px}
.pimg .noimg{padding:12px;text-align:center;font-weight:700;font-size:.85rem}
</style>`);

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");