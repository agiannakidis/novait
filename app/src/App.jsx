import React, { useState } from "react";

/* Иконки без зависимостей */
const Ic = {
  check:  (c="h-5 w-5")=> <svg className={c} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>,
  sun:    (c="h-5 w-5")=> <svg className={c} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>,
  moon:   (c="h-5 w-5")=> <svg className={c} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>,
  bolt:   (c="h-6 w-6")=> <svg className={c} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24"><path d="M13 3L4 14h7l-1 7 9-11h-7z"/></svg>,
  shield: (c="h-6 w-6")=> <svg className={c} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24"><path d="M12 3l7 3v6a9 9 0 01-7 8 9 9 0 01-7-8V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>,
  code:   (c="h-6 w-6")=> <svg className={c} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24"><path d="M8 16l-4-4 4-4M16 8l4 4-4 4"/></svg>,
  clock:  (c="h-6 w-6")=> <svg className={c} fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>,
};

/* Переводы */
const T = {
  ru: {
    nav: {services:"Услуги",cases:"Кейсы",process:"Процесс",pricing:"Тарифы",faq:"FAQ",contact:"Контакты"},
    hero: {
      title: "Удалённая поддержка, разработка и IT-консалтинг",
      sub: "DevOps, автоматика, мониторинг 24/7, безопасная инфраструктура. Запускаем быстрее — масштабируем умнее.",
      cta1: "Получить консультацию", cta2: "Наши услуги"
    },
    badges: [["< 15 мин","реакция"],["24/7","поддержка"],["ISO-27001","практики"],["SLA 99.95%","надёжность"]],
    servicesTitle: "Наши услуги",
    services: [
      {icon:"bolt", title:"Удалённая поддержка", desc:"Наблюдаем 24/7, инциденты, алёрты, SLO/SLA, SRE-подход."},
      {icon:"code", title:"Разработка ПО", desc:"Web и backend, интеграции, высоконагруженные API, CI/CD."},
      {icon:"shield", title:"Безопасность и комплаенс", desc:"RBAC, секрет-менеджмент, аудиты, соответствие требованиям."},
    ],
    casesTitle: "Кейсы",
    cases: [
      ["FinTech","Сократили цикл релиза с 7 дней до 2 часов, внедрили канареечные деплои и rollbacks."],
      ["E-commerce","Снизили счёт за облако на 28% за счёт right-sizing и оптимизации хранилищ."],
      ["SaaS","Построили Observability (logs, metrics, traces) — MTTR ↓ на 43%."]
    ],
    processTitle:"Как работаем",
    process:[["Бриф","Цели, ограничения, контекст."],["Аудит","Инфра/код, риски, узкие места."],["План","Сроки, смета, приоритеты."],["Реализация","CI/CD, IaC, безопасность, мониторинг."]],
    pricingTitle:"Тарифы",
    plans:[
      {name:"Support", price:"400€/мес", features:["Мониторинг 24/7","Реакция < 15 мин","Тикеты/чат"]},
      {name:"Dev", price:"35€/ч", features:["Backend/Web","CI/CD pipeline","Код-ревью"]},
      {name:"Enterprise", price:"Custom", features:["SLA 99.95%","Выделенный инженер","Security & Compliance"]},
    ],
    faqTitle:"Частые вопросы",
    faq:[
      ["Как стартуем?","Начинаем с короткого брифа и бесплатного аудита на 1–2 часа."],
      ["Где размещаете?","Любые провайдеры: AWS, GCP, DO, локальные дата-центры."],
      ["Какой стек?","Docker, K8s, Terraform, Prometheus/Grafana, PostgreSQL, React, Node.js."],
    ],
    contactTitle:"Свяжитесь с нами",
    contactSub:"Опишите задачу — вернёмся с предложением и планом работ.",
    form:{email:"Email", msg:"Сообщение", send:"Отправить"},
    footer:"Удалённая поддержка, разработка ПО и IT-консалтинг.",
  },
  en: {
    nav: {services:"Services",cases:"Cases",process:"Process",pricing:"Pricing",faq:"FAQ",contact:"Contact"},
    hero: {
      title:"Remote support, software development & IT consulting",
      sub:"DevOps, automation, 24/7 monitoring & secure infrastructure. Launch faster — scale smarter.",
      cta1:"Get a consultation", cta2:"See services"
    },
    badges: [["< 15 min","response"],["24/7","support"],["ISO-27001","practices"],["SLA 99.95%","reliability"]],
    servicesTitle:"Our Services",
    services:[
      {icon:"bolt", title:"Remote Support", desc:"24/7 monitoring, incidents, alerts, SLO/SLA, SRE approach."},
      {icon:"code", title:"Software Development", desc:"Web & backend, integrations, high-load APIs, CI/CD."},
      {icon:"shield", title:"Security & Compliance", desc:"RBAC, secret management, audits, requirements compliance."},
    ],
    casesTitle:"Case Studies",
    cases:[
      ["FinTech","Release cycle from 7 days to 2 hours with canary deployments & rollbacks."],
      ["E-commerce","Cloud bill reduced by 28% via right-sizing and storage optimization."],
      ["SaaS","Built full Observability — MTTR decreased by 43%."]
    ],
    processTitle:"How we work",
    process:[["Brief","Goals, constraints, context."],["Audit","Infra/code, risks, bottlenecks."],["Plan","Timeline, estimate, priorities."],["Delivery","CI/CD, IaC, security, monitoring."]],
    pricingTitle:"Pricing",
    plans:[
      {name:"Support", price:"400€/mo", features:["24/7 Monitoring","< 15 min response","Tickets/chat"]},
      {name:"Dev", price:"35€/h", features:["Backend/Web","CI/CD pipeline","Code review"]},
      {name:"Enterprise", price:"Custom", features:["SLA 99.95%","Dedicated engineer","Security & Compliance"]},
    ],
    faqTitle:"FAQ",
    faq:[
      ["How do we start?","Short brief + free 1–2h audit."],
      ["Where do you deploy?","Any providers: AWS, GCP, DO, on-prem."],
      ["What stack?","Docker, K8s, Terraform, Prometheus/Grafana, PostgreSQL, React, Node.js."],
    ],
    contactTitle:"Contact us",
    contactSub:"Describe your task — we’ll get back with a proposal and plan.",
    form:{email:"Email", msg:"Message", send:"Send"},
    footer:"Remote support, software development & IT consulting.",
  }
};

