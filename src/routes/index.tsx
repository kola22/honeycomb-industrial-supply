import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Check, Factory, Hexagon, MapPin, Menu, MessageCircle, Phone, Send, ShieldCheck, Truck, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { company, products, equipment, enquiryUrl } from "@/lib/catalog";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Костя К — щебень, отсев и аренда техники в Ростове" },
    { name: "description", content: "Гранитный и известняковый щебень, отсев от производителя. Аренда экскаватора, самосвала и погрузчика. Доставка по Ростову и области, работа с НДС." },
    { property: "og:title", content: "Костя К — материалы и техника для строительства" },
    { property: "og:description", content: "Щебень, отсев и аренда спецтехники в Ростове. Собственное производство, быстрая отгрузка и доставка." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});
const nav = [{ href: "#products", label: "Продукция" }, { href: "#equipment", label: "Аренда техники" }, { href: "#about", label: "О компании" }, { href: "#contacts", label: "Контакты" }];
const reasons = [
  { icon: Factory, title: "Собственное производство", text: "Контролируем качество материалов на каждом этапе производства." },
  { icon: Truck, title: "Доставка до объекта", text: "Привезём материалы по Ростову и Ростовской области." },
  { icon: ShieldCheck, title: "Работаем с НДС", text: "Полный комплект документов для вашего бизнеса." },
  { icon: Zap, title: "Быстрая отгрузка", text: "Согласуем удобное время и подготовим заказ без лишних ожиданий." },
];
function Cube({ index, reduced }: { index: number; reduced: boolean }) {
  return <motion.svg aria-hidden="true" className={`cube cube-${index}`} viewBox="0 0 60 70" animate={reduced ? {} : { y: [0, -7, 0], rotate: [0, 3, 0] }} transition={{ duration: 5 + index, repeat: Infinity, ease: "easeInOut", delay: index * .5 }}><path d="M30 0 60 17.5 30 35 0 17.5Z" className="fill-cube-light"/><path d="M0 17.5 30 35 30 70 0 52.5Z" className="fill-cube-medium"/><path d="M30 35 60 17.5 60 52.5 30 70Z" className="fill-cube-dark"/></motion.svg>;
}
function Index() {
  const reduced = useReducedMotion() ?? false;
  const [menuOpen, setMenuOpen] = useState(false);
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState("");
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const formRef = useRef<HTMLFormElement>(null);
  const items = [...products, ...equipment];
  function selectItem(label: string) {
    setComment(`Интересует: ${label}. `);
    document.getElementById("contacts")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    formRef.current?.querySelector("input")?.focus({ preventScroll: true });
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const url = enquiryUrl(String(data.get("name") ?? ""), String(data.get("phone") ?? ""), comment);
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus("Заявка подготовлена. Подтвердите отправку сообщения в WhatsApp.");
  }
  return <>
    <header className="site-header"><div className="site-container header-inner">
      <a href="#" className="wordmark" aria-label="Костя К — на главную"><Hexagon strokeWidth={2.5}/>{company.name}<span className="text-primary">.</span></a>
      <nav aria-label="Основное меню" className={`main-nav ${menuOpen ? "menu-open" : ""}`}>{nav.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>)}</nav>
      <div className="header-contact"><a className="header-phone" href={`tel:${company.phone}`}>{company.displayPhone}</a><Button variant="graphite" asChild><a href="#contacts">Оставить заявку <ArrowUpRight/></a></Button></div>
      <Button className="mobile-menu" variant="ghost" size="icon" aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</Button>
    </div></header>
    <main>
      <section className="hero" onMouseMove={event => { if (!reduced && window.innerWidth > 700) { const box = event.currentTarget.getBoundingClientRect(); setParallax({ x: (event.clientX - box.left - box.width / 2) * .008, y: (event.clientY - box.top - box.height / 2) * .008 }); } }} onMouseLeave={() => setParallax({ x: 0, y: 0 })}>
        <div className="hero-kicker"><MapPin/> Ростов и Ростовская область <span className="text-primary"> / </span> От производителя</div>
        <div className="honeycomb">
          {items.map((item, index) => <motion.div key={item.id} className={`hex hex-${index}`} initial={reduced ? false : { opacity: 0, scale: .7 }} animate={{ opacity: 1, scale: 1, x: parallax.x, y: parallax.y }} transition={{ delay: index * .075, duration: .5 }} whileHover={reduced ? {} : { y: parallax.y - 7 }}>
            <div className="hex-inner"><img className="hex-photo" src={item.image} width={768} height={512} alt={'fraction' in item ? `${item.name} ${item.fraction} мм` : `Аренда: ${item.name}`} loading={index > 2 ? "lazy" : "eager"}/><div className="hex-label"><span>{'fraction' in item ? item.name : "Аренда техники"}</span><strong>{'fraction' in item ? `${item.fraction} мм` : item.name}</strong></div><div className="hex-description"><span>{item.description}</span><Button variant="link" className="hex-price" onClick={() => selectItem('fraction' in item ? `${item.name} ${item.fraction}` : `Аренда: ${item.name}`)}>Узнать цену <ArrowUpRight/></Button></div></div>
            <svg className="hex-outline" viewBox="0 0 196 218" aria-hidden="true"><polygon points="98,1 195,55 195,163 98,217 1,163 1,55"/></svg>
          </motion.div>)}
          <motion.div className="hex hex-logo" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }}><div className="hex-inner"><Hexagon className="logo-symbol"/><strong>{company.name}</strong><small>Основа вашего проекта</small></div><svg className="hex-outline" viewBox="0 0 196 218" aria-hidden="true"><polygon points="98,1 195,55 195,163 98,217 1,163 1,55"/></svg></motion.div>
          {[0,1,2,3,4].map(index => <Cube key={index} index={index} reduced={reduced}/>)}
        </div>
        <div className="site-container"><h1 className="hero-title">Щебень, отсев и аренда<br className="hidden sm:block"/> техники <span>в Ростове</span></h1><p className="hero-copy">Надёжные материалы. Мощная техника. Всё для вашего строительства.</p><div className="hero-actions"><Button variant="industrial" asChild><a href={`tel:${company.phone}`}><Phone/> Позвонить</a></Button><Button variant="outline" asChild><a href="#contacts">Рассчитать стоимость <ArrowUpRight/></a></Button></div><div className="hero-footnote"><span><Check/> Своё производство</span><span><Check/> Доставка на объект</span><span><Check/> Работаем с НДС</span></div></div>
      </section>
      <section id="products" className="section"><div className="site-container"><div className="section-top"><div><div className="section-index">01 / Материалы</div><h2>Основа для больших дел</h2></div><p className="section-intro">Щебень и отсев собственного производства.<br/>Подберём фракцию под задачи вашего объекта.</p></div><div className="product-grid">{products.map(item => <article className="product-card" key={item.id}><div className="product-image"><img src={item.image} width={768} height={512} loading="lazy" alt={`${item.name}, фракция ${item.fraction}`}/><span className="fraction-tag">Фракция {item.fraction} мм</span></div><div className="product-body"><h3>{item.name}</h3><p className="fraction">{item.fraction}<span className="text-xs text-muted-foreground"> мм</span></p><p className="product-tags">{item.tags}</p><div className="product-bottom"><span>{item.price}</span><Button variant="ghost" size="icon" aria-label={`Узнать цену: ${item.name} ${item.fraction}`} onClick={() => selectItem(`${item.name} ${item.fraction} мм`)}><ArrowUpRight/></Button></div></div></article>)}</div></div></section>
      <section id="equipment" className="section"><div className="site-container"><div className="section-top"><div><div className="section-index">02 / Спецтехника</div><h2>Техника, которая работает</h2></div><p className="section-intro">Для земляных работ, погрузки и перевозки.<br/>Условия и доступность — по вашему запросу.</p></div><div className="equipment-grid">{equipment.map(item => <article className="product-card equipment-card" key={item.id}><div className="product-image"><img src={item.image} width={512} height={768} alt={item.name} loading="lazy"/></div><div className="product-body"><h3>{item.name}</h3><p className="product-tags">{item.description}</p><p className="equipment-spec">{item.specification}</p><div className="product-bottom"><span>{item.price}</span><Button variant="ghost" onClick={() => selectItem(`Аренда: ${item.name}`)}>Узнать цену <ArrowUpRight/></Button></div></div></article>)}</div></div></section>
      <section id="about" className="section reasons-section"><div className="site-container"><div className="section-index">03 / Почему мы</div><h2>Крепкая основа. Честный подход.</h2><div className="reason-grid">{reasons.map(reason => <div key={reason.title}><reason.icon className="reason-icon" strokeWidth={1.5}/><h3>{reason.title}</h3><p>{reason.text}</p></div>)}</div></div></section>
      <section id="order" className="section"><div className="site-container"><div className="section-index">04 / Как заказать</div><h2>От заявки до вашего объекта</h2><div className="steps">{[{ title: "Оставьте заявку", text: "Позвоните или напишите нам. Расскажите, что нужно и куда доставить." },{ title: "Получите расчёт", text: "Подберём материалы или технику, согласуем стоимость и сроки." },{ title: "Встречайте доставку", text: "Подготовим заказ и доставим на объект в согласованное время." }].map((step,index) => <div className="step" key={step.title}><div className="step-number">0{index + 1}</div><h3>{step.title}</h3><p>{step.text}</p></div>)}</div></div></section>
      <section id="contacts" className="section"><div className="site-container contact-layout"><div><div className="section-index">05 / На связи</div><h2>Обсудим ваш проект?</h2><a className="contact-phone" href={`tel:${company.phone}`}>{company.displayPhone}</a><div className="contact-messengers"><Button variant="outline" asChild><a href={enquiryUrl("", "", "Хочу узнать стоимость.")} target="_blank" rel="noopener noreferrer"><MessageCircle/> WhatsApp <ArrowUpRight/></a></Button><Button variant="outline" asChild><a href={`https://t.me/+${company.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer"><Send/> Telegram <ArrowUpRight/></a></Button></div><div className="contact-address"><MapPin size={16}/> Ростов-на-Дону · Доставка по области</div><iframe className="map-frame" title="Карта Ростова-на-Дону" src="https://www.openstreetmap.org/export/embed.html?bbox=39.61%2C47.17%2C39.83%2C47.30&layer=mapnik" loading="lazy"/></div><form className="contact-form" ref={formRef} onSubmit={submit}><h3>Рассчитать стоимость</h3><p>Расскажите, что вам нужно. Обсудим объём, доставку и удобные сроки.</p><label className="field">Ваше имя<input name="name" required autoComplete="name" placeholder="Как к вам обращаться" maxLength={100}/></label><label className="field">Телефон<input name="phone" type="tel" required autoComplete="tel" placeholder="+7 (___) ___-__-__" pattern="[+0-9()\s\-]{10,20}" title="Введите номер телефона от 10 до 20 символов"/></label><label className="field">Что вас интересует?<textarea name="comment" value={comment} onChange={event => setComment(event.target.value)} placeholder="Материал, объём, адрес доставки или вид техники" maxLength={2000}/></label><label className="consent"><input type="checkbox" required/>Согласен на передачу указанных данных в WhatsApp для обработки моей заявки.</label><Button variant="industrial" type="submit" className="h-11 w-full">Отправить в WhatsApp <ArrowUpRight/></Button>{status && <p role="status" className="form-status">{status}</p>}</form></div></section>
    </main>
    <footer className="site-footer"><div className="site-container footer-inner"><a href="#" className="wordmark"><Hexagon/>{company.name}<span className="text-primary">.</span></a><p>Щебень, отсев и спецтехника. Ростов-на-Дону.</p><p>© 2026 {company.name}</p><Button variant="ghost" asChild size="icon"><a href="#" aria-label="Наверх"><ArrowDown className="rotate-180"/></a></Button></div></footer>
    <Button variant="industrial" asChild size="icon" className="mobile-call"><a href={`tel:${company.phone}`} aria-label="Позвонить в Костя К"><Phone/></a></Button>
  </>;
}
