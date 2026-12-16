// @ts-nocheck
// Ported from the design prototype. Pure logic: tour data, pricing, filters and view values.
import { DCLogic } from "./dc";

export class Logic extends DCLogic {
  state = {
    screen: "home",
    adults: 2,
    kids: 1,
    vibe: "all",
    diff: "all",
    days: "all",
    early: false,
    top: false,
    ins: false,
    tour: "ala",
    sel: null,
    agSort: "best",
    agView: "cards",
    menu: "",
    when: 0,
    from: "تهران",
    saved: {},
    cmp: [],
    filtersOpen: false,
    partyOpen: false,
    onlyVerified: true,
  };
  fa(n) {
    return String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  }
  m(v) {
    return this.fa((v / 1e6).toFixed(1).replace(".", "٫")) + " میلیون";
  }
  hm(s) {
    return this.fa(s);
  }
  D() {
    const V = {
      summit: ["صعود", "#8B5CF6", "#i-mount"],
      hike: ["پیاده‌روی", "#2E9E5B", "#i-tree"],
      desert: ["کویر", "#E5892B", "#i-sun"],
      chill: ["آرامش", "#3B82F6", "#i-wave"],
      forest: ["جنگل", "#14B8A6", "#i-tree"],
    };
    const AG = {
      blue: ["آژانس نمونه آبی", 4.6, 92, "#3B82F6", 48, 94, 96, 41, 9],
      sand: ["آژانس نمونه شنی", 4.4, 88, "#E5892B", 36, 91, 90, 33, 7],
      green: ["آژانس نمونه سبز", 3.9, 64, "#2E9E5B", 22, 74, 72, 12, 4],
      rose: ["آژانس نمونه رز", 4.1, 79, "#D9467A", 29, 86, 88, 27, 6],
    };
    // offers: agency, adult, kid(0 = not allowed), time, spots, insured, meals, lodging, transport, cancel
    const T = {
      dam: {
        t: "صعود دماوند، ۲ روزه",
        pl: "مازندران، قله ۵٬۶۱۰ متر",
        v: "summit",
        d: 5,
        days: 2,
        sym: "#sc-dam",
        r: 4.7,
        rc: 96,
        drive: 3,
        gain: "+۱۷۰۰ متر",
        grp: "۸ تا ۱۲ نفر",
        minAge: "حداقل سن ۱۶ سال",
        el: [0, 8, 20, 34, 52, 68, 82, 100, 100, 70, 30, 6],
        tl: [
          ["پنجشنبه ۰۴:۳۰", "حرکت از تهران"],
          ["۰۹:۰۰", "شروع پیاده‌روی از گوسفندسرا"],
          ["۱۵:۰۰", "رسیدن به پناهگاه و استراحت"],
          ["جمعه ۰۲:۰۰", "حرکت به سمت قله"],
          ["۱۸:۰۰", "بازگشت به تهران"],
        ],
        g: [
          ["i-warn", "حرکت در تاریکی", "شروع صعود ساعت ۲ بامداد است.", 1],
          ["i-users", "سن کودکان", "کودک زیر ۱۶ سال نمی‌پذیرند.", 1],
          ["i-tent", "اقامت", "شب‌مانی در پناهگاه است، کیسه‌خواب همراه خودتان.", 0],
          ["i-shield", "بیمه", "بیمه حوادث در همه آژانس‌ها نیست.", 0],
        ],
        o: [
          ["blue", 7.2, 0, "04:30", 4, 1, 3, "پناهگاه", "soft"],
          ["sand", 6.4, 0, "03:00", 2, 0, 1, "پناهگاه", "hard"],
          ["rose", 6.9, 0, "04:00", 6, 1, 2, "پناهگاه", "soft"],
        ],
        rv: [
          ["مریم", 5, "blue", 1, "گروه کوچک و راهنمای باتجربه. هوا سرد بود ولی همه چیز طبق برنامه پیش رفت.", "0 0 200 150"],
          ["کیان", 4, "rose", 1, "قله فوق‌العاده بود. ساعت حرکت را حتماً قبل از خرید ببینید.", "200 0 200 150"],
          ["پویا", 5, "sand", 0, "عالی بود.", "0 150 200 150"],
        ],
      },
      ala: {
        t: "الموت و گازرخان، ۲ روزه",
        pl: "قزوین",
        v: "hike",
        d: 2,
        days: 2,
        sym: "#sc-ala",
        r: 4.6,
        rc: 210,
        drive: 3.5,
        gain: "+۴۰۰ متر",
        grp: "۱۰ تا ۲۰ نفر",
        el: [10, 22, 35, 50, 62, 70, 58, 44, 30, 22, 14, 8],
        tl: [
          ["پنجشنبه ۰۶:۰۰", "حرکت از تهران"],
          ["۱۱:۰۰", "پیاده‌روی تا قلعه گازرخان"],
          ["۱۶:۰۰", "رسیدن به اقامتگاه"],
          ["جمعه ۰۹:۰۰", "بازدید از قلعه الموت"],
          ["۱۹:۰۰", "بازگشت به تهران"],
        ],
        g: [
          ["i-clock", "ساعت حرکت", "در بعضی آژانس‌ها قبل از ۶ صبح است.", 0],
          ["i-shield", "بیمه", "در یک آژانس بیمه ندارد.", 1],
          ["i-meal", "غذا", "ناهار روز اول گاهی با خودتان است.", 0],
          ["i-check", "کودک", "قیمت جدا برای کودک ۶ تا ۱۲ سال.", 0],
        ],
        o: [
          ["blue", 3.9, 2.6, "06:00", 8, 1, 2, "کلبه", "soft"],
          ["green", 3.2, 2.2, "05:00", 12, 0, 1, "کلبه", "unk"],
          ["rose", 3.6, 2.4, "06:30", 5, 1, 2, "هتل", "soft"],
          ["sand", 4.2, 3.0, "07:30", 9, 1, 3, "هتل", "soft"],
        ],
        rv: [
          ["نگار", 5, "sand", 1, "مسیر قشنگ و آرام بود. هتل تمیز و غذا خوب.", "0 0 200 150"],
          ["علی", 4, "blue", 1, "برای خانواده عالی است. فقط ساعت برگشت کمی دیر بود.", "200 150 200 150"],
          ["سارا", 3, "green", 1, "قیمت ارزان بود ولی بیمه نداشتیم.", "0 150 200 150"],
        ],
      },
      des: {
        t: "کویر مرنجاب، شب‌مانی",
        pl: "اصفهان",
        v: "desert",
        d: 1,
        days: 2,
        sym: "#sc-des",
        r: 4.8,
        rc: 178,
        drive: 3.5,
        gain: "مسیر مسطح",
        grp: "۱۰ تا ۲۵ نفر",
        el: [30, 31, 30, 32, 31, 33, 32, 31, 30, 31, 30, 30],
        tl: [
          ["پنجشنبه ۰۸:۰۰", "حرکت از تهران"],
          ["۱۳:۰۰", "رسیدن به مرنجاب و ناهار"],
          ["۱۷:۰۰", "غروب روی تپه‌های شنی"],
          ["۲۱:۰۰", "شام و آسمان پرستاره"],
          ["جمعه ۱۸:۰۰", "بازگشت به تهران"],
        ],
        g: [
          ["i-sun", "سرمای شب", "شب‌های دی در کویر زیر صفر است، لباس گرم بیاورید.", 1],
          ["i-tent", "چادر یا اقامتگاه", "قیمت چادر ارزان‌تر ولی سردتر است.", 0],
          ["i-shield", "بیمه", "در یک آژانس بیمه ندارد.", 0],
          ["i-check", "مناسب کودک", "بدون پیاده‌روی سنگین.", 0],
        ],
        o: [
          ["sand", 3.5, 2.5, "08:00", 10, 1, 3, "چادر", "soft"],
          ["blue", 4.4, 3.2, "09:00", 6, 1, 3, "اقامتگاه", "soft"],
          ["green", 2.9, 2.0, "06:00", 14, 0, 2, "چادر", "hard"],
        ],
        rv: [
          ["پگاه", 5, "sand", 1, "آسمان شب فراموش‌نشدنی بود. شام هم عالی.", "0 0 200 150"],
          ["مهدی", 5, "blue", 1, "اقامتگاه گرم و تمیز بود.", "200 0 200 150"],
          ["نیما", 4, "green", 0, "ارزان بود ولی سرد.", "0 150 200 150"],
        ],
      },
      aba: {
        t: "برف‌بازی و پیمایش آبعلی",
        pl: "تهران",
        v: "hike",
        d: 3,
        days: 1,
        sym: "#sc-aba",
        r: 4.3,
        rc: 142,
        drive: 1.5,
        gain: "+۸۰۰ متر",
        grp: "۱۲ تا ۲۰ نفر",
        el: [5, 18, 34, 52, 70, 86, 100, 88, 62, 40, 20, 5],
        tl: [
          ["جمعه ۰۶:۳۰", "حرکت از تهران"],
          ["۰۸:۳۰", "شروع پیمایش"],
          ["۱۲:۰۰", "ناهار و برف‌بازی"],
          ["۱۵:۰۰", "بازگشت از مسیر"],
          ["۱۸:۰۰", "رسیدن به تهران"],
        ],
        g: [
          ["i-warn", "یخ‌زدگی مسیر", "کفش مناسب و میخ‌کفش لازم است.", 1],
          ["i-meal", "ناهار", "در بعضی آژانس‌ها همراه خودتان است.", 0],
          ["i-shield", "بیمه", "در یک آژانس بیمه ندارد.", 0],
          ["i-clock", "یک‌روزه", "مناسب وقتی فقط یک روز وقت دارید.", 0],
        ],
        o: [
          ["rose", 1.4, 1.0, "06:30", 7, 1, 1, "بدون اقامت", "soft"],
          ["green", 1.1, 0.8, "05:30", 15, 0, 0, "بدون اقامت", "unk"],
          ["blue", 1.6, 1.2, "07:00", 5, 1, 2, "بدون اقامت", "soft"],
        ],
        rv: [
          ["آرش", 4, "rose", 1, "برف عالی بود. راهنما حواسش به همه بود.", "0 0 200 150"],
          ["زهرا", 4, "blue", 1, "یک‌روزه و بدون دردسر.", "200 0 200 150"],
        ],
      },
      mas: {
        t: "ماسوله و فومن، ۲ روزه",
        pl: "گیلان",
        v: "chill",
        d: 1,
        days: 2,
        sym: "#sc-mas",
        r: 4.5,
        rc: 88,
        drive: 5.5,
        gain: "پیاده‌روی سبک",
        grp: "۲۰ تا ۳۰ نفر",
        el: [20, 24, 30, 36, 40, 38, 34, 30, 26, 22, 20, 18],
        tl: [
          ["پنجشنبه ۰۶:۰۰", "حرکت از تهران"],
          ["۱۲:۰۰", "ناهار در فومن"],
          ["۱۵:۰۰", "گشت در ماسوله"],
          ["جمعه ۱۰:۰۰", "بازار و شیرینی‌های محلی"],
          ["۲۱:۰۰", "رسیدن به تهران"],
        ],
        g: [
          ["i-bus", "راه طولانی", "حدود ۵ ساعت در مسیر هستید.", 1],
          ["i-clock", "ساعت حرکت", "در یک آژانس ۵:۳۰ صبح است.", 0],
          ["i-shield", "کنسلی", "در یک آژانس بازگشت پول سخت است.", 1],
          ["i-check", "مناسب همه", "بدون پیاده‌روی سخت.", 0],
        ],
        o: [
          ["blue", 4.8, 3.4, "06:00", 8, 1, 2, "هتل", "soft"],
          ["rose", 4.2, 3.0, "05:30", 11, 1, 1, "هتل", "soft"],
          ["sand", 4.6, 3.2, "07:00", 9, 1, 2, "هتل", "hard"],
        ],
        rv: [
          ["شیما", 5, "blue", 1, "آرام و قشنگ. برای استراحت عالی است.", "0 0 200 150"],
          ["امین", 4, "rose", 1, "راه طولانی بود ولی ارزشش را داشت.", "200 0 200 150"],
        ],
      },
      frs: {
        t: "جنگل ابر شاهرود",
        pl: "سمنان",
        v: "forest",
        d: 2,
        days: 2,
        sym: "#sc-for",
        r: 4.4,
        rc: 64,
        drive: 5,
        gain: "+۳۰۰ متر",
        grp: "۱۰ تا ۱۸ نفر",
        el: [12, 20, 30, 44, 56, 62, 54, 44, 34, 24, 16, 10],
        tl: [
          ["پنجشنبه ۰۵:۳۰", "حرکت از تهران"],
          ["۱۱:۰۰", "ورود به جنگل ابر"],
          ["۱۴:۰۰", "پیاده‌روی در مه"],
          ["جمعه ۰۸:۰۰", "صبحانه و بازدید از روستا"],
          ["۲۰:۰۰", "رسیدن به تهران"],
        ],
        g: [
          ["i-warn", "حرکت زود", "در یک آژانس ساعت ۴:۳۰ صبح است.", 1],
          ["i-tent", "چادر", "یک آژانس اقامت در چادر دارد.", 0],
          ["i-shield", "بیمه", "در یک آژانس بیمه ندارد.", 0],
          ["i-wave", "مه و رطوبت", "لباس ضدآب همراه داشته باشید.", 0],
        ],
        o: [
          ["sand", 3.7, 2.7, "05:30", 6, 1, 2, "اقامتگاه", "soft"],
          ["green", 3.3, 2.3, "04:30", 10, 0, 1, "چادر", "unk"],
          ["blue", 4.0, 2.9, "06:00", 4, 1, 3, "اقامتگاه", "soft"],
        ],
        rv: [
          ["لیلا", 5, "sand", 1, "جنگل جادویی بود. اقامتگاه تمیز.", "0 0 200 150"],
          ["حسین", 4, "blue", 1, "گروه خوب و برنامه منظم.", "200 150 200 150"],
        ],
      },
    };
    return { V, AG, T };
  }
  build() {
    const { V, AG, T } = this.D();
    const s = this.state,
      a = s.adults,
      k = s.kids;
    const res = {};
    Object.keys(T).forEach((id) => {
      const t = T[id];
      let offers = t.o.map((o) => {
        const h = parseInt(o[3], 10);
        const kidBlock = k > 0 && o[2] === 0;
        const total = Math.round((a * o[1] + k * o[2]) * 1e6);
        const flags = [];
        if (h < 6) flags.push({ tone: "warning", text: "حرکت " + this.fa(o[3]) });
        if (!o[5]) flags.push({ tone: "warning", text: "بدون بیمه" });
        if (o[6] <= 1) flags.push({ tone: "warning", text: "غذا جدا" });
        if (o[8] === "hard") flags.push({ tone: "danger", text: "کنسلی سخت" });
        if (o[8] === "unk") flags.push({ tone: "warning", text: "کنسلی نامشخص" });
        return { ag: o[0], A: AG[o[0]], h, time: o[3], adult: o[1], kid: o[2], spots: o[4], ins: o[5], meals: o[6], lodge: o[7], tr: o[8], total, kidBlock, flags };
      });
      const elig0 = offers.filter((o) => !o.kidBlock);
      let elig = elig0.filter((o) => (!s.early || o.h >= 6) && (!s.ins || o.ins));
      const sorted = elig.slice().sort((x, y) => x.total - y.total);
      const med = sorted.length ? sorted[Math.floor(sorted.length / 2)].total : 0;
      elig.forEach((o) => {
        o.fair = o.total <= med * 0.97 ? "good" : o.total >= med * 1.06 ? "high" : "mid";
      });
      const avg = sorted.length ? sorted.reduce((a2, o) => a2 + o.total, 0) / sorted.length : 0;
      sorted.forEach((o) => {
        o.vs = avg ? Math.round(((avg - o.total) / avg) * 100) : 0;
        o.trips = Math.max(3, Math.round((o.A[4] * t.rc) / 150));
        o.sat = Math.min(99, Math.round(o.A[5] + (t.r - 4.5) * 4));
        o.ontime = o.A[6];
        o.repeat = o.A[7];
        o.years = o.A[8];
      });
      res[id] = { id, t, offers, avg, elig: sorted, blocked: elig0.length === 0, min: sorted.length ? sorted[0].total : 0, trust: sorted.length ? Math.max(...sorted.map((o) => o.A[2])) : 0 };
    });
    return { T, AG, V, res };
  }
  visible(res, T) {
    const s = this.state;
    return Object.keys(T).filter((id) => {
      const t = T[id];
      if (s.vibe !== "all" && t.v !== s.vibe) return false;
      if (s.diff === "easy" && t.d > 2) return false;
      if (s.diff === "mid" && t.d !== 3) return false;
      if (s.diff === "hard" && t.d < 4) return false;
      if (s.days !== "all" && t.days !== s.days) return false;
      if (s.top && t.r < 4.5) return false;
      const r = res[id];
      if (!r.blocked && r.elig.length === 0) return false;
      return true;
    });
  }
  renderVals() {
    const PH = {
      dam: ["/photos/lake.jpg", "/photos/hike.jpg"],
      ala: ["/photos/hike.jpg", "/photos/train.jpg"],
      des: ["/photos/hike.jpg", "/photos/lake.jpg"],
      aba: ["/photos/lake.jpg", "/photos/hike.jpg"],
      mas: ["/photos/train.jpg", "/photos/bridge.jpg"],
      frs: ["/photos/cable.jpg"],
    };
    const PP = { dam: "78% 50%", ala: "72% 50%", des: "4% 62%", aba: "8% 45%", mas: "50% 50%", frs: "50% 40%" };
    const phPos = (id) => PP[id] || "50% 50%";
    const phOf = (id, i) => (PH[id] && (PH[id][i] || PH[id][0])) || "";
    const hasPh = (id) => !!(PH[id] && PH[id][0]);
    const s = this.state;
    const { T, AG, V, res } = this.build();
    const set = (o) => () => this.setState(o);
    const open = (id) => () => this.setState({ screen: "tour", tour: id, sel: null, partyOpen: false });
    const fairMap = { good: ["قیمت خوب", "#2E9E5B"], mid: ["معمولی", "#8C9097"], high: ["گران", "#E5484D"] };
    const diffMap = ["", "خیلی آسان", "آسان", "متوسط", "سخت", "خیلی سخت"];
    const dots = (n) => [1, 2, 3, 4, 5].map((i) => ({ c: i <= n ? (n >= 4 ? "#E5484D" : n === 3 ? "#E5892B" : "#2E9E5B") : "#DDD" }));
    const WH = [
      ["پنجشنبه ۲۶ و جمعه ۲۷ آذر", 0, "این آخر هفته", "این آخر هفته"],
      ["پنجشنبه ۳ و جمعه ۴ دی", 0, "آخر هفته بعد", "آخر هفته بعد"],
    ];
    const party = this.fa(s.adults) + " بزرگسال" + (s.kids ? " و " + this.fa(s.kids) + " کودک" : "");
    const ids = this.visible(res, T);
    const toggleCmp = (id) => () => this.setState({ cmp: s.cmp.indexOf(id) >= 0 ? s.cmp.filter((x) => x !== id) : s.cmp.length < 3 ? s.cmp.concat([id]) : s.cmp });
    const mk = (id) => {
      const r = res[id],
        t = r.t,
        best = r.elig[0],
        onCmp = s.cmp.indexOf(id) >= 0;
      const badge = r.blocked ? "" : best.vs >= 8 ? this.fa(best.vs) + "٪ زیر میانگین" : t.r >= 4.6 ? "محبوب مسافران" : best.fair === "good" ? "قیمت خوب" : "";
      const warns = best ? best.flags.filter((f) => f.tone !== "neutral").length : 0;
      return {
        title: t.t,
        sym: t.sym,
        photo: phOf(id, 0),
        pos: phPos(id),
        hasPhoto: hasPh(id),
        hasBadge: !!badge,
        badge,
        rating: this.fa(t.r.toFixed(1).replace(".", "٫")),
        line2: r.blocked ? t.minAge : this.m(best.total) + " · " + this.fa(t.days) + " روز",
        line3: diffMap[t.d] + " · " + this.fa(r.elig.length || r.offers.length) + " آژانس" + (warns ? " · " + this.fa(warns) + " هشدار" : ""),
        blocked: r.blocked,
        blockedText: "مناسب کودک نیست",
        heartFill: s.saved[id] ? "#fff" : "none",
        cmpOn: onCmp,
        cmpLabel: onCmp ? "در مقایسه" : "مقایسه",
        cmpIcon: onCmp ? "#i-check" : "#i-compare",
        open: open(id),
        save: () => this.setState({ saved: { ...s.saved, [id]: !s.saved[id] } }),
        toggleCompare: toggleCmp(id),
      };
    };
    const scroll = (dir) => (e) => {
      const row = e.currentTarget.closest("section").querySelector(".carousel");
      if (row) row.scrollBy({ left: dir * 460, behavior: "smooth" });
    };
    const sec = (title, list) => (list.length ? { title, prev: scroll(1), next: scroll(-1), cards: list.map(mk) } : null);
    const byPrice = (x, y) => res[x].blocked - res[y].blocked || res[x].min - res[y].min;
    const sections =
      s.vibe === "all"
        ? [
            sec(
              "پیشنهاد این آخر هفته",
              ids.slice().sort((x, y) => res[y].t.r - res[x].t.r),
            ),
            sec("ارزان‌ترین‌ها", ids.slice().sort(byPrice).slice(0, 4)),
            sec(
              "آسان و آرام",
              ids.filter((id) => T[id].d <= 2),
            ),
            sec(
              "برای ماجراجوها",
              ids.filter((id) => T[id].d >= 3),
            ),
          ].filter(Boolean)
        : [sec(V[s.vibe][0], ids.slice().sort(byPrice))].filter(Boolean);
    const vibes = [
      ["all", "همه", "#i-grid"],
      ["summit", "صعود", "#i-mount"],
      ["hike", "پیاده‌روی", "#i-trail"],
      ["desert", "کویر", "#i-sun"],
      ["chill", "آرامش", "#i-wave"],
      ["forest", "جنگل", "#i-tree"],
    ].map((v) => ({ label: v[1], icon: v[2], on: s.vibe === v[0], pick: set({ vibe: v[0] }) }));
    const opt = (arr, key) => arr.map((o) => ({ label: o[1], on: s[key] === o[0], pick: set({ [key]: o[0] }) }));
    const diffs = opt(
      [
        ["all", "همه"],
        ["easy", "آسان"],
        ["mid", "متوسط"],
        ["hard", "سخت"],
      ],
      "diff",
    );
    const durs = opt(
      [
        ["all", "همه"],
        [1, "یک روز"],
        [2, "دو روز"],
      ],
      "days",
    );
    const toggles = [
      ["early", "بدون حرکت قبل از ۶", "#i-clock"],
      ["top", "امتیاز ۴٫۵ و بالاتر", "#i-star"],
      ["ins", "با بیمه", "#i-shield"],
    ].map((f) => ({ label: f[1], icon: f[2], on: s[f[0]], pick: set({ [f[0]]: !s[f[0]] }) }));
    const t = T[s.tour],
      r = res[s.tour];

    const sel = r.elig.find((o) => o.ag === s.sel) || r.elig[0];
    const crops = ["0 0 200 150", "200 0 200 150", "0 150 200 150", "200 150 200 150"];
    const mx = Math.max(...r.elig.map((o) => o.total), 1),
      mn = Math.min(...r.elig.map((o) => o.total), 1e12);
    const bestScore = (o) =>
      0.28 * ((mx - o.total) / (mx - mn || 1)) +
      0.32 * (o.sat / 100) +
      0.2 * (o.A[2] / 100) +
      0.15 * (o.ontime / 100) +
      0.05 * Math.min(o.trips / 60, 1) -
      0.08 * o.flags.filter((f) => f.tone === "warning").length -
      0.15 * o.flags.filter((f) => f.tone === "danger").length;
    const trustScore = (o) => 0.6 * (o.sat / 100) + 0.4 * Math.min(o.trips / 60, 1);
    const pickMax = (fn) => r.elig.reduce((b, o) => (!b || fn(o) > fn(b) ? o : b), null);
    const topBest = pickMax(bestScore),
      topTrust = pickMax(trustScore),
      topCheap = r.elig[0];
    const vsTxt = (o) => (o.vs > 0 ? this.fa(o.vs) + "٪ ارزان‌تر از میانگین" : o.vs < 0 ? this.fa(-o.vs) + "٪ گران‌تر از میانگین" : "نزدیک به میانگین");
    const vsCol = (o) => (o.vs > 2 ? "#1E6B3E" : o.vs < -2 ? "#B3201A" : "#222");
    const kpisOf = (o) => [
      { label: "قیمت نسبت به میانگین", value: vsTxt(o), c: vsCol(o), pct: Math.max(8, Math.min(100, 50 + o.vs * 2.5)) + "%", bar: o.vs >= 0 ? "#2E9E5B" : "#E5484D" },
      { label: "رضایت مسافران", value: this.fa(o.sat) + "٪", c: "#222", pct: o.sat + "%", bar: "#222" },
      { label: "سفر مشابه قبلی", value: this.fa(o.trips) + " سفر", c: "#222", pct: Math.min(100, Math.round((o.trips / 60) * 100)) + "%", bar: "#222" },
      { label: "سر وقت بودن", value: this.fa(o.ontime) + "٪", c: "#222", pct: o.ontime + "%", bar: "#222" },
    ];
    const orderedOffers = r.elig.slice().sort((x, y) => (s.agSort === "cheap" ? x.total - y.total : s.agSort === "trust" ? trustScore(y) - trustScore(x) : bestScore(y) - bestScore(x)));
    const trustPts = (o) => Math.round(100 * ((0.5 * o.sat) / 100 + 0.25 * Math.min(o.trips / 60, 1) + (0.25 * o.A[2]) / 100));
    const MEN = {
      blue: [
        ["راهنمای باتجربه", 1],
        ["برنامه منظم", 1],
      ],
      sand: [
        ["اقامتگاه تمیز", 1],
        ["غذای خوب", 1],
        ["برگشت دیر", 0],
      ],
      green: [
        ["قیمت مناسب", 1],
        ["دیر رسیدن", 0],
        ["غذا کم", 0],
      ],
      rose: [
        ["گروه خوب", 1],
        ["برنامه فشرده", 0],
      ],
    };
    const deltaOf = (o) =>
      o.vs > 2
        ? { text: this.fa(o.vs) + "٪ ارزان‌تر از میانگین", bg: "#E9F6EE", fg: "#1E6B3E" }
        : o.vs < -2
          ? { text: this.fa(-o.vs) + "٪ گران‌تر از میانگین", bg: "#FDECEA", fg: "#B3201A" }
          : { text: "نزدیک میانگین", bg: "#F2F2F2", fg: "#444" };
    const cancelLbl = (o) => (o.tr === "soft" ? "کنسلی آسان" : o.tr === "hard" ? "کنسلی سخت" : "کنسلی نامشخص");
    const ringC = 2 * Math.PI * 22;
    const dOffers = orderedOffers.map((o, i) => {
      const on = sel && sel.ag === o.ag;
      const fl = o.flags.filter((f) => f.tone !== "neutral")[0];
      const tags = [];
      if (o === topBest) tags.push({ text: "بهترین انتخاب", bg: "#17181A", fg: "#fff" });
      if (o === topCheap && o !== topBest) tags.push({ text: "ارزان‌ترین", bg: "#E9F6EE", fg: "#1E6B3E" });
      if (o === topTrust && o !== topBest) tags.push({ text: "مطمئن‌ترین", bg: "#E8F1FF", fg: "#1A56A6" });
      const sc = trustPts(o),
        dl = deltaOf(o),
        n10s = Math.round(o.sat / 10),
        n10t = Math.round(o.ontime / 10);
      const okC = (ok, icon, text) => ({ bg: ok ? "#F2F2F2" : "#FFF4E5", fg: ok ? "#1E6B3E" : "#B45309", icon: ok ? "#i-check" : "#i-warn", text });
      const checks = [okC(o.A[2] >= 80, 0, o.A[2] >= 80 ? "مجوز و ای‌نماد تأیید شده" : "اطلاعات ناقص‌تر"), okC(!!o.ins, 0, o.ins ? "بیمه دارد" : "بدون بیمه"), okC(o.tr === "soft", 0, cancelLbl(o))];
      const men = (MEN[o.ag] || []).map((m) => ({ text: m[0], bg: m[1] ? "#EEF6F0" : "#FDECEA", fg: m[1] ? "#1E6B3E" : "#B3201A" }));
      const cr = ["0 0 200 150", "200 0 200 150", "0 150 200 150", "200 150 200 150"][i % 4];
      const tfs = [
        ["scale(1.9)", "15% 30%"],
        ["scale(1.9)", "85% 30%"],
        ["scale(1.9)", "15% 85%"],
        ["scale(1.9)", "85% 85%"],
      ][i % 4];
      return {
        crop: cr,
        photo: phOf(s.tour, 0),
        tf: tfs[0],
        to: tfs[1],
        border: on ? "#222" : "#EBEBEB",
        shadow: on ? "0 0 0 1px #222" : "none",
        agency: o.A[0],
        rating: this.fa(o.A[1].toFixed(1).replace(".", "٫")),
        years: this.fa(o.years) + " سال سابقه",
        repeat: this.fa(o.repeat) + "٪ مسافران تکراری",
        tags,
        score: this.fa(sc),
        ring: ((ringC * sc) / 100).toFixed(1) + " " + ringC.toFixed(1),
        ringC: sc >= 75 ? "#2E9E5B" : sc >= 60 ? "#E5A12B" : "#E5484D",
        satOf10: this.fa(n10s),
        satDots: Array.from({ length: 10 }, (_, k) => ({ c: k < n10s ? "#17181A" : "#E3E3E3" })),
        reviewsN: this.fa(Math.max(4, Math.round(o.trips * 0.6))),
        tripsN: this.fa(o.trips) + " سفر",
        tripsPct: Math.min(100, Math.round((o.trips / 60) * 100)) + "%",
        ontimeOf10: this.fa(n10t),
        ontimeDots: Array.from({ length: 10 }, (_, k) => ({ c: k < n10t ? "#2E9E5B" : "#F0B4B1" })),
        checks,
        mentions: men,
        delta: dl.text,
        deltaBg: dl.bg,
        deltaFg: dl.fg,
        time: "حرکت " + this.fa(o.time),
        spots: this.fa(o.spots) + " جای خالی",
        hasFlag: !!fl,
        flag: fl ? fl.text : "",
        price: this.m(o.total),
        on,
        pick: set({ sel: o.ag }),
        pickLabel: on ? "انتخاب شده" : "انتخاب",
      };
    });
    const recO = topBest;
    const pickTile = (label, icon, o, big, sub, dark) => ({
      label,
      icon,
      name: o ? o.A[0] : "",
      big,
      sub,
      bg: dark ? "#17181A" : "#F5F5F5",
      fg: dark ? "#fff" : "#17181A",
      pick: o ? set({ sel: o.ag }) : () => {},
    });
    const picks = r.elig.length
      ? [
          pickTile("بهترین انتخاب", "#i-check", topBest, this.fa(trustPts(topBest)) + " از ۱۰۰", vsTxt(topBest) + " · " + this.fa(topBest.sat) + "٪ راضی", true),
          pickTile("ارزان‌ترین", "#i-star", topCheap, this.m(topCheap.total), vsTxt(topCheap) + " · " + this.fa(topCheap.sat) + "٪ راضی", false),
          pickTile("مطمئن‌ترین", "#i-shield", topTrust, this.fa(topTrust.sat) + "٪ راضی", this.fa(topTrust.trips) + " سفر مشابه قبلی · " + this.fa(topTrust.ontime) + "٪ سر وقت", false),
        ]
      : [];
    const recPoints = [];
    const span = mx - mn || 1,
      posOf = (v) => (mx === mn ? 50 : 6 + ((v - mn) / span) * 88);
    const avgPos = posOf(r.avg).toFixed(1) + "%";
    const sortedByPrice = r.elig.slice().sort((x, y) => x.total - y.total);
    const priceDots = sortedByPrice.map((o, i) => ({
      pos: posOf(o.total).toFixed(1) + "%",
      c: o.A[3],
      title: o.A[0] + " " + this.m(o.total),
      label: o.A[0].split(" ").pop(),
      top: i % 2 ? "44px" : "-2px",
    }));
    const selKpis = sel
      ? [
          { label: "قیمت نسبت به میانگین", value: vsTxt(sel), c: vsCol(sel) },
          { label: "رضایت مسافران", value: this.fa(sel.sat) + "٪", c: "#222" },
          { label: "سفر مشابه قبلی", value: this.fa(sel.trips) + " سفر", c: "#222" },
        ]
      : [];
    const agViews = [
      ["cards", "کارت‌ها"],
      ["table", "جدول مقایسه"],
    ].map((x) => ({ label: x[1], on: s.agView === x[0], pick: set({ agView: x[0] }) }));
    const agSorts = [
      ["best", "بهترین"],
      ["cheap", "ارزان‌ترین"],
      ["trust", "مطمئن‌ترین"],
    ].map((x) => ({ label: x[1], on: s.agSort === x[0], pick: set({ agSort: x[0] }) }));
    const cols = orderedOffers;
    const tblGrid = "grid-template-columns:130px repeat(" + Math.max(cols.length, 1) + ",minmax(0,1fr))";
    const tblHead = cols.map((o) => ({
      name: o.A[0].replace("آژانس نمونه ", "آژانس "),
      c: o.A[3],
      tag: o === topBest ? "بهترین انتخاب" : o === topCheap ? "ارزان‌ترین" : o === topTrust ? "مطمئن‌ترین" : " ",
      on: sel && sel.ag === o.ag,
      pick: set({ sel: o.ag }),
      pickLabel: sel && sel.ag === o.ag ? "انتخاب شده" : "انتخاب",
    }));
    const trow = (label, get, fmt, dir) => {
      const vals = cols.map(get);
      const best = dir === "hi" ? Math.max(...vals) : dir === "lo" ? Math.min(...vals) : null;
      return {
        label,
        cells: vals.map((v) => {
          const isBest = dir && cols.length > 1 && v === best;
          return { text: fmt(v), bg: isBest ? "#E9F6EE" : "#fff", fw: isBest ? 600 : 400, fg: isBest ? "#1E6B3E" : "#222" };
        }),
      };
    };
    const yn = (label, get, txt) => ({
      label,
      cells: cols.map((o) => {
        const ok = get(o);
        return { text: txt(o), bg: ok ? "#E9F6EE" : "#FFF4E5", fw: 500, fg: ok ? "#1E6B3E" : "#B45309" };
      }),
    });
    const tblRows = cols.length
      ? [
          trow(
            "قیمت کل",
            (o) => o.total,
            (v) => this.m(v),
            "lo",
          ),
          trow(
            "نسبت به میانگین",
            (o) => o.vs,
            (v) => (v > 0 ? this.fa(v) + "٪ ارزان‌تر" : v < 0 ? this.fa(-v) + "٪ گران‌تر" : "میانگین"),
            "hi",
          ),
          trow(
            "امتیاز اعتماد",
            (o) => trustPts(o),
            (v) => this.fa(v) + " از ۱۰۰",
            "hi",
          ),
          trow(
            "رضایت مسافران",
            (o) => o.sat,
            (v) => this.fa(v) + "٪",
            "hi",
          ),
          trow(
            "سفر مشابه قبلی",
            (o) => o.trips,
            (v) => this.fa(v) + " سفر",
            "hi",
          ),
          trow(
            "سر وقت بودن",
            (o) => o.ontime,
            (v) => this.fa(v) + "٪",
            "hi",
          ),
          trow(
            "مسافران تکراری",
            (o) => o.repeat,
            (v) => this.fa(v) + "٪",
            "hi",
          ),
          trow(
            "شفافیت آژانس",
            (o) => o.A[2],
            (v) => this.fa(v) + " از ۱۰۰",
            "hi",
          ),
          yn(
            "بیمه",
            (o) => !!o.ins,
            (o) => (o.ins ? "دارد" : "ندارد"),
          ),
          yn(
            "کنسلی",
            (o) => o.tr === "soft",
            (o) => cancelLbl(o),
          ),
          { label: "ساعت حرکت", cells: cols.map((o) => ({ text: this.fa(o.time), bg: o.h < 6 ? "#FFF4E5" : "#fff", fw: o.h < 6 ? 500 : 400, fg: o.h < 6 ? "#B45309" : "#222" })) },
        ]
      : [];
    const dGal = (() => {
      const p1 = phOf(s.tour, 0),
        p2 = phOf(s.tour, 1);
      const crop = (src, o) => ({ src, tf: "scale(1.9)", o });
      return {
        g1: { src: p1, pos: phPos(s.tour) },
        g2: crop(p1, "12% 25%"),
        g3: p2 === p1 ? crop(p1, "88% 25%") : { src: p2, tf: "scale(1)", o: "50% 50%" },
        g4: crop(p1, "15% 88%"),
        g5: crop(p1, "90% 85%"),
      };
    })();
    const el = t.el;
    const pts = el.map((v, i) => [Math.round((i / (el.length - 1)) * 300), Math.round(85 - v * 0.8)]);
    const line = "M" + pts.map((p) => p.join(" ")).join(" L");
    const area = line + " L300 90 L0 90Z";
    const revs = t.rv.map((x) => ({ name: x[0], n: x[1], agency: AG[x[2]][0], c: AG[x[2]][3], initial: x[0][0], v: !!x[3], text: x[4] }));
    const shown = revs.filter((x) => !s.onlyVerified || x.v).map((x) => ({ ...x, stars: "★".repeat(x.n) + "☆".repeat(5 - x.n), badge: x.v ? "سفر تأیید شده" : "بدون مدرک" }));
    const highlights = [
      { icon: "#i-bus", fg: "#222", title: this.fa(t.drive) + " ساعت تا مقصد", text: "حرکت از تهران " + (sel ? this.fa(sel.time) : "") },
      { icon: "#i-users", fg: "#222", title: "گروه " + t.grp, text: "راهنمای آژانس همراه گروه است." },
    ].concat(t.g.slice(0, 3).map((g) => ({ icon: "#" + g[0], fg: g[3] ? "#B45309" : "#222", title: g[1], text: g[2] })));
    const inc = sel
      ? [
          ["#i-shield", sel.ins ? "بیمه حوادث" : "بیمه ندارد", sel.ins],
          ["#i-meal", sel.meals ? this.fa(sel.meals) + " وعده غذا" : "غذا همراه خودتان", sel.meals > 0],
          ["#i-tent", sel.lodge, sel.lodge !== "بدون اقامت"],
          ["#i-bus", "رفت و برگشت از تهران", true],
          ["#i-users", "راهنمای گروه", true],
          ["#i-clock", "حرکت " + this.fa(sel.time), true],
        ]
      : [];
    const dIncludes = inc.map((x) => ({ icon: x[0], text: x[1], op: x[2] ? 1 : 0.5, deco: x[2] ? "none" : "line-through" }));
    const q = t.r,
      p5 = Math.min(85, Math.round((q - 3) * 45)),
      p4 = Math.round((100 - p5) * 0.55),
      p3 = Math.round((100 - p5 - p4) * 0.5),
      p2 = Math.round((100 - p5 - p4 - p3) * 0.5),
      p1 = 100 - p5 - p4 - p3 - p2;
    const dDist = [p5, p4, p3, p2, p1].map((v, i) => ({ n: this.fa(5 - i), pct: v + "%" }));
    const catDef = [
      ["راهنما", 0.1, "#i-users"],
      ["برنامه طبق آگهی", 0, "#i-check"],
      ["ارزش پول", -0.1, "#i-star"],
      ["ایمنی", 0.1, "#i-shield"],
      ["غذا و اقامت", -0.2, "#i-meal"],
      ["ساعت‌شناسی", -0.1, "#i-clock"],
    ];
    const dCats = catDef.map((c) => ({
      name: c[0],
      icon: c[2],
      score: this.fa(
        Math.min(5, q + c[1])
          .toFixed(1)
          .replace(".", "٫"),
      ),
    }));
    const dMentions = [
      ["منظره", 0.55],
      ["راهنما", 0.45],
      ["غذا", 0.3],
      ["ارزش پول", 0.25],
      ["ساعت حرکت", 0.12],
    ].map((x) => ({ label: x[0], n: this.fa(Math.round(t.rc * x[1])) }));
    const cancelTxt = { soft: "کنسلی ملایم", hard: "کنسلی سخت", unk: "شرایط کنسلی نامشخص" };
    const cmpIds = s.cmp.filter((id) => res[id]);
    const cmpHead = cmpIds.map((id) => ({
      title: res[id].t.t,
      sym: res[id].t.sym,
      photo: phOf(id, 0),
      hasPhoto: hasPh(id),
      open: open(id),
      remove: () => this.setState({ cmp: s.cmp.filter((x) => x !== id) }),
    }));
    const rowOf = (label, icon, vals, pctF, bestF) => {
      const best = bestF(vals);
      return { label, icon, cells: vals.map((v, i) => ({ text: v.text, pct: Math.round(pctF(v, vals)) + "%", best: cmpIds.length > 1 && i === best })) };
    };
    const cmpRows = cmpIds.length
      ? [
          rowOf(
            "قیمت برای جمع شما",
            "#i-pin",
            cmpIds.map((id) => ({ n: res[id].blocked ? 1e12 : res[id].min, text: res[id].blocked ? "مناسب کودک نیست" : this.m(res[id].min) })),
            (v, a2) => (v.n >= 1e12 ? 0 : 100 - (v.n / Math.max(...a2.filter((x) => x.n < 1e12).map((x) => x.n))) * 60),
            (a2) => a2.reduce((b, v, i) => (v.n < a2[b].n ? i : b), 0),
          ),
          rowOf(
            "سختی",
            "#i-mount",
            cmpIds.map((id) => ({ n: T[id].d, text: diffMap[T[id].d] })),
            (v) => v.n * 20,
            (a2) => a2.reduce((b, v, i) => (v.n < a2[b].n ? i : b), 0),
          ),
          rowOf(
            "مدت",
            "#i-clock",
            cmpIds.map((id) => ({ n: T[id].days, text: this.fa(T[id].days) + " روز" })),
            (v) => v.n * 40,
            () => 0,
          ),
          rowOf(
            "راه از تهران",
            "#i-bus",
            cmpIds.map((id) => ({ n: T[id].drive, text: this.fa(T[id].drive) + " ساعت" })),
            (v) => v.n * 15,
            (a2) => a2.reduce((b, v, i) => (v.n < a2[b].n ? i : b), 0),
          ),
          rowOf(
            "امتیاز مسافران",
            "#i-star",
            cmpIds.map((id) => ({ n: T[id].r, text: this.fa(T[id].r.toFixed(1).replace(".", "٫")) + " (" + this.fa(T[id].rc) + ")" })),
            (v) => v.n * 20,
            (a2) => a2.reduce((b, v, i) => (v.n > a2[b].n ? i : b), 0),
          ),
          rowOf(
            "رضایت مسافران آژانس برتر",
            "#i-check",
            cmpIds.map((id) => ({ n: res[id].elig[0] ? res[id].elig[0].sat : 0, text: res[id].elig[0] ? this.fa(res[id].elig[0].sat) + "٪" : "—" })),
            (v) => v.n,
            (a2) => a2.reduce((b, v, i) => (v.n > a2[b].n ? i : b), 0),
          ),
          rowOf(
            "اعتماد به آژانس",
            "#i-shield",
            cmpIds.map((id) => ({ n: res[id].trust, text: this.fa(res[id].trust) + " از ۱۰۰" })),
            (v) => v.n,
            (a2) => a2.reduce((b, v, i) => (v.n > a2[b].n ? i : b), 0),
          ),
          rowOf(
            "هشدارها",
            "#i-warn",
            cmpIds.map((id) => ({ n: res[id].elig[0] ? res[id].elig[0].flags.length : 9, text: res[id].elig[0] ? this.fa(res[id].elig[0].flags.length) + " مورد" : "—" })),
            (v) => Math.min(100, v.n * 25),
            (a2) => a2.reduce((b, v, i) => (v.n < a2[b].n ? i : b), 0),
          ),
        ]
      : [];
    return {
      isHome: s.screen === "home",
      notHome: s.screen !== "home",
      isTour: s.screen === "tour",
      isCompare: s.screen === "compare",
      goHome: set({ screen: "home" }),
      noop: () => {},
      partyLabel: party,
      partyOpen: s.partyOpen,
      togglePartyMenu: set({ partyOpen: !s.partyOpen, menu: "" }),
      toggleFrom: set({ menu: s.menu === "from" ? "" : "from", partyOpen: false }),
      toggleWhen: set({ menu: s.menu === "when" ? "" : "when", partyOpen: false }),
      fromOpen: s.menu === "from",
      whenOpen: s.menu === "when",
      anyMenu: s.menu !== "" || s.partyOpen,
      closeMenus: set({ menu: "", partyOpen: false }),
      fromLabel: s.from,
      whenLabel: WH[s.when][0],
      fromOptions: [
        ["تهران", ""],
        ["کرج", "به‌زودی"],
        ["اصفهان", "به‌زودی"],
        ["شیراز", "به‌زودی"],
      ].map((c) => ({ label: c[0], note: c[1], op: c[1] ? 0.45 : 1, bg: s.from === c[0] ? "#F2F2F2" : "#fff", pick: c[1] ? () => {} : set({ from: c[0], menu: "" }) })),
      whenOptions: WH.map((w, i) => ({ label: w[2], note: w[0], bg: s.when === i ? "#F2F2F2" : "#fff", pick: set({ when: i, menu: "" }) })),
      doSearch: () => {
        this.setState({ menu: "", partyOpen: false });
        const el2 = typeof document !== "undefined" && document.getElementById("res-top");
        if (el2 && el2.scrollIntoView) el2.scrollIntoView({ behavior: "smooth", block: "start" });
      },
      adultsFa: this.fa(s.adults),
      kidsFa: this.fa(s.kids),
      adultsUp: set({ adults: Math.min(6, s.adults + 1) }),
      adultsDown: set({ adults: Math.max(1, s.adults - 1) }),
      kidsUp: set({ kids: Math.min(4, s.kids + 1) }),
      kidsDown: set({ kids: Math.max(0, s.kids - 1) }),
      vibes,
      diffs,
      durs,
      toggles,
      sections,
      noCards: ids.length === 0,
      filtersOpen: s.filtersOpen,
      toggleFilters: set({ filtersOpen: !s.filtersOpen }),
      resetFilters: set({ vibe: "all", diff: "all", days: "all", early: false, top: false, ins: false }),
      countLabel: this.fa(ids.length) + " سفر برای " + WH[s.when][3],
      dTitle: t.t,
      dSym: t.sym,
      hasPhoto: hasPh(s.tour),
      dGal,
      offerCount: this.fa(r.elig.length),
      agViews,
      agCards: s.agView === "cards",
      agTable: s.agView === "table",
      picks,
      avgPrice: this.m(r.avg),
      avgPos,
      minPrice: this.m(mn),
      maxPrice: this.m(mx),
      priceDots,
      tblGrid,
      tblHead,
      tblRows,
      dPlace: t.pl,
      dVibeLabel: V[t.v][0],
      dDays: this.fa(t.days) + " روز",
      dDiff: diffMap[t.d],
      dGroup: t.grp,
      dDots: dots(t.d),
      dDrive: this.fa(t.drive) + " ساعت",
      dRating: this.fa(t.r.toFixed(1).replace(".", "٫")),
      dReviews: this.fa(t.rc),
      dHeartFill: s.saved[s.tour] ? "#E5484D" : "none",
      dSave: () => this.setState({ saved: { ...s.saved, [s.tour]: !s.saved[s.tour] } }),
      dHighlights: highlights,
      dTimeline: t.tl.map((x) => ({ time: this.fa(x[0]), label: x[1] })),
      dElevLine: line,
      dElevArea: area,
      dElevGain: t.gain,
      dOffers,
      agSorts,
      hasRec: !!recO,
      recName: recO ? recO.A[0] : "",
      recPoints,
      selKpis,
      dIncludes,
      dDist,
      dCats,
      dMentions,
      dReviews2: shown,
      onlyVerified: s.onlyVerified,
      allReviews: !s.onlyVerified,
      showVerified: set({ onlyVerified: true }),
      showAll: set({ onlyVerified: false }),
      selPrice: sel ? this.m(sel.total) : "—",
      ctaLabel: sel ? "رفتن به سایت آژانس" : "مناسب جمع شما نیست",
      selCancel: sel ? cancelTxt[sel.tr] : "مناسب کودک نیست",
      dFrom: s.when ? (t.days === 1 ? "جمعه ۴ دی" : "پنجشنبه ۳ دی") : (t.days === 1 ? "جمعه ۲۷ آذر" : "پنجشنبه ۲۶ آذر"),
      dTo: s.when ? "جمعه ۴ دی" : "جمعه ۲۷ آذر",
      dSpots: sel ? this.fa(sel.spots) + " جای خالی" : "",
      dCmpOn: s.cmp.indexOf(s.tour) >= 0,
      dCmpLabel: s.cmp.indexOf(s.tour) >= 0 ? "در مقایسه" : "افزودن به مقایسه",
      dCompare: toggleCmp(s.tour),
      cmpCols: "repeat(" + Math.max(1, cmpIds.length) + ",minmax(0,1fr))",
      cmpHead,
      cmpRows,
      showTray: s.cmp.length > 0 && s.screen !== "compare",
      trayItems: s.cmp.map((id) => ({ sym: T[id].sym, photo: phOf(id, 0), hasPhoto: hasPh(id) })),
      trayLabel: this.fa(s.cmp.length) + " سفر برای مقایسه" + (s.cmp.length < 2 ? " (یکی دیگر اضافه کنید)" : ""),
      openCompare: set({ screen: "compare" }),
      clearCompare: set({ cmp: [] }),
    };
  }
}