export default function App(){
  const [lang,setLang]=useState("ru");
  const [dark,setDark]=useState(false);
  const t=T[lang];

  return (
    <div className={dark?"dark":""}>
      <div className="min-h-screen bg-white text-slate-800 dark:bg-slate-950 dark:text-slate-100">
        <Navbar lang={lang} setLang={setLang} dark={dark} setDark={setDark} t={t}/>
        <Hero t={t}/>
        <Badges t={t}/>
        <SectionServices t={t}/>
        <SectionCases t={t}/>
        <SectionProcess t={t}/>
        <SectionPricing t={t}/>
        <SectionFAQ t={t}/>
        <SectionContact t={t}/>
        <Footer t={t}/>
      </div>
    </div>
  );
}

/* NAV */
function Navbar({lang,setLang,dark,setDark,t}){
  return (
    <header className="sticky top-0 z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur border-b">
      <nav className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <a href="#" className="font-bold text-xl text-indigo-700 dark:text-indigo-400">NovaIT</a>
        <ul className="hidden md:flex gap-6 text-sm">
          <li><a href="#services" className="hover:text-indigo-600">{t.nav.services}</a></li>
          <li><a href="#cases" className="hover:text-indigo-600">{t.nav.cases}</a></li>
          <li><a href="#process" className="hover:text-indigo-600">{t.nav.process}</a></li>
          <li><a href="#pricing" className="hover:text-indigo-600">{t.nav.pricing}</a></li>
          <li><a href="#faq" className="hover:text-indigo-600">{t.nav.faq}</a></li>
          <li><a href="#contact" className="hover:text-indigo-600">{t.nav.contact}</a></li>
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={()=>setLang(lang==="ru"?"en":"ru")} className="px-3 py-1 rounded border text-sm">{lang.toUpperCase()}</button>
          <button onClick={()=>setDark(!dark)} className="p-2 rounded border">{dark?Ic.sun():Ic.moon()}</button>
        </div>
      </nav>
    </header>
  );
}

/* HERO */
function Hero({t}){
  return (
    <section className="px-6 py-16 md:py-24 text-center bg-gradient-to-b from-indigo-50 to-white dark:from-slate-900 dark:to-slate-950">
      <h1 className="text-4xl md:text-6xl font-extrabold">{t.hero.title}</h1>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">{t.hero.sub}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="#contact" className="px-6 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700">{t.hero.cta1}</a>
        <a href="#services" className="px-6 py-3 rounded-xl border hover:bg-slate-50 dark:hover:bg-slate-900">{t.hero.cta2}</a>
      </div>
    </section>
  );
}

