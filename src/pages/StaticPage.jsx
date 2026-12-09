import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Target,
  Headphones,
  Send,
  Globe2
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const pageCopy = {
  en: {
    home: "Home",
    about: "About us",
    contact: "Contact us",
    aboutEyebrow: "OUR STORY",
    aboutTitle: "Technology should move",
    aboutAccent: "you forward.",
    aboutLead: "Computer Core is built around a simple idea: make discovering technology clearer, easier and more inspiring.",
    aboutBody: "From everyday essentials to powerful computing and gaming gear, our goal is to bring useful technology into one focused shopping experience. We believe a good store should help people compare, understand and choose with confidence.",
    mission: "Our mission",
    missionText: "Make technology easier to discover and choose.",
    vision: "Our approach",
    visionText: "A focused catalogue, clear product presentation and a thoughtful shopping journey.",
    values: "What matters to us",
    valuesText: "Clarity, usefulness, consistency and a customer-first experience.",
    cta: "Explore products",
    contactEyebrow: "WE'RE HERE TO HELP",
    contactTitle: "Let's talk",
    contactAccent: "technology.",
    contactLead: "Have a question about a product or need help finding the right category? Send us a message.",
    name: "Your name",
    email: "Email address",
    subject: "Subject",
    message: "How can we help?",
    send: "Prepare message",
    formNote: "This form is a front-end interface. Message delivery will be enabled after an email service or backend is connected.",
    formReady: "Your message details are ready. Connect an email service or backend to enable delivery.",
    support: "Product guidance",
    supportText: "Tell us what you are looking for and what matters most.",
    store: "Online store",
    storeText: "Browse the collection and explore product categories.",
    response: "Contact form",
    responseText: "Use the form to prepare your message."
  },
  fa: {
    home: "صفحه اصلی",
    about: "درباره ما",
    contact: "تماس با ما",
    aboutEyebrow: "داستان ما",
    aboutTitle: "فناوری باید",
    aboutAccent: "تو را جلو ببرد.",
    aboutLead: "Computer Core با یک ایده ساده شکل گرفته است: کشف و انتخاب فناوری باید شفاف‌تر، آسان‌تر و الهام‌بخش‌تر باشد.",
    aboutBody: "از تجهیزات روزمره تا سیستم‌های قدرتمند کامپیوتری و لوازم گیمینگ، هدف ما گردآوری محصولات کاربردی در یک تجربه خرید منسجم است. یک فروشگاه خوب باید به کاربر کمک کند محصولات را بهتر بشناسد، مقایسه کند و با اطمینان انتخاب کند.",
    mission: "ماموریت ما",
    missionText: "ساده‌تر کردن مسیر کشف و انتخاب فناوری.",
    vision: "رویکرد ما",
    visionText: "ارائه مجموعه‌ای متمرکز، معرفی روشن محصولات و تجربه خریدی منظم.",
    values: "ارزش‌های ما",
    valuesText: "شفافیت، کاربردی بودن، یکپارچگی و توجه به نیاز مشتری.",
    cta: "مشاهده محصولات",
    contactEyebrow: "در کنار شما هستیم",
    contactTitle: "بیایید درباره",
    contactAccent: "فناوری صحبت کنیم.",
    contactLead: "درباره یک محصول سؤال داری یا برای پیدا کردن گزینه مناسب به راهنمایی نیاز داری؟ پیامت را برای ما آماده کن.",
    name: "نام شما",
    email: "آدرس ایمیل",
    subject: "موضوع پیام",
    message: "چطور می‌توانیم کمکتان کنیم؟",
    send: "آماده‌سازی پیام",
    formNote: "این فرم در حال حاضر رابط کاربری سمت فرانت‌اند است. برای ارسال واقعی پیام باید سرویس ایمیل یا بک‌اند به آن متصل شود.",
    formReady: "اطلاعات پیام آماده است. برای فعال شدن ارسال، باید سرویس ایمیل یا بک‌اند متصل شود.",
    support: "راهنمایی محصول",
    supportText: "بگو دنبال چه محصولی هستی و چه ویژگی‌هایی برایت مهم است.",
    store: "فروشگاه آنلاین",
    storeText: "مجموعه محصولات و دسته‌بندی‌ها را بررسی کن.",
    response: "فرم ارتباط",
    responseText: "از فرم برای آماده‌سازی پیام خود استفاده کن."
  },
  ja: {
    home: "Home",
    about: "About us",
    contact: "Contact",
    aboutEyebrow: "OUR STORY",
    aboutTitle: "Technology should move",
    aboutAccent: "you forward.",
    aboutLead: "Computer Core makes discovering and choosing technology clearer and easier.",
    aboutBody: "Explore everyday essentials, computing devices and gaming accessories in one focused shopping experience.",
    mission: "Our mission",
    missionText: "Make technology easier to discover and choose.",
    vision: "Our approach",
    visionText: "A focused catalogue and a thoughtful shopping journey.",
    values: "Our values",
    valuesText: "Clarity, usefulness and customer-first thinking.",
    cta: "Explore products",
    contactEyebrow: "WE'RE HERE TO HELP",
    contactTitle: "Let's talk",
    contactAccent: "technology.",
    contactLead: "Have a product question? Prepare a message using the form below.",
    name: "Your name",
    email: "Email address",
    subject: "Subject",
    message: "How can we help?",
    send: "Prepare message",
    formNote: "Message delivery requires an email service or backend connection.",
    formReady: "Your message details are ready. Connect a delivery service to send it.",
    support: "Product guidance",
    supportText: "Tell us what you are looking for.",
    store: "Online store",
    storeText: "Explore product categories.",
    response: "Contact form",
    responseText: "Prepare your message here."
  },
  zh: {
    home: "首页",
    about: "关于我们",
    contact: "联系我们",
    aboutEyebrow: "我们的故事",
    aboutTitle: "科技让生活",
    aboutAccent: "不断向前。",
    aboutLead: "Computer Core 希望让科技产品的发现与选择变得更清晰、更简单。",
    aboutBody: "从日常数码产品到电脑设备和游戏配件，在一个清晰的购物体验中探索实用科技。",
    mission: "我们的使命",
    missionText: "让科技产品更容易被发现和选择。",
    vision: "我们的方式",
    visionText: "清晰的产品展示与专注的购物体验。",
    values: "我们的价值观",
    valuesText: "清晰、实用、一致，并以客户需求为中心。",
    cta: "浏览商品",
    contactEyebrow: "我们愿意提供帮助",
    contactTitle: "聊聊",
    contactAccent: "科技产品。",
    contactLead: "对产品有疑问？请使用下方表单准备消息。",
    name: "姓名",
    email: "电子邮箱",
    subject: "主题",
    message: "您需要什么帮助？",
    send: "准备消息",
    formNote: "实际发送需要连接邮件服务或后端。",
    formReady: "消息内容已准备好。连接发送服务后即可启用发送。",
    support: "产品咨询",
    supportText: "告诉我们您正在寻找什么。",
    store: "在线商店",
    storeText: "浏览产品类别。",
    response: "联系表单",
    responseText: "在此准备您的消息。"
  }
};

