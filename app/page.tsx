"use client";

import { useMemo, useState } from "react";

type DataStatus = "官方公開" | "整理推論" | "示意待確認";

type Indicator = {
  title: string;
  value: string;
  unit: string;
  region: string;
  level: string;
  status: DataStatus;
  note: string;
};

const indicators: Indicator[] = [
  { title: "兒少服務覆蓋量", value: "414,498", unit: "人", region: "全部地區", level: "產出", status: "官方公開", note: "首頁標示為2025服務覆蓋量；年報摘要使用『累計陪伴與培力』，期間與去重口徑待釐清。" },
  { title: "青年與婦女服務覆蓋量", value: "1,586", unit: "人", region: "全部地區", level: "產出", status: "官方公開", note: "公開頁面已有年度標示，仍需補充涵蓋方案、直接／間接受益與去重方法。" },
  { title: "年報連結服務方案", value: "9", unit: "項", region: "全部地區", level: "產出", status: "整理推論", note: "依2025年報詳情頁列出的相關服務方案計數。" },
  { title: "學習成果改善", value: "待補", unit: "基線與追蹤", region: "台灣", level: "成果", status: "示意待確認", note: "正式版應呈現學習、留校、自信或生涯能力的基線、目標、實績與追蹤期間。" },
  { title: "健康與照顧成果", value: "待補", unit: "成果指標", region: "越南", level: "成果", status: "示意待確認", note: "不只報醫療或照顧人次，需呈現健康狀態、照顧穩定性及持續時間。" },
  { title: "在地能力持續性", value: "待補", unit: "追蹤資料", region: "緬甸", level: "影響", status: "示意待確認", note: "正式版應說明在地夥伴能力、制度承接、成果延續及替代解釋。" },
];

const regions = [
  { name: "台灣", focus: "原住民兒少、都市弱勢與家庭支持", plans: "陪你長大・原住民助學・培我原夢" },
  { name: "越南", focus: "教育、助學、醫療與兒童照顧", plans: "陪你長大・助學・醫療矯治" },
  { name: "雲南", focus: "偏遠地區兒少教育與成長支持", plans: "陪你長大・助學" },
  { name: "緬甸", focus: "兒少照顧、教育與在地夥伴協作", plans: "陪你長大" },
  { name: "新服務地區", focus: "不丹與斯里蘭卡之需求與策略邊界", plans: "2025年報提及拓展，資料待補" },
];

const officialPlans = [
  ["台灣陪你長大計畫", "台灣", "https://www.zhi-shan.org/service/3347/826"],
  ["越南陪你長大計畫", "越南", "https://www.zhi-shan.org/service/3347/822"],
  ["雲南陪你長大計畫", "雲南", "https://www.zhi-shan.org/service/3347/809"],
  ["緬甸陪你長大計畫", "緬甸", "https://www.zhi-shan.org/service/3347/792"],
  ["台灣原住民助學計畫", "台灣", "https://www.zhi-shan.org/service/3348/772"],
  ["越南助學計畫", "越南", "https://www.zhi-shan.org/service/3348/823"],
  ["雲南助學計畫", "雲南", "https://www.zhi-shan.org/service/3348/773"],
  ["台灣培我原夢計畫", "台灣", "https://www.zhi-shan.org/service/760/759"],
  ["快樂大掃計畫", "跨地區", "https://www.zhi-shan.org/service/760/2966"],
];

const sourceRegister = [
  { title: "2025至善年報詳情頁", scope: "發布日期、年報摘要、九項相關服務方案", state: "可直接追溯", href: "https://www.zhi-shan.org/report/3622" },
  { title: "2025年度會計師財務簽證報告", scope: "財務報表與會計師查核意見", state: "官方PDF", href: "https://www.zhi-shan.org/sites/default/files/donate/2025%E5%B9%B4%E8%B2%A1%E5%8B%99%E7%B0%BD%E8%AD%89%E6%8E%83%E6%8F%8F%E6%AA%94%20%281%29.pdf" },
  { title: "2025年台灣原民兒少發展計畫", scope: "募款活動收支及公開責信", state: "官方PDF", href: "https://www.zhi-shan.org/sites/default/files/donate/20260115_164432.pdf" },
  { title: "2025年亞洲兒少發展計畫", scope: "募款活動收支及公開責信", state: "官方PDF", href: "https://www.zhi-shan.org/sites/default/files/donate/2025%E5%B9%B4%E4%BA%9E%E6%B4%B2%E5%85%92%E5%B0%91%E7%99%BC%E5%B1%95%E8%A8%88%E5%8B%9F%E6%AC%BE%E6%94%B6%E6%94%AF%E8%A1%A8.pdf" },
];