/* BADGES */
function Badges({t}){
  return (
    <section className="px-6 py-6">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3">
        {t.badges.map(([v,l])=>(
          <div key={l} className="rounded-2xl border px-4 py-3 bg-white dark:bg-slate-900 flex items-center justify-between">
            <span className="text-xl font-bold text-indigo-700 dark:text-indigo-400">{v}</span>
            <span className="text-slate-500 dark:text-slate-400 text-sm">{l}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* SERVICES */
function SectionServices({t}){
  const iconMap = {bolt:Ic.bolt(), code:Ic.code(), shield:Ic.shield()};
  return (
    <section id="services" className="px-6 py-16 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center">{t.servicesTitle}</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {t.services.map(s=>(
            <div key={s.title} className="rounded-3xl border bg-white dark:bg-slate-950 p-6 hover:shadow-lg transition">
              <div className="h-12 w-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-4">{iconMap[s.icon]}</div>
              <h3 className="font-semibold text-xl">{s.title}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* CASES */
function SectionCases({t}){
  return (
    <section id="cases" className="px-6 py-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center">{t.casesTitle}</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {t.cases.map(([name,txt])=>(
            <div key={name} className="rounded-3xl border bg-white dark:bg-slate-900 p-6">
              <div className="text-sm text-slate-500">{name}</div>
              <p className="mt-2">{txt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* PROCESS */
function SectionProcess({t}){
  return (
    <section id="process" className="px-6 py-16 bg-white dark:bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center">{t.processTitle}</h2>
        <div className="mt-10 grid md:grid-cols-4 gap-6">
          {t.process.map(([h,d],i)=>(
            <div key={h} className="rounded-2xl border p-5 bg-white dark:bg-slate-900">
              <div className="h-8 w-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">{i+1}</div>
              <h4 className="mt-3 font-semibold">{h}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* PRICING */
function SectionPricing({t}){
  return (
    <section id="pricing" className="px-6 py-16 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center">{t.pricingTitle}</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {t.plans.map(p=>(
            <div key={p.name} className="rounded-2xl border bg-white dark:bg-slate-950 p-6">
              <div className="flex items-baseline justify-between">
                <h3 className="font-semibold text-xl">{p.name}</h3>
                <div className="text-2xl text-indigo-600 dark:text-indigo-400">{p.price}</div>
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {p.features.map(f=>(
                  <li key={f} className="flex items-center gap-2"><span className="text-indigo-600">{Ic.check()}</span>{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* FAQ */
function SectionFAQ({t}){
  return (
    <section id="faq" className="px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center">{t.faqTitle}</h2>
        <div className="mt-8 divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl border bg-white dark:bg-slate-900">
          {t.faq.map(([q,a])=>(
            <div key={q} className="p-5">
              <div className="font-semibold">{q}</div>
              <div className="text-slate-600 dark:text-slate-300 mt-1">{a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* CONTACT */
function SectionContact({t}){
  const FORM="https://formspree.io/f/xqadqbqg";
  return (
    <section id="contact" className="px-6 py-16 bg-slate-50 dark:bg-slate-900">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-2xl font-bold">{t.contactTitle}</h3>
          <p className="mt-2 text-slate-600 dark:text-slate-300">{t.contactSub}</p>
          <ul className="mt-6 space-y-2 text-sm">
            <li>✉️ info@novait.store</li>
            <li>🌐 novait.store</li>
            <li>🕒 24/7 support</li>
          </ul>
        </div>
        <form action={FORM} method="POST" className="bg-white dark:bg-slate-950 rounded-3xl border p-6 space-y-4">
          <input name="email" type="email" required className="w-full border rounded p-3 bg-transparent" placeholder={t.form.email}/>
          <textarea name="message" rows="4" className="w-full border rounded p-3 bg-transparent" placeholder={t.form.msg}></textarea>
          <input type="hidden" name="_subject" value="Заявка с novait.store" />
          <input type="hidden" name="_captcha" value="false" />
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded">{t.form.send}</button>
        </form>
      </div>
    </section>
  );
}

/* FOOTER */
function Footer({t}){
  return (
    <footer className="py-8 bg-slate-900 text-slate-300 text-center">
      <div className="text-sm">{t.footer}</div>
      <div className="text-xs text-slate-500 mt-1">© {new Date().getFullYear()} NovaIT</div>
    </footer>
  );
}