export default function StaticPage({ type = "about" }) {
  const { language, isRTL } = useLanguage();
  const copy = pageCopy[language] || pageCopy.en;
  const isAbout = type === "about";
  const [formStatus, setFormStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormStatus(copy.formReady);
  };

  return (
    <main className={`page-container redesigned-static-page ${isRTL ? "static-rtl" : ""}`}>
      <div className="breadcrumb">
        <Link to="/">{copy.home}</Link>
        <span>/</span>
        <span>{isAbout ? copy.about : copy.contact}</span>
      </div>

      {isAbout ? (
        <>
          <section className="static-hero about-hero">
            <div className="static-hero-copy">
              <span className="static-eyebrow"><Cpu size={15} /> {copy.aboutEyebrow}</span>
              <h1>{copy.aboutTitle} <span>{copy.aboutAccent}</span></h1>
              <p className="static-lead">{copy.aboutLead}</p>
              <p className="static-body-copy">{copy.aboutBody}</p>
              <Link to="/shop" className="primary-button static-cta">
                {copy.cta} {isRTL ? <ArrowLeft size={17} /> : <ArrowRight size={17} />}
              </Link>
            </div>

            <div className="about-visual">
              <div className="about-visual-orbit orbit-one" />
              <div className="about-visual-orbit orbit-two" />
              <div className="about-core-card">
                <span className="about-core-icon"><Cpu size={44} /></span>
                <strong>COMPUTER</strong>
                <b>CORE</b>
                <small>TECHNOLOGY / DISCOVERY / EXPERIENCE</small>
              </div>
              <span className="about-float-tag about-tag-top"><Sparkles size={15} /> Smart choices</span>
              <span className="about-float-tag about-tag-bottom"><ShieldCheck size={15} /> Built around clarity</span>
            </div>
          </section>

          <section className="about-values-grid">
            <article className="about-value-card">
              <span><Target size={21} /></span>
              <h2>{copy.mission}</h2>
              <p>{copy.missionText}</p>
            </article>
            <article className="about-value-card">
              <span><Sparkles size={21} /></span>
              <h2>{copy.vision}</h2>
              <p>{copy.visionText}</p>
            </article>
            <article className="about-value-card">
              <span><ShieldCheck size={21} /></span>
              <h2>{copy.values}</h2>
              <p>{copy.valuesText}</p>
            </article>
          </section>
        </>
      ) : (
        <>
          <section className="static-hero contact-hero">
            <div className="static-hero-copy">
              <span className="static-eyebrow"><MessageCircle size={15} /> {copy.contactEyebrow}</span>
              <h1>{copy.contactTitle} <span>{copy.contactAccent}</span></h1>
              <p className="static-lead">{copy.contactLead}</p>

              <div className="contact-info-cards">
                <article>
                  <span><Headphones size={20} /></span>
                  <div><strong>{copy.support}</strong><small>{copy.supportText}</small></div>
                </article>
                <article>
                  <span><Globe2 size={20} /></span>
                  <div><strong>{copy.store}</strong><small>{copy.storeText}</small></div>
                </article>
                <article>
                  <span><Mail size={20} /></span>
                  <div><strong>{copy.response}</strong><small>{copy.responseText}</small></div>
                </article>
              </div>
            </div>

            <form className="contact-form-card" onSubmit={handleSubmit}>
              <div className="contact-form-heading">
                <span>COMPUTER CORE / CONTACT</span>
                <h2>{copy.contact}</h2>
              </div>

              <label>
                {copy.name}
                <input name="name" type="text" autoComplete="name" required />
              </label>

              <label>
                {copy.email}
                <input name="email" type="email" autoComplete="email" required />
              </label>

              <label>
                {copy.subject}
                <input name="subject" type="text" required />
              </label>

              <label>
                {copy.message}
                <textarea name="message" rows="5" required />
              </label>

              <button type="submit" className="primary-button contact-submit">
                <Send size={16} /> {copy.send} <ArrowUpRight size={16} />
              </button>

              <p className="contact-form-note">{copy.formNote}</p>
              {formStatus && <p className="contact-form-status" role="status">{formStatus}</p>}
            </form>
          </section>
        </>
      )}
    </main>
  );
}