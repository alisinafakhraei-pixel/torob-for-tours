"use client";
import { Fragment, useMemo, useState } from "react";
import { Logic } from "@/lib/logic";

/** Turns "grid-template-columns:130px 1fr" into a React style object. */
function cssObj(s: string): React.CSSProperties {
  const o: Record<string, string> = {};
  s.split(";").forEach((d) => {
    const i = d.indexOf(":");
    if (i < 0) return;
    const k = d
      .slice(0, i)
      .trim()
      .replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    o[k] = d.slice(i + 1).trim();
  });
  return o as React.CSSProperties;
}
const hideImg = (e: React.SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.style.display = "none";
};

export default function App() {
  const logic = useMemo(() => new Logic(), []);
  const [state, setState] = useState<any>(logic.state);
  logic.state = state;
  logic.setState = (p: any) => setState((prev: any) => ({ ...prev, ...p }));
  const $: any = logic.renderVals();
  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="i-clock" viewBox="0 0 16 16">
            <circle cx="8" cy="8" r="5.5" />
            <path d="M8 5v3.2l2 1.3" />
          </symbol>
          <symbol id="i-users" viewBox="0 0 16 16">
            <circle cx="6" cy="6" r="2.2" />
            <path d="M2 13c.5-2 2-3 4-3s3.5 1 4 3" />
            <circle cx="11.5" cy="5.5" r="1.8" />
            <path d="M11.5 9.5c1.5.2 2.5 1 3 2.5" />
          </symbol>
          <symbol id="i-bus" viewBox="0 0 16 16">
            <rect x="3" y="2.5" width="10" height="9" rx="2" />
            <path d="M3 7.5h10" />
            <circle cx="5.5" cy="13.3" r=".8" />
            <circle cx="10.5" cy="13.3" r=".8" />
          </symbol>
          <symbol id="i-tent" viewBox="0 0 16 16">
            <path d="M1.5 13.5 8 3l6.5 10.5z" />
            <path d="M8 13.5l-2-4" />
          </symbol>
          <symbol id="i-meal" viewBox="0 0 16 16">
            <path d="M5 2v5a1.5 1.5 0 0 0 3 0V2M6.5 2v12M11.5 14V2c-1.5 1-2 3-2 5s.5 3 2 3" />
          </symbol>
          <symbol id="i-shield" viewBox="0 0 16 16">
            <path d="M8 2 13 4v4c0 3-2.2 5-5 6-2.8-1-5-3-5-6V4z" />
            <path d="M5.8 8l1.7 1.7L10.5 6.5" />
          </symbol>
          <symbol id="i-star" viewBox="0 0 16 16">
            <path d="M8 1.8l1.9 4 4.3.5-3.2 3 .9 4.3L8 11.4 4.1 13.6 5 9.3 1.8 6.3l4.3-.5z" fill="currentColor" stroke="none" />
          </symbol>
          <symbol id="i-heart" viewBox="0 0 16 16">
            <path d="M8 13.5S2.5 10 2.5 6.2A3 3 0 0 1 8 4.8a3 3 0 0 1 5.5 1.4C13.5 10 8 13.5 8 13.5z" />
          </symbol>
          <symbol id="i-filter" viewBox="0 0 16 16">
            <path d="M2.5 4.5h11M4.5 8h7M6.5 11.5h3" />
          </symbol>
          <symbol id="i-compare" viewBox="0 0 16 16">
            <rect x="2.5" y="3" width="4.5" height="10" rx="1" />
            <rect x="9" y="3" width="4.5" height="10" rx="1" />
          </symbol>
          <symbol id="i-pin" viewBox="0 0 16 16">
            <path d="M8 14s4.5-4 4.5-7.5a4.5 4.5 0 0 0-9 0C3.5 10 8 14 8 14z" />
            <circle cx="8" cy="6.5" r="1.5" />
          </symbol>
          <symbol id="i-mount" viewBox="0 0 16 16">
            <path d="M1.5 13 6 5l3 5 1.5-2.5L14.5 13z" />
          </symbol>
          <symbol id="i-check" viewBox="0 0 16 16">
            <path d="M3.5 8.25 6.5 11.25 12.5 5" />
          </symbol>
          <symbol id="i-x" viewBox="0 0 16 16">
            <path d="M4 4l8 8M12 4l-8 8" />
          </symbol>
          <symbol id="i-search" viewBox="0 0 16 16">
            <circle cx="7" cy="7" r="4.25" />
            <path d="M10.2 10.2 13.5 13.5" />
          </symbol>
          <symbol id="i-warn" viewBox="0 0 16 16">
            <path d="M8 2.5 14 13H2z" />
            <path d="M8 6.5v3M8 11.3h.01" />
          </symbol>
          <symbol id="i-sun" viewBox="0 0 16 16">
            <circle cx="8" cy="8" r="2.8" />
            <path d="M8 1.5v1.8M8 12.7v1.8M1.5 8h1.8M12.7 8h1.8M3.4 3.4l1.3 1.3M11.3 11.3l1.3 1.3M12.6 3.4l-1.3 1.3M4.7 11.3l-1.3 1.3" />
          </symbol>
          <symbol id="i-tree" viewBox="0 0 16 16">
            <path d="M8 2 12 8H4zM8 6l4.5 6h-9zM8 12v2.5" />
          </symbol>
          <symbol id="i-wave" viewBox="0 0 16 16">
            <path d="M1.5 10c2 0 2-2.5 4-2.5s2 2.5 4 2.5 2-2.5 4-2.5M1.5 13.5c2 0 2-2.5 4-2.5s2 2.5 4 2.5 2-2.5 4-2.5" />
          </symbol>
          <symbol id="i-grid" viewBox="0 0 16 16">
            <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" />
            <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" />
            <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" />
            <rect x="9" y="9" width="4.5" height="4.5" rx="1" />
          </symbol>
          <symbol id="sc-dam" viewBox="0 0 400 300">
            <defs>
              <linearGradient id="gd" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#F4B79A" />
                <stop offset="1" stopColor="#FCE8D5" />
              </linearGradient>
            </defs>
            <rect width="400" height="300" fill="url(#gd)" />
            <circle cx="310" cy="80" r="24" fill="#FFF3DE" />
            <path d="M50 300 200 50 350 300z" fill="#8C93A8" />
            <path d="M200 50 246 140 222 130 200 158 178 128 154 140z" fill="#fff" />
            <path d="M0 300V232L90 192 170 236 250 202 340 240 400 214V300z" fill="#5F6783" />
            <path d="M0 300V262L120 238 230 266 330 246 400 264V300z" fill="#3E4560" />
          </symbol>
          <symbol id="sc-ala" viewBox="0 0 400 300">
            <defs>
              <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#CFE3C8" />
                <stop offset="1" stopColor="#F3EBC9" />
              </linearGradient>
            </defs>
            <rect width="400" height="300" fill="url(#ga)" />
            <path d="M0 220 70 150 150 200 230 120 320 190 400 140V300H0z" fill="#9DB88A" />
            <path d="M120 210 150 110 175 120 190 90 215 120 240 112 262 210z" fill="#6E6A5A" />
            <path d="M150 112h20v14h-20zM196 92h18v16h-18z" fill="#58544A" />
            <path d="M0 300V246L100 230 200 252 300 232 400 250V300z" fill="#5E7D55" />
            <path d="M0 300V276L140 262 260 280 400 266V300z" fill="#3F5B3C" />
          </symbol>
          <symbol id="sc-des" viewBox="0 0 400 300">
            <defs>
              <linearGradient id="gs" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#3B3A63" />
                <stop offset=".55" stopColor="#E58A5B" />
                <stop offset="1" stopColor="#F6C27A" />
              </linearGradient>
            </defs>
            <rect width="400" height="300" fill="url(#gs)" />
            <circle cx="70" cy="40" r="1.6" fill="#fff" />
            <circle cx="150" cy="70" r="1.4" fill="#fff" />
            <circle cx="260" cy="36" r="1.8" fill="#fff" />
            <circle cx="330" cy="82" r="1.3" fill="#fff" />
            <circle cx="200" cy="170" r="30" fill="#FFD9A0" />
            <path d="M0 230C70 190 130 205 200 215S330 195 400 220V300H0z" fill="#C96A3F" />
            <path d="M0 270C90 235 160 262 240 250S350 235 400 258V300H0z" fill="#9C4A2E" />
            <path d="M270 262 300 224 330 262z" fill="#2E2A3A" />
            <path d="M300 224v-8" stroke="#2E2A3A" strokeWidth="2" />
          </symbol>
          <symbol id="sc-aba" viewBox="0 0 400 300">
            <defs>
              <linearGradient id="gb" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#BFD9F2" />
                <stop offset="1" stopColor="#EAF3FB" />
              </linearGradient>
            </defs>
            <rect width="400" height="300" fill="url(#gb)" />
            <path d="M0 230 90 110 160 190 250 80 340 200 400 150V300H0z" fill="#fff" />
            <path d="M250 80 290 142 262 130 250 152 232 124 214 136z" fill="#D5E4F3" />
            <path d="M0 300V250L120 220 240 256 400 224V300z" fill="#E4EEF8" />
            <g fill="#3F6B57">
              <path d="M60 270 76 230 92 270z" />
              <path d="M96 276 114 232 132 276z" />
              <path d="M300 272 316 234 332 272z" />
            </g>
          </symbol>
          <symbol id="sc-mas" viewBox="0 0 400 300">
            <defs>
              <linearGradient id="gm" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#D8E8DA" />
                <stop offset="1" stopColor="#B9D4BE" />
              </linearGradient>
            </defs>
            <rect width="400" height="300" fill="url(#gm)" />
            <path d="M0 120 120 60 260 100 400 50V300H0z" fill="#7FA886" />
            <g fill="#C98A5B">
              <rect x="90" y="190" width="80" height="34" />
              <rect x="120" y="156" width="80" height="34" />
              <rect x="150" y="122" width="80" height="34" />
              <rect x="180" y="88" width="80" height="34" />
            </g>
            <g fill="#8E5B3A">
              <path d="M90 190h80l-10-10H100z" />
              <path d="M120 156h80l-10-10h-60z" />
              <path d="M150 122h80l-10-10h-60z" />
              <path d="M180 88h80l-10-10h-60z" />
            </g>
            <g fill="#F6E7C8">
              <rect x="104" y="200" width="10" height="12" />
              <rect x="134" y="166" width="10" height="12" />
              <rect x="164" y="132" width="10" height="12" />
              <rect x="194" y="98" width="10" height="12" />
            </g>
            <path d="M0 300V250L140 236 260 256 400 240V300z" fill="#4F7A57" />
          </symbol>
          <symbol id="sc-for" viewBox="0 0 400 300">
            <defs>
              <linearGradient id="gf" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#DCEBE0" />
                <stop offset="1" stopColor="#9DC1A9" />
              </linearGradient>
            </defs>
            <rect width="400" height="300" fill="url(#gf)" />
            <circle cx="300" cy="70" r="40" fill="#F4F8E8" opacity=".8" />
            <g fill="#2F6A55">
              <rect x="40" y="60" width="12" height="240" />
              <rect x="120" y="30" width="16" height="270" />
              <rect x="230" y="50" width="12" height="250" />
              <rect x="330" y="20" width="18" height="280" />
            </g>
            <g fill="#4C8B70" opacity=".8">
              <path d="M20 130 46 70 72 130z" />
              <path d="M96 110 128 40 160 110z" />
              <path d="M206 120 236 60 266 120z" />
              <path d="M300 100 338 30 376 100z" />
            </g>
            <rect y="180" width="400" height="120" fill="#EEF5EF" opacity=".55" />
            <path d="M0 300V262L120 248 240 268 400 252V300z" fill="#1F4F40" />
          </symbol>
          <symbol id="i-trail" viewBox="0 0 16 16">
            <path d="M2.5 13.5c3 0 3-3 5.5-3s2.5-4 5.5-4" />
            <circle cx="12.5" cy="4" r="1.4" />
          </symbol>
          <symbol id="i-share" viewBox="0 0 16 16">
            <path d="M8 10V2.5M5 5l3-3 3 3M3.5 8.5v4a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-4" />
          </symbol>
          <symbol id="i-chev" viewBox="0 0 16 16">
            <path d="M10 3.5 5.5 8l4.5 4.5" />
          </symbol>
          <symbol id="i-chev-r" viewBox="0 0 16 16">
            <path d="M6 3.5 10.5 8 6 12.5" />
          </symbol>
        </defs>
      </svg>
      <div dir="rtl" className="tt">
        <header className="w" style={{ paddingTop: "16px" }}>
          <div className="row sp" style={{ height: "56px" }}>
            <button className="row" style={{ border: "0", background: "none", padding: "0", gap: "8px" }} onClick={$.goHome}>
              <svg className="ic" style={{ width: "30px", height: "30px", strokeWidth: "1.6" }}>
                <use href="#i-mount" />
              </svg>
              <span style={{ fontWeight: "600", fontSize: "22px", letterSpacing: "-.3px" }}>ترب تور</span>
            </button>
            {$.isHome && (
              <>
                <div className="row only-d" style={{ gap: "0", overflowX: "auto" }}>
                  {$.vibes.map((v, i0) => (
                    <Fragment key={i0}>
                      <button className="tab" aria-pressed={v.on} onClick={v.pick}>
                        <svg className="ic">
                          <use href={v.icon} />
                        </svg>
                        <span>{v.label}</span>
                      </button>
                    </Fragment>
                  ))}
                </div>
              </>
            )}
            {$.notHome && (
              <>
                <button
                  className="row only-d"
                  style={{ gap: "0", border: "1px solid #DDD", borderRadius: "999px", background: "#fff", boxShadow: "0 1px 2px rgba(0,0,0,.08)", height: "48px", padding: "0 8px 0 8px" }}
                  onClick={$.goHome}
                >
                  <span className="s b" style={{ padding: "0 16px", borderLeft: "1px solid var(--line)" }}>
                    تهران
                  </span>
                  <span className="s b" style={{ padding: "0 16px", borderLeft: "1px solid var(--line)" }}>
                    پنجشنبه تا جمعه
                  </span>
                  <span className="s m" style={{ padding: "0 16px" }}>
                    {$.partyLabel}
                  </span>
                  <span style={{ width: "32px", height: "32px", borderRadius: "50%", background: "var(--ink)", color: "#fff", display: "grid", placeItems: "center" }}>
                    <svg className="ic" style={{ width: "14px", height: "14px" }}>
                      <use href="#i-search" />
                    </svg>
                  </span>
                </button>
              </>
            )}
            <button className="round" style={{ width: "40px", height: "40px" }} aria-label="ذخیره‌شده‌ها">
              <svg className="ic">
                <use href="#i-heart" />
              </svg>
            </button>
          </div>
          {$.isHome && (
            <>
              <div className="row only-m" style={{ overflowX: "auto", gap: "0", marginTop: "8px" }}>
                {$.vibes.map((v, i0) => (
                  <Fragment key={i0}>
                    <button className="tab" aria-pressed={v.on} onClick={v.pick}>
                      <svg className="ic">
                        <use href={v.icon} />
                      </svg>
                      <span>{v.label}</span>
                    </button>
                  </Fragment>
                ))}
              </div>
            </>
          )}
        </header>
        {$.isHome && (
          <>
            <section className="w" style={{ paddingTop: "24px", paddingBottom: "8px" }}>
              {$.anyMenu && (
                <>
                  <div onClick={$.closeMenus} style={{ position: "fixed", inset: "0", zIndex: "5" }} />
                </>
              )}
              <div
                className="searchbar row"
                style={{
                  zIndex: "6",
                  gap: "0",
                  border: "1px solid #DDD",
                  borderRadius: "999px",
                  padding: "8px",
                  boxShadow: "0 3px 12px rgba(0,0,0,.1)",
                  background: "#fff",
                  maxWidth: "820px",
                  margin: "0 auto",
                  boxSizing: "border-box",
                  position: "relative",
                }}
              >
                <button
                  className="seg col"
                  style={{ flex: "1", padding: "6px 28px", border: "0", borderLeft: "1px solid var(--line)", background: "none", textAlign: "right", gap: "0", cursor: "pointer" }}
                  onClick={$.toggleFrom}
                  aria-expanded={$.fromOpen}
                >
                  <span className="s b">از کجا</span>
                  <span className="s m">{$.fromLabel}</span>
                </button>
                <button
                  className="seg col"
                  style={{ flex: "1.2", padding: "6px 28px", border: "0", borderLeft: "1px solid var(--line)", background: "none", textAlign: "right", gap: "0", cursor: "pointer" }}
                  onClick={$.toggleWhen}
                  aria-expanded={$.whenOpen}
                >
                  <span className="s b">کی</span>
                  <span className="s m">{$.whenLabel}</span>
                </button>
                <button
                  className="seg col"
                  style={{ flex: "1", padding: "6px 28px", border: "0", background: "none", textAlign: "right", gap: "0", cursor: "pointer" }}
                  onClick={$.togglePartyMenu}
                  aria-expanded={$.partyOpen}
                >
                  <span className="s b">چند نفر</span>
                  <span className="s m">{$.partyLabel}</span>
                </button>
                <button className="btn" style={{ width: "52px", height: "52px", padding: "0", borderRadius: "50%" }} aria-label="جستجو" onClick={$.doSearch}>
                  <svg className="ic" style={{ width: "18px", height: "18px" }}>
                    <use href="#i-search" />
                  </svg>
                </button>
                {$.fromOpen && (
                  <>
                    <div
                      className="col"
                      style={{
                        position: "absolute",
                        top: "76px",
                        right: "0",
                        zIndex: "10",
                        width: "300px",
                        gap: "6px",
                        padding: "16px",
                        borderRadius: "28px",
                        background: "#fff",
                        boxShadow: "0 8px 32px rgba(0,0,0,.18)",
                        boxSizing: "border-box",
                      }}
                    >
                      <span className="s m" style={{ padding: "0 8px" }}>
                        شهر شروع
                      </span>
                      {$.fromOptions.map((c, i0) => (
                        <Fragment key={i0}>
                          <button
                            className="row sp"
                            style={{ padding: "12px", borderRadius: "16px", border: "0", background: c.bg, font: "inherit", cursor: "pointer", opacity: c.op }}
                            onClick={c.pick}
                          >
                            <span className="b">{c.label}</span>
                            <span className="s m">{c.note}</span>
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </>
                )}
                {$.whenOpen && (
                  <>
                    <div
                      className="col"
                      style={{
                        position: "absolute",
                        top: "76px",
                        right: "28%",
                        zIndex: "10",
                        width: "340px",
                        gap: "6px",
                        padding: "16px",
                        borderRadius: "28px",
                        background: "#fff",
                        boxShadow: "0 8px 32px rgba(0,0,0,.18)",
                        boxSizing: "border-box",
                      }}
                    >
                      <span className="s m" style={{ padding: "0 8px" }}>
                        آخر هفته
                      </span>
                      {$.whenOptions.map((c, i0) => (
                        <Fragment key={i0}>
                          <button
                            className="col"
                            style={{ padding: "12px", borderRadius: "16px", border: "0", background: c.bg, font: "inherit", textAlign: "right", gap: "2px", cursor: "pointer" }}
                            onClick={c.pick}
                          >
                            <span className="b">{c.label}</span>
                            <span className="s m">{c.note}</span>
                          </button>
                        </Fragment>
                      ))}
                    </div>
                  </>
                )}
                {$.partyOpen && (
                  <>
                    <div
                      className="col"
                      style={{
                        position: "absolute",
                        top: "76px",
                        left: "0",
                        zIndex: "10",
                        width: "340px",
                        gap: "20px",
                        padding: "28px",
                        borderRadius: "32px",
                        background: "#fff",
                        boxShadow: "0 8px 32px rgba(0,0,0,.18)",
                        boxSizing: "border-box",
                      }}
                    >
                      <div className="row sp">
                        <span className="col">
                          <span className="b" style={{ fontSize: "16px" }}>
                            بزرگسال
                          </span>
                          <span className="s m">۱۳ سال و بالاتر</span>
                        </span>
                        <div className="row">
                          <button className="round" style={{ width: "36px", height: "36px" }} aria-label="کم" onClick={$.adultsDown}>
                            −
                          </button>
                          <span style={{ minWidth: "20px", textAlign: "center" }}>{$.adultsFa}</span>
                          <button className="round" style={{ width: "36px", height: "36px" }} aria-label="زیاد" onClick={$.adultsUp}>
                            +
                          </button>
                        </div>
                      </div>
                      <hr className="hr" />
                      <div className="row sp">
                        <span className="col">
                          <span className="b" style={{ fontSize: "16px" }}>
                            کودک
                          </span>
                          <span className="s m">۲ تا ۱۲ سال</span>
                        </span>
                        <div className="row">
                          <button className="round" style={{ width: "36px", height: "36px" }} aria-label="کم" onClick={$.kidsDown}>
                            −
                          </button>
                          <span style={{ minWidth: "20px", textAlign: "center" }}>{$.kidsFa}</span>
                          <button className="round" style={{ width: "36px", height: "36px" }} aria-label="زیاد" onClick={$.kidsUp}>
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </section>
            <section className="w" style={{ paddingTop: "28px" }}>
              <div id="res-top" className="row sp">
                <span className="s m">{$.countLabel}</span>
                <button className="pill" aria-pressed={$.filtersOpen} onClick={$.toggleFilters}>
                  <svg className="ic">
                    <use href="#i-filter" />
                  </svg>
                  فیلترها
                </button>
              </div>
              {$.filtersOpen && (
                <>
                  <div className="col" style={{ gap: "20px", padding: "24px 0 8px" }}>
                    <div className="row" style={{ flexWrap: "wrap", gap: "8px" }}>
                      <span className="s m" style={{ width: "72px" }}>
                        سختی
                      </span>
                      {$.diffs.map((f, i0) => (
                        <Fragment key={i0}>
                          <button className="pill" aria-pressed={f.on} onClick={f.pick}>
                            {f.label}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                    <div className="row" style={{ flexWrap: "wrap", gap: "8px" }}>
                      <span className="s m" style={{ width: "72px" }}>
                        مدت
                      </span>
                      {$.durs.map((f, i0) => (
                        <Fragment key={i0}>
                          <button className="pill" aria-pressed={f.on} onClick={f.pick}>
                            {f.label}
                          </button>
                        </Fragment>
                      ))}
                    </div>
                    <div className="row" style={{ flexWrap: "wrap", gap: "8px" }}>
                      <span className="s m" style={{ width: "72px" }}>
                        مهم برای من
                      </span>
                      {$.toggles.map((f, i0) => (
                        <Fragment key={i0}>
                          <button className="pill" aria-pressed={f.on} onClick={f.pick}>
                            <svg className="ic">
                              <use href={f.icon} />
                            </svg>
                            {f.label}
                          </button>
                        </Fragment>
                      ))}
                      <button className="link" onClick={$.resetFilters}>
                        پاک کردن
                      </button>
                    </div>
                  </div>
                </>
              )}
            </section>
            {$.sections.map((sec, i0) => (
              <Fragment key={i0}>
                <section className="w" style={{ paddingTop: "40px" }}>
                  <div className="row sp" style={{ marginBottom: "16px" }}>
                    <h2 style={{ fontSize: "22px", lineHeight: "30px" }}>{sec.title}</h2>
                    <div className="row only-d" style={{ gap: "8px" }}>
                      <button className="round" aria-label="قبلی" onClick={sec.prev}>
                        <svg className="ic">
                          <use href="#i-chev-r" />
                        </svg>
                      </button>
                      <button className="round" aria-label="بعدی" onClick={sec.next}>
                        <svg className="ic">
                          <use href="#i-chev" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="carousel">
                    {sec.cards.map((t, i1) => (
                      <Fragment key={i1}>
                        <article className="col" style={{ gap: "10px" }}>
                          <div style={{ position: "relative" }}>
                            <button className="img" aria-label={t.title} onClick={t.open}>
                              <svg className="sc" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
                                <use href={t.sym} width="400" height="300" />
                              </svg>
                              {t.hasPhoto && (
                                <>
                                  <img onError={hideImg} className="ph" src={t.photo} alt="" style={{ objectPosition: t.pos }} />
                                </>
                              )}
                            </button>
                            {t.hasBadge && (
                              <>
                                <span className="glass" style={{ top: "12px", right: "12px" }}>
                                  {t.badge}
                                </span>
                              </>
                            )}
                            <button className="heart" aria-label="ذخیره" onClick={t.save}>
                              <svg className="ic" style={{ width: "16px", height: "16px", fill: t.heartFill, stroke: "#fff" }}>
                                <use href="#i-heart" />
                              </svg>
                            </button>
                            <button className="glass" style={{ bottom: "12px", right: "12px", cursor: "pointer" }} aria-pressed={t.cmpOn} onClick={t.toggleCompare}>
                              <svg className="ic" style={{ width: "13px", height: "13px" }}>
                                <use href={t.cmpIcon} />
                              </svg>
                              {t.cmpLabel}
                            </button>
                            {t.blocked && (
                              <>
                                <span style={{ position: "absolute", inset: "0", background: "rgba(255,255,255,.74)", display: "grid", placeItems: "center", pointerEvents: "none" }}>
                                  <span className="glass" style={{ position: "static" }}>
                                    {t.blockedText}
                                  </span>
                                </span>
                              </>
                            )}
                          </div>
                          <div className="col" style={{ gap: "0" }}>
                            <div className="row sp" style={{ alignItems: "flex-start" }}>
                              <span className="b" style={{ fontSize: "15px" }}>
                                {t.title}
                              </span>
                              <span className="row s" style={{ gap: "4px", flex: "none" }}>
                                <svg className="ic" style={{ width: "12px", height: "12px" }}>
                                  <use href="#i-star" />
                                </svg>
                                {t.rating}
                              </span>
                            </div>
                            <span className="s m">{t.line2}</span>
                            <span className="s m">{t.line3}</span>
                          </div>
                        </article>
                      </Fragment>
                    ))}
                  </div>
                </section>
              </Fragment>
            ))}
            {$.noCards && (
              <>
                <section className="w col" style={{ alignItems: "center", gap: "12px", padding: "80px 0" }}>
                  <svg className="ic" style={{ width: "32px", height: "32px" }}>
                    <use href="#i-search" />
                  </svg>
                  <h2>سفری با این فیلترها نیست.</h2>
                  <button className="btn" onClick={$.resetFilters}>
                    پاک کردن فیلترها
                  </button>
                </section>
              </>
            )}
            <div style={{ height: "80px" }} />
          </>
        )}
        {$.isTour && (
          <>
            <section className="w" style={{ paddingTop: "16px" }}>
              <div className="row sp" style={{ marginBottom: "16px" }}>
                <h1 style={{ fontSize: "28px", lineHeight: "40px" }}>{$.dTitle}</h1>
                <div className="row" style={{ gap: "4px" }}>
                  <button className="link">
                    <svg className="ic">
                      <use href="#i-share" />
                    </svg>
                    اشتراک
                  </button>
                  <button className="link" onClick={$.dSave}>
                    <svg className="ic" style={{ fill: $.dHeartFill }}>
                      <use href="#i-heart" />
                    </svg>
                    ذخیره
                  </button>
                </div>
              </div>
              <div
                id="sec-photos"
                className="gal"
                style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: "210px 210px", gap: "8px", borderRadius: "20px", overflow: "hidden" }}
              >
                <div style={{ gridRow: "1/3", position: "relative", overflow: "hidden" }}>
                  <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", display: "block" }}>
                    <use href={$.dSym} width="400" height="300" />
                  </svg>
                  {$.hasPhoto && (
                    <>
                      <img onError={hideImg} className="ph" src={$.dGal.g1.src} alt="" style={{ objectPosition: $.dGal.g1.pos }} />
                    </>
                  )}
                </div>
                <div style={{ position: "relative", overflow: "hidden" }}>
                  <svg viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", display: "block" }}>
                    <use href={$.dSym} width="400" height="300" />
                  </svg>
                  {$.hasPhoto && (
                    <>
                      <img onError={hideImg} className="ph" src={$.dGal.g2.src} alt="" style={{ transform: $.dGal.g2.tf, transformOrigin: $.dGal.g2.o }} />
                    </>
                  )}
                </div>
                <div style={{ position: "relative", overflow: "hidden" }}>
                  <svg viewBox="200 0 200 150" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", display: "block" }}>
                    <use href={$.dSym} width="400" height="300" />
                  </svg>
                  {$.hasPhoto && (
                    <>
                      <img onError={hideImg} className="ph" src={$.dGal.g3.src} alt="" style={{ transform: $.dGal.g3.tf, transformOrigin: $.dGal.g3.o }} />
                    </>
                  )}
                </div>
                <div style={{ position: "relative", overflow: "hidden" }}>
                  <svg viewBox="0 150 200 150" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", display: "block" }}>
                    <use href={$.dSym} width="400" height="300" />
                  </svg>
                  {$.hasPhoto && (
                    <>
                      <img onError={hideImg} className="ph" src={$.dGal.g4.src} alt="" style={{ transform: $.dGal.g4.tf, transformOrigin: $.dGal.g4.o }} />
                    </>
                  )}
                </div>
                <div style={{ position: "relative", overflow: "hidden" }}>
                  <svg viewBox="200 150 200 150" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", display: "block" }}>
                    <use href={$.dSym} width="400" height="300" />
                  </svg>
                  {$.hasPhoto && (
                    <>
                      <img onError={hideImg} className="ph" src={$.dGal.g5.src} alt="" style={{ transform: $.dGal.g5.tf, transformOrigin: $.dGal.g5.o }} />
                    </>
                  )}
                  <span className="glass" style={{ bottom: "12px", left: "12px", zIndex: "2" }}>
                    <svg className="ic" style={{ width: "14px", height: "14px" }}>
                      <use href="#i-grid" />
                    </svg>
                    همه عکس‌ها
                  </span>
                </div>
              </div>
            </section>
            <div className="stk" style={{ marginTop: "24px" }}>
              <div className="w row sp" style={{ height: "80px" }}>
                <nav className="row only-d" style={{ gap: "24px" }}>
                  <a href="#sec-photos" style={{ color: "inherit", textDecoration: "none" }} className="s b">
                    عکس‌ها
                  </a>
                  <a href="#sec-plan" style={{ color: "inherit", textDecoration: "none" }} className="s b">
                    برنامه
                  </a>
                  <a href="#sec-agencies" style={{ color: "inherit", textDecoration: "none" }} className="s b">
                    آژانس‌ها
                  </a>
                  <a href="#sec-reviews" style={{ color: "inherit", textDecoration: "none" }} className="s b">
                    نظرها
                  </a>
                  <a href="#sec-route" style={{ color: "inherit", textDecoration: "none" }} className="s b">
                    مسیر
                  </a>
                </nav>
                <div className="row" style={{ gap: "20px", marginRight: "auto" }}>
                  <span className="col" style={{ gap: "0" }}>
                    <span style={{ fontSize: "17px" }} className="b">
                      {$.selPrice}
                    </span>
                    <span className="s m">
                      برای {$.partyLabel} · ★ {$.dRating} · {$.dReviews} نظر
                    </span>
                  </span>
                  <a href="#sec-agencies" className="btn" style={{ textDecoration: "none" }}>
                    انتخاب آژانس
                  </a>
                </div>
              </div>
            </div>
            <section className="w" style={{ paddingTop: "32px", paddingBottom: "64px" }}>
              <div className="dg" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 380px", gap: "80px", alignItems: "start" }}>
                <div className="col" style={{ gap: "0" }}>
                  <div className="col" style={{ gap: "4px", paddingBottom: "24px" }}>
                    <h2 style={{ fontSize: "22px", lineHeight: "30px" }}>
                      سفر {$.dVibeLabel} در {$.dPlace}
                    </h2>
                    <span className="s m">
                      {$.dDays} · {$.dDiff} · {$.dGroup}
                    </span>
                    <span className="row s b" style={{ gap: "6px", marginTop: "4px" }}>
                      <svg className="ic" style={{ width: "13px", height: "13px" }}>
                        <use href="#i-star" />
                      </svg>
                      {$.dRating}
                      <span className="m" style={{ fontWeight: "400" }}>
                        · {$.dReviews} نظر
                      </span>
                      <span className="meter" style={{ display: "inline-flex", gap: "3px", marginRight: "12px" }}>
                        {$.dDots.map((d, i0) => (
                          <Fragment key={i0}>
                            <i style={{ width: "14px", height: "6px", borderRadius: "3px", display: "block", background: d.c }} />
                          </Fragment>
                        ))}
                      </span>
                    </span>
                  </div>
                  <hr className="hr" />
                  <div className="col" style={{ gap: "24px", padding: "32px 0" }}>
                    {$.dHighlights.map((h, i0) => (
                      <Fragment key={i0}>
                        <div className="row" style={{ alignItems: "flex-start", gap: "20px" }}>
                          <span style={{ width: "48px", height: "48px", borderRadius: "12px", background: "var(--bg)", display: "grid", placeItems: "center", flex: "none" }}>
                            <svg className="ic" style={{ width: "22px", height: "22px", color: h.fg }}>
                              <use href={h.icon} />
                            </svg>
                          </span>
                          <span className="col" style={{ gap: "0" }}>
                            <span className="b">{h.title}</span>
                            <span className="s m">{h.text}</span>
                          </span>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <hr className="hr" />
                  <div id="sec-plan" className="col" style={{ gap: "20px", padding: "32px 0" }}>
                    <h2 style={{ fontSize: "22px", lineHeight: "30px" }}>برنامه سفر</h2>
                    <div className="col" style={{ gap: "0" }}>
                      {$.dTimeline.map((s, i0) => (
                        <Fragment key={i0}>
                          <div className="row" style={{ alignItems: "stretch", gap: "20px" }}>
                            <div className="col" style={{ alignItems: "center", width: "12px" }}>
                              <span className="dot" style={{ width: "10px", height: "10px", background: "var(--t1)", marginTop: "8px" }} />
                              <span style={{ flex: "1", width: "1px", background: "#DDD", minHeight: "24px" }} />
                            </div>
                            <div className="col" style={{ paddingBottom: "18px", gap: "0" }}>
                              <span className="s m">{s.time}</span>
                              <span>{s.label}</span>
                            </div>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    <div className="col" style={{ gap: "6px", marginTop: "12px" }}>
                      <div className="row sp">
                        <span className="s b">نمای ارتفاعی مسیر</span>
                        <span className="s m">{$.dElevGain}</span>
                      </div>
                      <svg viewBox="0 0 300 90" preserveAspectRatio="none" style={{ width: "100%", height: "110px", display: "block" }}>
                        <path d={$.dElevArea} fill="#222" opacity=".06" />
                        <path d={$.dElevLine} fill="none" stroke="#222" strokeWidth="1.8" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                      </svg>
                    </div>
                  </div>
                  <hr className="hr" />
                  <div id="sec-agencies" className="col" style={{ gap: "24px", padding: "32px 0" }}>
                    <div className="row sp" style={{ flexWrap: "wrap", gap: "12px" }}>
                      <span className="col" style={{ gap: "2px" }}>
                        <h2 style={{ fontSize: "22px", lineHeight: "30px" }}>کدام آژانس؟</h2>
                        <span className="s m">
                          {$.offerCount} آژانس برای {$.partyLabel}، بر اساس سفرهای واقعی قبلی
                        </span>
                      </span>
                      <div className="row" style={{ gap: "8px" }}>
                        {$.agViews.map((x, i0) => (
                          <Fragment key={i0}>
                            <button className="pill" style={{ height: "36px" }} aria-pressed={x.on} onClick={x.pick}>
                              {x.label}
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                    <div className="picks" style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "12px" }}>
                      {$.picks.map((k, i0) => (
                        <Fragment key={i0}>
                          <button
                            className="col"
                            style={{ textAlign: "start", gap: "6px", padding: "18px 20px", borderRadius: "22px", border: "0", cursor: "pointer", background: k.bg, color: k.fg, font: "inherit" }}
                            onClick={k.pick}
                          >
                            <span className="row s b" style={{ gap: "6px", opacity: ".85" }}>
                              <svg className="ic" style={{ width: "14px", height: "14px" }}>
                                <use href={k.icon} />
                              </svg>
                              {k.label}
                            </span>
                            <span className="b" style={{ fontSize: "17px" }}>
                              {k.name}
                            </span>
                            <span className="b" style={{ fontSize: "26px", lineHeight: "32px" }}>
                              {k.big}
                            </span>
                            <span className="s" style={{ opacity: ".75" }}>
                              {k.sub}
                            </span>
                          </button>
                        </Fragment>
                      ))}
                    </div>
                    <div className="col" style={{ gap: "12px", padding: "20px 22px", borderRadius: "22px", border: "1px solid #EBEBEB" }}>
                      <div className="row sp">
                        <span className="b">قیمت‌ها نسبت به بازار</span>
                        <span className="s m">میانگین {$.avgPrice}</span>
                      </div>
                      <div style={{ position: "relative", height: "64px", margin: "0 8px" }}>
                        <span style={{ position: "absolute", insetInline: "0", top: "30px", height: "4px", borderRadius: "2px", background: "#E5E5E5" }} />
                        <span style={{ position: "absolute", top: "18px", height: "28px", borderInlineStart: "2px dashed #999", insetInlineStart: $.avgPos }} />
                        <span className="s m" style={{ position: "absolute", top: "-2px", insetInlineStart: $.avgPos, marginInlineStart: "-24px", width: "48px", textAlign: "center" }}>
                          میانگین
                        </span>
                        {$.priceDots.map((d, i0) => (
                          <Fragment key={i0}>
                            <span
                              title={d.title}
                              style={{
                                position: "absolute",
                                top: "22px",
                                width: "20px",
                                height: "20px",
                                borderRadius: "50%",
                                background: d.c,
                                border: "3px solid #fff",
                                boxShadow: "0 0 0 1px #CCC",
                                insetInlineStart: d.pos,
                                marginInlineStart: "-10px",
                              }}
                            />
                            <span
                              className="s b"
                              style={{ position: "absolute", top: d.top, insetInlineStart: d.pos, marginInlineStart: "-34px", width: "68px", textAlign: "center", whiteSpace: "nowrap" }}
                            >
                              {d.label}
                            </span>
                          </Fragment>
                        ))}
                      </div>
                      <div className="row sp s m">
                        <span>ارزان‌ترین {$.minPrice}</span>
                        <span>گران‌ترین {$.maxPrice}</span>
                      </div>
                    </div>
                    {$.agCards && (
                      <>
                        <div className="col" style={{ gap: "16px" }}>
                          {$.dOffers.map((o, i0) => (
                            <Fragment key={i0}>
                              <div className="col" style={{ gap: "16px", padding: "20px", borderRadius: "24px", border: `1px solid ${o.border}`, boxShadow: o.shadow, background: "#fff" }}>
                                <div className="row" style={{ gap: "16px", alignItems: "center" }}>
                                  <span style={{ width: "88px", height: "80px", borderRadius: "16px", overflow: "hidden", flex: "none", position: "relative" }}>
                                    <svg viewBox={o.crop} preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", display: "block" }}>
                                      <use href={$.dSym} width="400" height="300" />
                                    </svg>
                                    {$.hasPhoto && (
                                      <>
                                        <img onError={hideImg} className="ph" src={o.photo} alt="" style={{ transform: o.tf, transformOrigin: o.to }} />
                                      </>
                                    )}
                                  </span>
                                  <span className="col" style={{ flex: "1", gap: "4px", minWidth: "0" }}>
                                    <span className="row" style={{ gap: "10px", flexWrap: "wrap" }}>
                                      <span className="b" style={{ fontSize: "17px" }}>
                                        {o.agency}
                                      </span>
                                      {o.tags.map((g, i1) => (
                                        <Fragment key={i1}>
                                          <span className="row s b" style={{ gap: "6px", height: "24px", padding: "0 10px", borderRadius: "999px", background: g.bg, color: g.fg }}>
                                            <span className="dot" style={{ background: g.fg }} />
                                            {g.text}
                                          </span>
                                        </Fragment>
                                      ))}
                                    </span>
                                    <span className="s m">
                                      ★ {o.rating} · {o.years} · {o.repeat}
                                    </span>
                                  </span>
                                  <span className="col" style={{ alignItems: "flex-end", gap: "6px" }}>
                                    <span className="b" style={{ fontSize: "20px", lineHeight: "26px" }}>
                                      {o.price}
                                    </span>
                                    <span className="s b" style={{ padding: "2px 10px", borderRadius: "999px", background: o.deltaBg, color: o.deltaFg }}>
                                      {o.delta}
                                    </span>
                                    <button className="pill" style={{ height: "36px", marginTop: "4px" }} aria-pressed={o.on} onClick={o.pick}>
                                      {o.pickLabel}
                                    </button>
                                  </span>
                                </div>
                                <div className="kt" style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "10px" }}>
                                  <div className="col" style={{ gap: "8px", alignItems: "flex-start" }}>
                                    <span className="s m">امتیاز اعتماد</span>
                                    <span className="row" style={{ gap: "10px" }}>
                                      <svg viewBox="0 0 56 56" style={{ width: "56px", height: "56px", flex: "none" }}>
                                        <circle cx="28" cy="28" r="22" fill="none" stroke="#DDD" strokeWidth="6" />
                                        <circle cx="28" cy="28" r="22" fill="none" stroke={o.ringC} strokeWidth="6" strokeLinecap="round" strokeDasharray={o.ring} transform="rotate(-90 28 28)" />
                                      </svg>
                                      <span className="b" style={{ fontSize: "24px" }}>
                                        {o.score}
                                      </span>
                                    </span>
                                    <span className="s m">از ۱۰۰</span>
                                  </div>
                                  <div className="col" style={{ gap: "8px" }}>
                                    <span className="s m">رضایت مسافران</span>
                                    <span className="b" style={{ fontSize: "18px", lineHeight: "24px" }}>
                                      {o.satOf10} از ۱۰ راضی
                                    </span>
                                    <span className="row" style={{ gap: "4px", flexWrap: "wrap" }}>
                                      {o.satDots.map((d, i1) => (
                                        <Fragment key={i1}>
                                          <i style={{ width: "10px", height: "10px", borderRadius: "50%", background: d.c, display: "block" }} />
                                        </Fragment>
                                      ))}
                                    </span>
                                    <span className="s m">از {o.reviewsN} نظر تأییدشده</span>
                                  </div>
                                  <div className="col" style={{ gap: "8px" }}>
                                    <span className="s m">سفر مشابه قبلی</span>
                                    <span className="b" style={{ fontSize: "24px", lineHeight: "30px" }}>
                                      {o.tripsN}
                                    </span>
                                    <span style={{ height: "6px", borderRadius: "3px", background: "#DDD", display: "block" }}>
                                      <span style={{ display: "block", height: "6px", borderRadius: "3px", width: o.tripsPct, background: "var(--ink)" }} />
                                    </span>
                                    <span className="s m">{o.repeat}</span>
                                  </div>
                                  <div className="col" style={{ gap: "8px" }}>
                                    <span className="s m">سر وقت بودن</span>
                                    <span className="b" style={{ fontSize: "18px", lineHeight: "24px" }}>
                                      {o.ontimeOf10} از ۱۰ سفر
                                    </span>
                                    <span className="row" style={{ gap: "4px", flexWrap: "wrap" }}>
                                      {o.ontimeDots.map((d, i1) => (
                                        <Fragment key={i1}>
                                          <i style={{ width: "10px", height: "10px", borderRadius: "3px", background: d.c, display: "block" }} />
                                        </Fragment>
                                      ))}
                                    </span>
                                    <span className="s m">آخرین ۱۰ سفر</span>
                                  </div>
                                </div>
                                <div className="row" style={{ gap: "8px", flexWrap: "wrap" }}>
                                  {o.checks.map((c, i1) => (
                                    <Fragment key={i1}>
                                      <span className="row s b" style={{ gap: "6px", height: "28px", padding: "0 12px", borderRadius: "999px", background: c.bg, color: c.fg }}>
                                        <svg className="ic" style={{ width: "13px", height: "13px" }}>
                                          <use href={c.icon} />
                                        </svg>
                                        {c.text}
                                      </span>
                                    </Fragment>
                                  ))}
                                </div>
                                <div className="row s" style={{ gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                                  <span className="m">مسافران می‌گویند:</span>
                                  {o.mentions.map((m, i1) => (
                                    <Fragment key={i1}>
                                      <span style={{ padding: "3px 12px", borderRadius: "999px", background: m.bg, color: m.fg }}>{m.text}</span>
                                    </Fragment>
                                  ))}
                                </div>
                                <div className="row s m" style={{ gap: "16px", flexWrap: "wrap", paddingTop: "4px" }}>
                                  <span className="row" style={{ gap: "6px" }}>
                                    <svg className="ic" style={{ width: "14px", height: "14px" }}>
                                      <use href="#i-clock" />
                                    </svg>
                                    {o.time}
                                  </span>
                                  <span className="row" style={{ gap: "6px" }}>
                                    <svg className="ic" style={{ width: "14px", height: "14px" }}>
                                      <use href="#i-users" />
                                    </svg>
                                    {o.spots}
                                  </span>
                                  {o.hasFlag && (
                                    <>
                                      <span className="row" style={{ gap: "6px", color: "#B45309" }}>
                                        <svg className="ic" style={{ width: "14px", height: "14px" }}>
                                          <use href="#i-warn" />
                                        </svg>
                                        {o.flag}
                                      </span>
                                    </>
                                  )}
                                </div>
                              </div>
                            </Fragment>
                          ))}
                        </div>
                      </>
                    )}
                    {$.agTable && (
                      <>
                        <div style={{ border: "1px solid #EBEBEB", borderRadius: "22px", overflowX: "auto" }}>
                          <div className="tbl" style={{ ...cssObj($.tblGrid), minWidth: "560px" }}>
                            <div style={{ background: "#fff" }} />
                            {$.tblHead.map((h, i0) => (
                              <Fragment key={i0}>
                                <div className="col" style={{ alignItems: "flex-start", gap: "4px", background: "#fff" }}>
                                  <span className="row b" style={{ gap: "6px" }}>
                                    <span className="dot" style={{ background: h.c }} />
                                    {h.name}
                                  </span>
                                  <span className="s m">{h.tag}</span>
                                  <button className="pill" style={{ height: "30px", fontSize: "13px", padding: "0 12px" }} aria-pressed={h.on} onClick={h.pick}>
                                    {h.pickLabel}
                                  </button>
                                </div>
                              </Fragment>
                            ))}
                            {$.tblRows.map((r, i0) => (
                              <Fragment key={i0}>
                                <div className="s m" style={{ background: "#FAFAFA" }}>
                                  {r.label}
                                </div>
                                {r.cells.map((c, i1) => (
                                  <Fragment key={i1}>
                                    <div style={{ background: c.bg, fontWeight: c.fw, color: c.fg }}>{c.text}</div>
                                  </Fragment>
                                ))}
                              </Fragment>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                    <div className="row s m" style={{ gap: "8px", alignItems: "flex-start" }}>
                      <svg className="ic" style={{ width: "14px", height: "14px", flex: "none", marginTop: "2px" }}>
                        <use href="#i-shield" />
                      </svg>
                      <span>
                        رضایت، سفر قبلی و سر وقت بودن فقط از سفرهای تأییدشده (بلیت یا واچر) محاسبه می‌شود. امتیاز اعتماد = ۵۰٪ رضایت + ۲۵٪ تجربه + ۲۵٪ شفافیت. اعداد این نمونه، داده آزمایشی است.
                      </span>
                    </div>
                  </div>
                  <hr className="hr" />
                  <div className="col" style={{ gap: "20px", padding: "32px 0" }}>
                    <h2 style={{ fontSize: "22px", lineHeight: "30px" }}>این سفر شامل چیست</h2>
                    <div className="two" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "20px 32px" }}>
                      {$.dIncludes.map((i, i0) => (
                        <Fragment key={i0}>
                          <span className="row" style={{ gap: "16px", opacity: i.op }}>
                            <svg className="ic" style={{ width: "24px", height: "24px", strokeWidth: "1.3" }}>
                              <use href={i.icon} />
                            </svg>
                            <span style={{ textDecoration: i.deco }}>{i.text}</span>
                          </span>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  <hr className="hr" />
                  <div id="sec-reviews" className="col" style={{ gap: "28px", padding: "32px 0" }}>
                    <h2 style={{ fontSize: "28px", lineHeight: "36px" }} className="row">
                      <svg className="ic" style={{ width: "24px", height: "24px" }}>
                        <use href="#i-star" />
                      </svg>
                      {$.dRating} · {$.dReviews} نظر
                    </h2>
                    <div className="rg" style={{ display: "grid", gridTemplateColumns: "1.2fr repeat(6,minmax(0,1fr))", gap: "0" }}>
                      <div className="col" style={{ gap: "6px", paddingLeft: "20px", borderLeft: "1px solid var(--line)" }}>
                        <span className="s b">امتیاز کلی</span>
                        {$.dDist.map((x, i0) => (
                          <Fragment key={i0}>
                            <div className="row" style={{ gap: "8px" }}>
                              <span className="s m" style={{ width: "10px" }}>
                                {x.n}
                              </span>
                              <span style={{ flex: "1", height: "4px", borderRadius: "2px", background: "#DDD" }}>
                                <span style={{ display: "block", height: "4px", borderRadius: "2px", background: "var(--t1)", width: x.pct }} />
                              </span>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                      {$.dCats.map((c, i0) => (
                        <Fragment key={i0}>
                          <div className="col" style={{ gap: "4px", padding: "0 16px", borderLeft: "1px solid var(--line)", justifyContent: "space-between" }}>
                            <span className="s b">{c.name}</span>
                            <span className="s">{c.score}</span>
                            <svg className="ic" style={{ width: "28px", height: "28px", strokeWidth: "1.3" }}>
                              <use href={c.icon} />
                            </svg>
                          </div>
                        </Fragment>
                      ))}
                    </div>
                    <div className="col" style={{ gap: "12px" }}>
                      <span className="b" style={{ fontSize: "18px" }}>
                        مسافران بیشتر درباره این‌ها می‌گویند
                      </span>
                      <div className="row" style={{ overflowX: "auto", gap: "12px" }}>
                        {$.dMentions.map((x, i0) => (
                          <Fragment key={i0}>
                            <span className="pill" style={{ whiteSpace: "nowrap", boxShadow: "0 1px 4px rgba(0,0,0,.08)", borderColor: "var(--line)" }}>
                              {x.label} <span className="m">{x.n}</span>
                            </span>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                    <div className="row" style={{ gap: "8px" }}>
                      <button className="pill" style={{ height: "36px" }} aria-pressed={$.onlyVerified} onClick={$.showVerified}>
                        سفر تأیید شده
                      </button>
                      <button className="pill" style={{ height: "36px" }} aria-pressed={$.allReviews} onClick={$.showAll}>
                        همه نظرها
                      </button>
                    </div>
                    <div className="dg" style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "36px 56px" }}>
                      {$.dReviews2.map((r, i0) => (
                        <Fragment key={i0}>
                          <article className="col" style={{ gap: "8px" }}>
                            <div className="row" style={{ gap: "14px" }}>
                              <span
                                style={{
                                  width: "48px",
                                  height: "48px",
                                  borderRadius: "50%",
                                  background: r.c,
                                  color: "#fff",
                                  display: "grid",
                                  placeItems: "center",
                                  fontWeight: "500",
                                  fontSize: "18px",
                                }}
                              >
                                {r.initial}
                              </span>
                              <span className="col" style={{ gap: "0" }}>
                                <span className="b">{r.name}</span>
                                <span className="s m">{r.agency}</span>
                              </span>
                            </div>
                            <span className="row s" style={{ gap: "6px" }}>
                              {r.stars} <span className="m">· {r.badge}</span>
                            </span>
                            <p style={{ fontWeight: "400", lineHeight: "26px" }}>{r.text}</p>
                          </article>
                        </Fragment>
                      ))}
                    </div>
                  </div>
                  <hr className="hr" />
                  <div id="sec-route" className="col" style={{ gap: "16px", padding: "32px 0" }}>
                    <h2 style={{ fontSize: "22px", lineHeight: "30px" }}>مسیر</h2>
                    <div style={{ position: "relative", borderRadius: "24px", background: "#EDEDED", overflow: "hidden" }}>
                      <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "240px", display: "block" }}>
                        <path d="M0 40C80 20 140 70 220 50S340 20 400 60" stroke="#E0E0E0" strokeWidth="14" fill="none" />
                        <path d="M0 120C90 100 150 140 240 110S340 100 400 130" stroke="#E0E0E0" strokeWidth="10" fill="none" />
                        <path d="M70 110C140 20 250 20 330 62" stroke="#222" strokeWidth="2.5" fill="none" strokeDasharray="2 7" strokeLinecap="round" />
                        <circle cx="70" cy="110" r="7" fill="#fff" stroke="#222" strokeWidth="3" />
                        <circle cx="330" cy="62" r="9" fill="#222" />
                      </svg>
                      <span className="glass" style={{ top: "16px", right: "16px", height: "36px", padding: "0 16px" }}>
                        <svg className="ic" style={{ width: "14px", height: "14px" }}>
                          <use href="#i-search" />
                        </svg>
                        {$.dPlace}
                      </span>
                      <span className="glass" style={{ bottom: "16px", left: "16px", height: "36px", padding: "0 16px" }}>
                        <svg className="ic" style={{ width: "14px", height: "14px" }}>
                          <use href="#i-bus" />
                        </svg>
                        {$.dDrive} از تهران
                      </span>
                    </div>
                  </div>
                </div>
                <aside
                  className="sticky col"
                  style={{
                    position: "sticky",
                    top: "112px",
                    gap: "16px",
                    padding: "24px",
                    borderRadius: "20px",
                    border: "1px solid var(--line)",
                    boxShadow: "0 6px 24px rgba(0,0,0,.12)",
                    background: "#fff",
                  }}
                >
                  <div className="row" style={{ alignItems: "baseline", gap: "8px" }}>
                    <span style={{ fontSize: "24px" }} className="b">
                      {$.selPrice}
                    </span>
                    <span className="m s">برای {$.partyLabel}</span>
                  </div>
                  <div style={{ border: "1px solid #B0B0B0", borderRadius: "12px", overflow: "hidden" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
                      <div className="col" style={{ padding: "10px 14px", borderLeft: "1px solid #B0B0B0", gap: "0" }}>
                        <span style={{ fontSize: "10px", fontWeight: "600" }}>حرکت</span>
                        <span className="s">{$.dFrom}</span>
                      </div>
                      <div className="col" style={{ padding: "10px 14px", gap: "0" }}>
                        <span style={{ fontSize: "10px", fontWeight: "600" }}>بازگشت</span>
                        <span className="s">{$.dTo}</span>
                      </div>
                    </div>
                    <div className="col" style={{ padding: "10px 14px", borderTop: "1px solid #B0B0B0", gap: "0" }}>
                      <span style={{ fontSize: "10px", fontWeight: "600" }}>مسافران</span>
                      <span className="s">{$.partyLabel}</span>
                    </div>
                  </div>
                  <div className="col" style={{ gap: "10px" }}>
                    {$.selKpis.map((k, i0) => (
                      <Fragment key={i0}>
                        <div className="row sp s">
                          <span className="m">{k.label}</span>
                          <span className="b" style={{ color: k.c }}>
                            {k.value}
                          </span>
                        </div>
                      </Fragment>
                    ))}
                  </div>
                  <div className="s" style={{ textAlign: "center", background: "var(--bg)", borderRadius: "8px", padding: "8px" }}>
                    {$.selCancel}
                  </div>
                  <button className="btn" style={{ height: "52px" }}>
                    {$.ctaLabel}
                  </button>
                  <span className="s m" style={{ textAlign: "center" }}>
                    پرداخت در سایت آژانس انجام می‌شود.
                  </span>
                  <hr className="hr" />
                  <div className="row sp">
                    <button className="link" aria-pressed={$.dCmpOn} onClick={$.dCompare}>
                      <svg className="ic">
                        <use href="#i-compare" />
                      </svg>
                      {$.dCmpLabel}
                    </button>
                    <span className="s m">{$.dSpots}</span>
                  </div>
                </aside>
              </div>
            </section>
          </>
        )}
        {$.isCompare && (
          <>
            <section className="w" style={{ paddingTop: "24px", paddingBottom: "80px" }}>
              <div className="col" style={{ gap: "32px" }}>
                <h1 style={{ fontSize: "28px", lineHeight: "40px" }}>مقایسه سفرها</h1>
                <div style={{ overflowX: "auto" }}>
                  <div style={{ minWidth: "640px", display: "grid", gridTemplateColumns: `130px ${$.cmpCols}`, gap: "20px", alignItems: "start" }}>
                    <span />
                    {$.cmpHead.map((h, i0) => (
                      <Fragment key={i0}>
                        <div className="col" style={{ gap: "10px" }}>
                          <div style={{ position: "relative", aspectRatio: "1/0.8", borderRadius: "20px", overflow: "hidden" }}>
                            <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", display: "block" }}>
                              <use href={h.sym} width="400" height="300" />
                            </svg>
                            {h.hasPhoto && (
                              <>
                                <img onError={hideImg} className="ph" src={h.photo} alt="" />
                              </>
                            )}
                            <button className="heart" aria-label="حذف" onClick={h.remove}>
                              <svg className="ic" style={{ width: "14px", height: "14px", stroke: "#fff" }}>
                                <use href="#i-x" />
                              </svg>
                            </button>
                          </div>
                          <button style={{ border: "0", background: "none", padding: "0", textAlign: "right" }} onClick={h.open}>
                            <span className="b" style={{ fontSize: "16px" }}>
                              {h.title}
                            </span>
                          </button>
                        </div>
                      </Fragment>
                    ))}
                    {$.cmpRows.map((r, i0) => (
                      <Fragment key={i0}>
                        <span className="row m s" style={{ gap: "6px", paddingTop: "16px", borderTop: "1px solid var(--line)" }}>
                          <svg className="ic" style={{ width: "14px", height: "14px" }}>
                            <use href={r.icon} />
                          </svg>
                          {r.label}
                        </span>
                        {r.cells.map((c, i1) => (
                          <Fragment key={i1}>
                            <div className="col" style={{ gap: "8px", paddingTop: "16px", borderTop: "1px solid var(--line)" }}>
                              <span className="row" style={{ gap: "8px" }}>
                                <span className="b">{c.text}</span>
                                {c.best && (
                                  <>
                                    <span className="row s m" style={{ gap: "4px" }}>
                                      <span className="dot" style={{ background: "#2E9E5B" }} />
                                      بهترین
                                    </span>
                                  </>
                                )}
                              </span>
                              <span style={{ height: "4px", borderRadius: "2px", background: "#E5E5E5", display: "block" }}>
                                <span style={{ display: "block", height: "4px", borderRadius: "2px", width: c.pct, background: "var(--t1)" }} />
                              </span>
                            </div>
                          </Fragment>
                        ))}
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
        {$.showTray && (
          <>
            <div className="w" style={{ position: "sticky", bottom: "0", paddingBottom: "20px", pointerEvents: "none" }}>
              <div
                style={{
                  pointerEvents: "auto",
                  margin: "0 auto",
                  maxWidth: "560px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "10px 12px 10px 20px",
                  borderRadius: "999px",
                  background: "#fff",
                  boxShadow: "0 6px 24px rgba(0,0,0,.2)",
                  border: "1px solid var(--line)",
                }}
              >
                <div className="row" style={{ gap: "0" }}>
                  {$.trayItems.map((x, i0) => (
                    <Fragment key={i0}>
                      <span style={{ width: "36px", height: "36px", borderRadius: "50%", overflow: "hidden", border: "2px solid #fff", marginLeft: "-8px", position: "relative" }}>
                        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", display: "block" }}>
                          <use href={x.sym} width="400" height="300" />
                        </svg>
                        {x.hasPhoto && (
                          <>
                            <img onError={hideImg} className="ph" src={x.photo} alt="" />
                          </>
                        )}
                      </span>
                    </Fragment>
                  ))}
                </div>
                <span className="s" style={{ flex: "1" }}>
                  {$.trayLabel}
                </span>
                <button className="btn" style={{ height: "40px", fontSize: "14px", padding: "0 18px" }} onClick={$.openCompare}>
                  مقایسه
                </button>
                <button className="round" aria-label="پاک کردن" onClick={$.clearCompare}>
                  <svg className="ic" style={{ width: "14px", height: "14px" }}>
                    <use href="#i-x" />
                  </svg>
                </button>
              </div>
            </div>
          </>
        )}
        <footer className="w" style={{ paddingBottom: "32px" }}>
          <hr className="hr" style={{ marginBottom: "24px" }} />
          <p className="s m" style={{ fontWeight: "400" }}>
            آخرین به‌روزرسانی: ۲۴ آذر، ۱۵:۳۰. سفرها، قیمت‌ها و نظرها نمونه طراحی‌اند و عکس‌ها تصویرسازی جایگزین هستند.
          </p>
        </footer>
      </div>
    </>
  );
}
