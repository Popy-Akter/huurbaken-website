 "use client";
import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowRight, Check, ChevronDown, House, Menu, ShieldCheck, Clock3, FileText, Building2, X } from "lucide-react";

type Lang = "nl" | "en";
const copy = {
 nl: {
  nav: ["Werkwijze", "Voor eigenaren", "Veelgestelde vragen"], cta: "Bespreek uw pand",
  eyebrow: "RECHTSTREEKS KOPEN · ZONDER GEDOE",
  title: "Uw verhuurde woning verkopen? Dat kan eenvoudiger.",
  intro: "Huurbaken koopt verhuurde woningen en gebouwen rechtstreeks van hun eigenaar. Met oog voor uw situatie, uw huurder en een helder proces.",
  primary: "Ontvang een vrijblijvend voorstel", secondary: "Ontdek hoe het werkt",
  trust: ["Ook met zittende huurders", "Persoonlijk contact", "Duidelijkheid vanaf dag één"],
  stat1: "Een helder traject", stat2: "Geen openbare verkoop", stat3: "Uw situatie staat centraal",
  sectionEyebrow: "EEN ANDERE MANIER VAN VERKOPEN", sectionTitle: "Verkoop op een manier die bij u past.",
  sectionText: "Een verhuurde woning verkopen vraagt om een andere aanpak. Wij kijken verder dan alleen stenen en cijfers. We luisteren naar uw plannen en nemen de tijd om uw eigendom goed te begrijpen.",
  stepsTitle: "In drie duidelijke stappen", stepsSub: "Geen ingewikkelde route. U weet steeds waar u aan toe bent.",
  steps: [
   ["01", "Vertel ons over uw pand", "Vul het korte formulier in. Een eerste indicatie is genoeg om het gesprek te starten."],
   ["02", "We bekijken de mogelijkheden", "We nemen persoonlijk contact op en bespreken de woning, de huursituatie en uw wensen."],
   ["03", "U beslist in alle rust", "U ontvangt een helder voorstel. U bepaalt zelf of u verder wilt." ]
  ],
  typesTitle: "Voor verschillende soorten vastgoed", types: ["Appartementen met huurders", "Verhuurde eengezinswoningen", "Kleine wooncomplexen en gebouwen"],
  whyTitle: "Waarom eigenaren met Huurbaken praten", benefits: [
   ["Een discreet proces", "Geen kijkdagen of openbare advertenties nodig."],
   ["Respect voor huurders", "We houden rekening met bestaande huurafspraken en bewoners."],
   ["Rechtstreeks contact", "U spreekt met mensen die uw situatie begrijpen."],
   ["Geen druk om te beslissen", "Een gesprek of voorstel verplicht u tot niets."]
  ],
  quote: "Uw vastgoed heeft een verhaal. We beginnen met luisteren.",
  faqTitle: "Veelgestelde vragen", faqs: [
   ["Koopt Huurbaken ook woningen met huurders?", "Ja. We richten ons juist op verhuurde woningen en gebouwen. Bestaande huurafspraken bespreken we zorgvuldig."],
   ["Moet mijn woning in perfecte staat zijn?", "Nee. Vertel ons gewoon wat u bezit. We bekijken samen of er mogelijkheden zijn."],
   ["Ben ik verplicht om te verkopen na een aanvraag?", "Nee. Een eerste gesprek en een eventueel voorstel zijn volledig vrijblijvend."],
   ["Hoe snel hoor ik iets?", "We streven ernaar om binnen twee werkdagen persoonlijk te reageren."]
  ],
  formEyebrow: "VRIJBLIJVEND KENNISMAKEN", formTitle: "Vertel ons over uw eigendom.",
  formText: "Laat uw gegevens achter. We nemen persoonlijk contact met u op om uw situatie te bespreken.",
  name: "Naam", email: "E-mailadres", phone: "Telefoonnummer", property: "Type vastgoed", select: "Selecteer een type", apartment: "Appartement", house: "Eengezinswoning", building: "Woongebouw / meerdere units", other: "Anders",
  city: "Plaats / postcode", message: "Wat kunnen we alvast weten? (optioneel)", consent: "Ik geef toestemming om contact met mij op te nemen over mijn aanvraag.", submit: "Verstuur mijn aanvraag",
  formNote: "Uw gegevens worden alleen gebruikt om contact met u op te nemen over uw aanvraag.",
  success: "Bedankt. Uw aanvraag is klaar om te versturen.", successSub: "In deze demo wordt uw e-mailprogramma geopend met uw ingevulde gegevens.",
  footerLine: "Een zorgvuldige stap voor uw vastgoed.", footerLinks: ["Privacy", "Contact"],
  mobileCta: "Aanvraag starten"
 },
 en: {
  nav: ["How it works", "For owners", "FAQs"], cta: "Discuss your property",
  eyebrow: "DIRECT PURCHASE · NO UNNECESSARY HASSLE",
  title: "Selling a rented property? It can be simpler.",
  intro: "Huurbaken buys rented homes and buildings directly from their owners. With care for your situation, your tenants and a clear process.",
  primary: "Request a no-obligation proposal", secondary: "See how it works",
  trust: ["Existing tenants are welcome", "Personal contact", "Clarity from day one"],
  stat1: "A clear process", stat2: "No public listing", stat3: "Your situation comes first",
  sectionEyebrow: "A DIFFERENT WAY TO SELL", sectionTitle: "A sale that works for you.",
  sectionText: "Selling a rented property calls for a different approach. We look beyond bricks and figures. We listen to your plans and take the time to understand your property.",
  stepsTitle: "Three straightforward steps", stepsSub: "No complicated process. You always know what comes next.",
  steps: [
   ["01", "Tell us about your property", "Complete the short form. An initial overview is enough to start the conversation."],
   ["02", "We explore the options", "We get in touch personally and discuss the property, tenancy and what matters to you."],
   ["03", "You decide in your own time", "You receive a clear proposal. It is entirely your choice whether to proceed."]
  ],
  typesTitle: "Different kinds of property", types: ["Apartments with tenants", "Rented family homes", "Small residential buildings and portfolios"],
  whyTitle: "Why owners speak with Huurbaken", benefits: [
   ["A discreet process", "No viewings or public advertisements are required."],
   ["Respect for tenants", "We take existing tenancy agreements and residents into account."],
   ["Direct communication", "You speak with people who take time to understand your situation."],
   ["No pressure to decide", "A conversation or proposal does not commit you to anything."]
  ],
  quote: "Your property has a story. We start by listening.",
  faqTitle: "Frequently asked questions", faqs: [
   ["Does Huurbaken buy properties with tenants?", "Yes. We focus on rented homes and buildings. Existing tenancy agreements are carefully discussed."],
   ["Does my property need to be in perfect condition?", "No. Simply tell us what you own. We can explore whether there is a fit."],
   ["Am I obliged to sell after making an enquiry?", "No. An initial conversation and any proposal are completely non-binding."],
   ["How soon will I hear back?", "We aim to respond personally within two business days."]
  ],
  formEyebrow: "A NO-OBLIGATION CONVERSATION", formTitle: "Tell us about your property.",
  formText: "Leave your details and we will personally get in touch to discuss your situation.",
  name: "Name", email: "Email address", phone: "Phone number", property: "Property type", select: "Choose a type", apartment: "Apartment", house: "Family home", building: "Residential building / multiple units", other: "Other",
  city: "City / postcode", message: "What else should we know? (optional)", consent: "I agree to be contacted about my enquiry.", submit: "Send my enquiry",
  formNote: "Your details will only be used to contact you about this enquiry.",
  success: "Thank you. Your enquiry is ready to send.", successSub: "In this demo, your email app will open with your details filled in.",
  footerLine: "A considered next step for your property.", footerLinks: ["Privacy", "Contact"],
  mobileCta: "Start enquiry"
 }
};
export default function Home() {
 const [lang,setLang] = useState<Lang>("nl");
 const [menu,setMenu] = useState(false);
 const [openFaq,setOpenFaq] = useState<number | null>(0);
 const [sent,setSent] = useState(false);\n const [submitting,setSubmitting] = useState(false);\n const [formError,setFormError] = useState("");
 const t = copy[lang];
 const [form,setForm] = useState({name:"",email:"",phone:"",property:"",city:"",message:"",consent:false});
 const update = (key:string,value:string|boolean) => setForm(p=>({...p,[key]:value}));
 const mailBody = useMemo(()=>`Name: ${form.name}\\nEmail: ${form.email}\\nPhone: ${form.phone}\\nProperty type: ${form.property}\\nCity / postcode: ${form.city}\\nMessage: ${form.message}`, [form]);
 async function submit(e:React.FormEvent) {
  e.preventDefault();
  if(!form.consent) return;
  setSubmitting(true); setFormError(""); setSent(false);
  try {
   const response = await fetch("/api/leads", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(form) });
   const result = await response.json();
   if(!response.ok) throw new Error(result.error || "Something went wrong.");
   setSent(true);
   setForm({name:"",email:"",phone:"",property:"",city:"",message:"",consent:false});
  } catch(error) {
   setFormError(error instanceof Error ? error.message : "Something went wrong.");
  } finally { setSubmitting(false); }
 }
 return <main>
  <header className="header">
   <a className="brand" href="#" aria-label="Huurbaken home"><span className="brand-mark"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 19.5 20 7l15 12.5V34H5Z" fill="none" stroke="currentColor" strokeWidth="2.3"/><path d="M14 34V22h12v12M2.5 20 20 5.5 37.5 20" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/><path d="M20 15v4" stroke="#C77C55" strokeWidth="2.5" strokeLinecap="round"/></svg></span><span>huur<span>baken</span></span></a>
   <nav className={menu?"nav open":"nav"}>{t.nav.map((n,i)=><a key={n} href={["#werkwijze","#eigenaren","#faq"][i]} onClick={()=>setMenu(false)}>{n}</a>)}<a className="nav-cta" href="#contact">{t.cta}<ArrowRight size={15}/></a></nav>
   <div className="header-actions"><button className="lang" onClick={()=>setLang(lang==="nl"?"en":"nl")} aria-label="Switch language">{lang==="nl"?"EN":"NL"} <span>⌄</span></button><button className="menu-btn" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button></div>
  </header>

  <section className="hero">
   <div className="hero-copy">
    <div className="eyebrow"><span className="eyebrow-line"/>{t.eyebrow}</div>
    <h1>{t.title}</h1>
    <p className="hero-intro">{t.intro}</p>
    <div className="hero-actions"><a className="button primary" href="#contact">{t.primary}<ArrowRight size={17}/></a><a className="text-link" href="#werkwijze">{t.secondary}<ArrowDownRight size={17}/></a></div>
    <div className="trust-row">{t.trust.map(x=><span key={x}><Check size={14}/>{x}</span>)}</div>
   </div>
   <div className="hero-visual">
    <div className="hero-photo" role="img" aria-label="Warm, light-filled European residential building with green courtyard" />
    <div className="photo-label"><span className="label-dot"/> {lang==="nl"?"VASTGOED, MET AANDACHT BEKEKEN":"PROPERTY, CONSIDERED WITH CARE"}</div>
    <div className="floating-card"><span className="card-icon"><House size={19}/></span><div><strong>{lang==="nl"?"Uw pand. Uw tempo.":"Your property. Your pace."}</strong><small>{lang==="nl"?"Een persoonlijk gesprek begint hier.":"A personal conversation starts here."}</small></div><ArrowUpRightIcon/></div>
   </div>
  </section>

  <section className="metrics"><div><strong>01</strong><span>{t.stat1}</span></div><div><strong>02</strong><span>{t.stat2}</span></div><div><strong>03</strong><span>{t.stat3}</span></div></section>

  <section className="intro-section" id="eigenaren">
   <div className="section-kicker">{t.sectionEyebrow}</div><div className="intro-grid"><h2>{t.sectionTitle}</h2><p>{t.sectionText}</p></div>
   <div className="type-strip">{t.types.map((x,i)=><div key={x}><span>0{i+1}</span><p>{x}</p><ArrowUpRightIcon/></div>)}</div>
  </section>

  <section className="steps-section" id="werkwijze">
   <div className="steps-heading"><div><div className="section-kicker">{lang==="nl"?"ZO WERKT HET":"HOW IT WORKS"}</div><h2>{t.stepsTitle}</h2></div><p>{t.stepsSub}</p></div>
   <div className="steps-grid">{t.steps.map((s,i)=><article className="step-card" key={s[0]}><div className="step-top"><span>{s[0]}</span>{i===0?<FileText/>:i===1?<Building2/>:<ShieldCheck/>}</div><h3>{s[1]}</h3><p>{s[2]}</p><div className="step-rule"/></article>)}</div>
  </section>

  <section className="why-section">
   <div className="why-image"><div className="why-image-note"><span>H</span><p>{t.quote}</p></div></div>
   <div className="why-content"><div className="section-kicker">{lang==="nl"?"WAAROM HUURBAKEN":"WHY HUURBAKEN"}</div><h2>{t.whyTitle}</h2><div className="benefits">{t.benefits.map((b,i)=><div className="benefit" key={b[0]}><span>0{i+1}</span><div><h3>{b[0]}</h3><p>{b[1]}</p></div></div>)}</div></div>
  </section>

  <section className="faq-section" id="faq"><div className="faq-title"><div className="section-kicker">{lang==="nl"?"GOED OM TE WETEN":"GOOD TO KNOW"}</div><h2>{t.faqTitle}</h2></div><div className="faq-list">{t.faqs.map((f,i)=><div className="faq-item" key={f[0]}><button onClick={()=>setOpenFaq(openFaq===i?null:i)}><span>{f[0]}</span><ChevronDown className={openFaq===i?"rotated":""}/></button>{openFaq===i&&<p>{f[1]}</p>}</div>)}</div></section>

  <section className="contact-section" id="contact">
   <div className="contact-copy"><div className="section-kicker">{t.formEyebrow}</div><h2>{t.formTitle}</h2><p>{t.formText}</p><div className="contact-promise"><Clock3/><span>{lang==="nl"?"We reageren doorgaans binnen twee werkdagen.":"We usually respond within two business days."}</span></div></div>
   <form className="lead-form" onSubmit={submit}>
    <div className="form-row"><label>{t.name}<input required value={form.name} onChange={e=>update("name",e.target.value)} placeholder={lang==="nl"?"Uw volledige naam":"Your full name"}/></label><label>{t.email}<input required type="email" value={form.email} onChange={e=>update("email",e.target.value)} placeholder="naam@voorbeeld.nl"/></label></div>
    <div className="form-row"><label>{t.phone}<input required type="tel" value={form.phone} onChange={e=>update("phone",e.target.value)} placeholder="+31 6 1234 5678"/></label><label>{t.property}<select required value={form.property} onChange={e=>update("property",e.target.value)}><option value="">{t.select}</option><option>{t.apartment}</option><option>{t.house}</option><option>{t.building}</option><option>{t.other}</option></select></label></div>
    <label>{t.city}<input required value={form.city} onChange={e=>update("city",e.target.value)} placeholder={lang==="nl"?"Bijv. Utrecht, 3511":"e.g. Utrecht, 3511"}/></label>
    <label>{t.message}<textarea rows={3} value={form.message} onChange={e=>update("message",e.target.value)} placeholder={lang==="nl"?"Vertel iets over uw woning of huursituatie...":"Tell us a little about the property or tenancy..."}/></label>
    <label className="consent"><input type="checkbox" checked={form.consent} onChange={e=>update("consent",e.target.checked)}/><span>{t.consent}</span></label>
    <button className="button form-submit" type="submit" disabled={submitting}>{submitting?(lang==="nl"?"Verzenden...":"Sending..."):t.submit}<ArrowRight size={17}/></button>
    <p className="form-note">{t.formNote}</p>{sent&&<p className="success-note"><Check size={15}/>{lang==="nl"?"Uw aanvraag is succesvol verzonden.":"Your enquiry was sent successfully."}</p>}{formError&&<p className="error-note">{formError}</p>}
   </form>
  </section>

  <footer className="footer"><div className="footer-top"><a className="brand footer-brand" href="#"><span className="brand-mark"><svg viewBox="0 0 40 40"><path d="M5 19.5 20 7l15 12.5V34H5Z" fill="none" stroke="currentColor" strokeWidth="2.3"/><path d="M14 34V22h12v12M2.5 20 20 5.5 37.5 20" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/></svg></span><span>huur<span>baken</span></span></a><p>{t.footerLine}</p><a className="footer-contact" href="#contact">{t.cta}<ArrowRight size={15}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Huurbaken. {lang==="nl"?"Alle rechten voorbehouden.":"All rights reserved."}</span><span>Concept website · Huurbaken</span></div></footer>
  <a className="mobile-sticky" href="#contact">{t.mobileCta}<ArrowRight size={16}/></a>
 </main>
}
function ArrowUpRightIcon(){return <ArrowRight className="arrow-up-right" size={17}/>}