const planEvidence = [
  ["台灣陪你長大", "活動清楚", "成果僅個案敘事"],
  ["越南陪你長大", "個案與活動", "群體成果方法未揭露"],
  ["雲南陪你長大", "逾10,000名", "口徑與追蹤未揭露"],
  ["緬甸陪你長大", "策略調整清楚", "成果指標未揭露"],
  ["台灣原住民助學", "活動清楚", "留校與升學成果未揭露"],
  ["越南助學", "個案故事", "群體教育成果未揭露"],
  ["雲南助學", "個案與成果主張", "量表與樣本未揭露"],
  ["台灣培我原夢", "長期目標清楚", "返鄉與部落成果未揭露"],
  ["快樂大掃", "2022產出可定位", "2025成果與持續性未揭露"],
];

const chain = [
  ["投入", "資金、人力、夥伴與專業"],
  ["活動", "陪伴、教育、照顧與培力"],
  ["產出", "人數、人次、場次與完成率"],
  ["成果", "學習、健康、安全與能力改變"],
  ["影響", "改變持續、擴散與制度承接"],
];

function StatusTag({ status }: { status: DataStatus }) {
  return <span className={`status status-${status}`}>{status}</span>;
}

export default function Home() {
  const [region, setRegion] = useState("全部地區");
  const [level, setLevel] = useState("全部層級");
  const [activeChain, setActiveChain] = useState(3);
  const [responseMessage, setResponseMessage] = useState("");

  const visibleIndicators = useMemo(
    () => indicators.filter((item) =>
      (region === "全部地區" || item.region === region || item.region === "全部地區") &&
      (level === "全部層級" || item.level === level)),
    [region, level],
  );

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="回到報告首頁">
          <span className="brand-mark">至</span>
          <span><strong>至善永續影響力報告</strong><small>公開資料映射版 v0.2</small></span>
        </a>
        <nav aria-label="主要章節">
          <a href="#overview">年度總覽</a><a href="#change">如何改變</a><a href="#dashboard">成果資料</a><a href="#sources">來源責信</a><a href="#response">意見回應</a>
        </nav>
        <a className="outline-button" href="https://www.zhi-shan.org/annual" target="_blank" rel="noreferrer">現行年報</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="kicker">2025 永續影響力報告｜亞洲兒少發展的最佳夥伴</p>
          <h1>陪伴亞洲兒少，<br />從獲得支持走向自主發展</h1>
          <p className="lead">這不是把紙本年報搬上網，而是一個讓成果可閱讀、數字可追溯、意見可回應的年度責信入口。</p>
          <div className="hero-actions"><a className="primary-button" href="#overview">看5分鐘摘要</a><a className="text-link" href="#dashboard">探索成果資料 <span aria-hidden="true">→</span></a></div>
          <dl className="report-meta"><div><dt>報告期間</dt><dd>2025年度</dd></div><div><dt>原年報發布</dt><dd>2026-05-29</dd></div><div><dt>概念版更新</dt><dd>2026-08-03</dd></div></dl>
        </div>
        <div className="hero-visual" aria-label="從問題到影響的責信循環示意">
          <div className="orbit orbit-one"><span>理解問題</span></div>
          <div className="orbit orbit-two"><span>調整行動</span></div>
          <div className="orbit orbit-three"><span>驗證改變</span></div>
          <div className="center-seal"><strong>兒少</strong><small>自主發展</small></div>
        </div>
      </section>

      <aside className="prototype-note" role="note"><strong>資料使用聲明</strong><span>本網站為低擬真概念版。所有內容均標示為「官方公開」「整理推論」或「示意待確認」，不代表至善正式發布或認可。來源查核日：2026-08-03。</span></aside>

      <section className="section" id="overview">
        <div className="section-heading"><p className="section-no">01／年度總覽</p><h2>先看見規模，也看見數字的邊界</h2><p>一般讀者可以快速掌握重點；需要查核的人可以一路下鑽到定義、方法與限制。</p></div>
        <div className="metric-grid">
          {indicators.slice(0, 3).map((item) => <article className="metric-card" key={item.title}><StatusTag status={item.status} /><p>{item.title}</p><strong>{item.value}</strong><span>{item.unit}</span><details><summary>查看口徑</summary><p>{item.note}</p></details></article>)}
        </div>
        <div className="materiality-strip"><div><span>動態重大性</span><h3>2025年，問題與服務邊界發生了什麼變化？</h3></div><p>公開資料提及服務拓展至不丹與斯里蘭卡。正式報告應說明需求證據、角色選擇、資源重配，以及既有服務是否因此調整。</p><a href="#regions">查看地區脈絡 →</a></div>
      </section>

      <section className="section section-tint" id="change">
        <div className="section-heading"><p className="section-no">02／如何促成改變</p><h2>把「陪伴與培力」說成可檢驗的成果鏈</h2><p>點選不同層級，辨識服務規模、受益者改變與長期影響之間的差異。</p></div>
        <div className="change-chain" role="tablist" aria-label="變革理論成果鏈">
          {chain.map(([title, text], index) => <button key={title} className={activeChain === index ? "active" : ""} onClick={() => setActiveChain(index)} aria-selected={activeChain === index} role="tab"><b>{String(index + 1).padStart(2, "0")}</b><strong>{title}</strong><span>{text}</span></button>)}
        </div>
        <div className="chain-detail"><div><span>目前選擇</span><strong>{chain[activeChain][0]}</strong></div><p>{["說明資金、人力、在地夥伴及專業能力如何配置到重大問題。", "揭露不同地區實際執行的服務內容、品質標準及保護措施。", "服務人數、人次與場次必須交代期間、分母、去重及直接／間接受益。", "以基線、目標與追蹤呈現兒少在學習、健康、安全、自信或能力上的改變。", "檢查成果是否持續、擴散至家庭社區或由制度承接，並處理其他可能解釋。" ][activeChain]}</p></div>
      </section>

      <section className="section" id="dashboard">
        <div className="section-heading split"><div><p className="section-no">03／成果資料</p><h2>按地區與成果層級探索</h2><p>首版先驗證資訊架構；正式版再接上至善確認過的結構化資料。</p></div><div className="filters"><label>地區<select value={region} onChange={(event) => setRegion(event.target.value)}><option>全部地區</option><option>台灣</option><option>越南</option><option>緬甸</option></select></label><label>成果層級<select value={level} onChange={(event) => setLevel(event.target.value)}><option>全部層級</option><option>產出</option><option>成果</option><option>影響</option></select></label></div></div>
        <p className="filter-result" aria-live="polite">顯示 {visibleIndicators.length} 項資料｜{region}｜{level}</p>
        <div className="indicator-list">
          {visibleIndicators.map((item) => <article className="indicator-row" key={`${item.title}-${item.region}`}><div><StatusTag status={item.status} /><small>{item.region}・{item.level}</small></div><h3>{item.title}</h3><p><strong>{item.value}</strong> {item.unit}</p><details><summary>定義與限制</summary><p>{item.note}</p></details></article>)}
        </div>
      </section>

      <section className="section section-dark" id="regions">
        <div className="section-heading"><p className="section-no">04／地區與方案</p><h2>同一使命，在不同地方採取不同角色</h2><p>地區頁不只列方案，也要說明問題脈絡、未被服務者、夥伴關係及策略調整。</p></div>
        <div className="region-grid">{regions.map((item, index) => <article key={item.name}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.name}</h3><p>{item.focus}</p><small>{item.plans}</small><button type="button">查看地區成果 <span aria-hidden="true">↗</span></button></article>)}</div>
        <div className="plan-directory"><div><p className="section-no">2025年報正式連結</p><h3>九項相關服務方案</h3><p>方案名稱與連結均取自2025年報詳情頁；此處只證明年報與方案的關聯，不等同證明成果或影響。</p></div><ol>{officialPlans.map(([title, area, href]) => <li key={title}><span>{area}</span><a href={href} target="_blank" rel="noreferrer">{title} <b aria-hidden="true">↗</b></a></li>)}</ol></div>
        <div className="maturity-panel"><div className="maturity-summary"><p className="section-no">公開證據成熟度</p><strong>0／9</strong><span>方案頁公開具方法的群體成果證據</span><p>九案皆能說明問題、服務對象與活動；本次範圍尚未找到同時揭露基線、目標、樣本、追蹤方法與限制的成果資料。這是「未獲公開證明」，不是判定方案沒有成果。</p></div><div className="maturity-list">{planEvidence.map(([name, known, gap]) => <article key={name}><div><h4>{name}</h4><span>E1・PV</span></div><p><b>已有：</b>{known}</p><p><b>缺口：</b>{gap}</p></article>)}</div></div>
      </section>

      <section className="section" id="evidence">
        <div className="section-heading"><p className="section-no">05／證據與方法</p><h2>每一個大數字，都能回答六個問題</h2><p>期間、單位、分母、去重、邊界與方法，是責信網站不可省略的基本欄位。</p></div>
        <div className="evidence-layout"><ol className="six-questions"><li><b>期間</b><span>哪一年或哪一段時間？</span></li><li><b>單位</b><span>人、人次、戶、場次或金額？</span></li><li><b>分母</b><span>比例以誰為母體？樣本多少？</span></li><li><b>去重</b><span>跨方案與跨年度如何處理？</span></li><li><b>邊界</b><span>直接或間接受益？涵蓋哪些地區？</span></li><li><b>方法</b><span>誰蒐集、如何驗證與處理缺值？</span></li></ol><div className="evidence-card"><p>示範查核</p><h3>414,498名兒少</h3><dl><div><dt>已知</dt><dd>首頁標為2025服務覆蓋量</dd></div><div><dt>待確認</dt><dd>「累計」意義、去重、直接／間接邊界</dd></div><div><dt>網站處理</dt><dd>公開指標字典、資料來源與修訂紀錄</dd></div></dl><StatusTag status="官方公開" /></div></div>
      </section>

      <section className="section section-tint" id="sources">
        <div className="section-heading"><p className="section-no">06／來源與公開責信</p><h2>讓讀者從數字走回原始文件</h2><p>成果敘事、方案資料與財務責信用途不同；網站應把它們互相連結，同時保留各自的證據邊界。</p></div>
        <div className="source-register">{sourceRegister.map((source, index) => <article key={source.title}><b>{String(index + 1).padStart(2, "0")}</b><div><h3>{source.title}</h3><p>{source.scope}</p></div><span>{source.state}</span><a href={source.href} target="_blank" rel="noreferrer" aria-label={`開啟${source.title}`}>開啟原始來源 ↗</a></article>)}</div>
        <aside className="quality-alert"><strong>資料品質提醒</strong><div><h3>線上電子書連結目前無法完整追溯</h3><p>2025年報詳情頁的「線上電子書」網址停在 <code>issuu.com/zhi-shan/docs/2025_</code>。因此本概念版不引用電子書內頁數字；建議修正連結，並為每項指標提供可搜尋的網頁文字、頁碼或資料表下載。</p></div><span>可追溯性待改善</span></aside>
      </section>

      <section className="section" id="response">
        <div className="section-heading"><p className="section-no">07／意見與回應</p><h2>互動不是表單，而是能看見決策改變</h2><p>一般資料提問與兒少／高風險申訴分流，兼顧公開責信、安全及隱私。</p></div>
        <div className="response-steps"><div><b>01</b><strong>蒐集</strong><span>受益者、家長、夥伴、捐款人與員工意見</span></div><div><b>02</b><strong>分類</strong><span>依議題、風險、地區與回覆時限分流</span></div><div><b>03</b><strong>決策</strong><span>記錄採納／未採納理由與責任人</span></div><div><b>04</b><strong>回告</strong><span>公布匿名化回覆、方案改變與追蹤結果</span></div></div>
        <div className="response-demo"><div><p>公開回應示意</p><h3>您提出—至善回應—造成的改變</h3><p>此區未放入虛構案例。正式版應使用經同意、匿名化的真實意見與處理紀錄。</p></div><div className="response-actions"><button className="primary-button" type="button" onClick={() => setResponseMessage("正式版將顯示資料提問表單、預計回覆時限與案件追蹤編號。")}>提出資料問題</button><button className="outline-button" type="button" onClick={() => setResponseMessage("正式版將進入與公開回饋分離、具保密與兒少保護設計的安全管道。")}>安全申訴管道</button><p aria-live="polite">{responseMessage}</p></div></div>
      </section>

      <section className="closing"><p>報告不只是回顧成果，<br />而是持續理解、回應與學習的承諾。</p><div><a className="primary-button" href="#top">回到報告首頁</a><a className="text-link" href="https://www.zhi-shan.org/report/3622" target="_blank" rel="noreferrer">查看至善2025年報 →</a></div></section>

      <footer><div className="brand"><span className="brand-mark">至</span><span><strong>至善永續影響力報告</strong><small>非官方低擬真概念網站</small></span></div><p>公開資料來源：至善基金會首頁、年報詳情頁、服務方案及財務徵信頁。</p><p>公開資料映射版 v0.2・2026-08-03</p></footer>
    </main>
  );
}
