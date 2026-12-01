const EMAIL="hello@mali.example"; // ← put Mali's real email here
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* ---------- artwork (inline SVG, no external images needed) ---------- */
const soap=u=>`<svg class="soap-art" viewBox="0 0 440 300" role="img" aria-label="Mali soap bar"><defs><linearGradient id="t${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--a)"/><stop offset="1" style="stop-color:var(--b)"/></linearGradient><linearGradient id="s${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--b)"/><stop offset="1" style="stop-color:var(--c)"/></linearGradient><clipPath id="k${u}"><rect x="30" y="30" width="380" height="178" rx="58"/></clipPath></defs>
<ellipse cx="220" cy="268" rx="175" ry="16" fill="rgba(11,31,74,.32)" filter="url(#blur)"/>
<rect x="30" y="52" width="380" height="178" rx="58" fill="url(#s${u})"/>
<rect x="30" y="30" width="380" height="178" rx="58" fill="url(#t${u})" filter="url(#bevel)"/>
<g clip-path="url(#k${u})"><rect class="shine" x="-190" y="10" width="120" height="220" fill="url(#sh)" transform="skewX(-18)"/></g>
<text x="220" y="142" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-style="italic" font-weight="300" font-size="96" letter-spacing="-4" fill="rgba(11,31,74,.4)" filter="url(#deboss)">Mali</text>
<text x="220" y="172" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="11" letter-spacing="7" fill="rgba(11,31,74,.38)" filter="url(#deboss)">PURE CARE</text>
${[[88,64,9],[340,58,6],[372,150,11],[64,162,6],[298,196,8],[150,198,5]].map(([x,y,r])=>`<g><circle cx="${x}" cy="${y}" r="${r}" fill="url(#drop)" stroke="rgba(255,255,255,.7)" stroke-width=".8"/><circle cx="${x-r*.32}" cy="${y-r*.34}" r="${r*.22}" fill="#fff"/></g>`).join("")}</svg>`;
const ART={
powder:`<svg viewBox="0 0 160 230"><ellipse cx="80" cy="218" rx="62" ry="8" fill="rgba(11,31,74,.18)"/><path d="M118 28l28-12v182l-28 14z" fill="#a9c8ea"/><rect x="14" y="28" width="104" height="184" rx="8" fill="#fff"/><rect x="14" y="28" width="104" height="184" rx="8" fill="none" stroke="#1f5fd1" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M14 150c20-14 36 14 52 0s34-14 52 0v54a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8z" fill="#1f5fd1"/><path d="M14 166c20-14 36 14 52 0s34-14 52 0" fill="none" stroke="#8ccfff" stroke-width="2"/><text x="66" y="88" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-style="italic" font-weight="300" font-size="40" fill="#0b1f4a">Mali</text><text x="66" y="112" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="8" letter-spacing="3" fill="#1f5fd1">WASH POWDER</text><path d="M14 28l28-12h104l-28 12z" fill="#dbe9f8"/></svg>`,
liquid:`<svg viewBox="0 0 160 230"><ellipse cx="80" cy="220" rx="52" ry="7" fill="rgba(11,31,74,.18)"/><rect x="58" y="10" width="44" height="24" rx="6" fill="#0b1f4a"/><rect x="66" y="34" width="28" height="18" fill="#cfe5da"/><path d="M60 52h40c26 6 36 22 36 46v102a14 14 0 0 1-14 14H38a14 14 0 0 1-14-14V98c0-24 10-40 36-46z" fill="#fff" stroke="#2f9c6a" stroke-width="1.5" stroke-dasharray="5 4"/><path d="M24 150c18-12 34 12 56 0s38-12 56 0v50a14 14 0 0 1-14 14H38a14 14 0 0 1-14-14z" fill="#2f9c6a" opacity=".9"/><text x="80" y="96" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-style="italic" font-weight="300" font-size="36" fill="#0b1f4a">Mali</text><text x="80" y="118" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="8" letter-spacing="3" fill="#2f9c6a">LIQUID</text></svg>`,
ic1:`<svg viewBox="0 0 100 100" fill="none" stroke="#8ccfff" stroke-width="1.6"><path d="M50 8C34 32 22 46 22 62a28 28 0 0 0 56 0C78 46 66 32 50 8z" fill="rgba(140,207,255,.15)"/><path d="M36 64a14 14 0 0 0 12 14" stroke-linecap="round"/><circle cx="76" cy="22" r="3" fill="#fff" stroke="none"/><circle cx="20" cy="34" r="2" fill="#fff" stroke="none"/></svg>`,
ic2:`<svg viewBox="0 0 100 100" fill="none" stroke="#8ccfff" stroke-width="1.6"><path d="M50 6l9 31 31 13-31 13-9 31-9-31-31-13 31-13z" fill="rgba(140,207,255,.15)"/><path d="M82 8v14M75 15h14M16 74v10M11 79h10" stroke="#fff" stroke-linecap="round"/></svg>`,
ic3:`<svg viewBox="0 0 100 100" fill="none" stroke="#8ccfff" stroke-width="1.6"><path d="M50 90V48" stroke-linecap="round"/><path d="M50 56C50 34 34 24 14 26c0 22 14 34 36 30z" fill="rgba(140,207,255,.15)"/><path d="M50 44C50 24 64 12 86 12c0 22-14 34-36 32z" fill="rgba(140,207,255,.15)"/></svg>`,
scene:`<svg viewBox="0 0 400 512" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbd2b8"/><stop offset=".7" stop-color="#fff0e2"/></linearGradient><linearGradient id="ss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7dfae"/><stop offset="1" stop-color="#dba35a"/></linearGradient></defs><rect width="400" height="512" fill="url(#sb)"/><circle cx="200" cy="190" r="108" fill="#ffc88f" opacity=".7"/><circle cx="200" cy="190" r="70" fill="#ffd9a8" opacity=".8"/><path d="M-10 60c60 10 110 50 130 110-70 0-120-40-130-110zM-10 190c50-10 90 10 110 50-60 10-100-10-110-50zM410 40c-60 20-100 70-100 130 70-10 110-60 100-130z" fill="#6f9f7a" opacity=".38"/><path d="M60 512V400c0-22 30-34 140-34s140 12 140 34v112z" fill="#ecc7a6"/><ellipse cx="200" cy="400" rx="140" ry="30" fill="#f6dcc2"/><ellipse cx="200" cy="396" rx="108" ry="20" fill="#fff4e8"/><rect x="128" y="318" width="144" height="72" rx="26" fill="#c68a46"/><rect x="128" y="308" width="144" height="72" rx="26" fill="url(#ss)"/><text x="200" y="356" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-style="italic" font-weight="300" font-size="38" fill="rgba(11,31,74,.45)">Mali</text>${[[300,300,12],[320,250,7],[96,280,9],[110,230,5],[270,200,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#drop)" stroke="rgba(255,255,255,.8)"/>`).join("")}</svg>`};
$$("[data-soap]").forEach((el,i)=>el.innerHTML=soap(i));
$$("[data-art]").forEach(el=>el.innerHTML=ART[el.dataset.art]);
/* ---------- helpers ---------- */
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(t.t);t.t=setTimeout(()=>t.classList.remove("show"),3600)};
const mail=(s,b)=>location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(b)}`;
const okEmail=v=>/^\S+@\S+\.\S+$/.test(v.trim());
$("#mailLink").href="mailto:"+EMAIL;$("#mailLink").firstChild.textContent=EMAIL+" ";$("#ftMail").href="mailto:"+EMAIL;$("#ftMail").textContent=EMAIL;$("#yr").textContent=new Date().getFullYear();
/* ---------- header, progress, menu, scroll-spy ---------- */
const hd=$("#hd"),pr=$("#progress"),burger=$("#burger"),nav=$("#nav"),scrim=$("#scrim");
const onScroll=()=>{hd.classList.toggle("stuck",scrollY>30);pr.style.transform=`scaleX(${Math.min(1,scrollY/Math.max(1,document.body.scrollHeight-innerHeight))})`};
addEventListener("scroll",onScroll,{passive:true});onScroll();
const menu=o=>{nav.classList.toggle("open",o);scrim.classList.toggle("on",o);burger.setAttribute("aria-expanded",o);burger.setAttribute("aria-label",o?"Close menu":"Open menu")};
burger.onclick=()=>menu(!nav.classList.contains("open"));scrim.onclick=()=>menu(false);$$("a",nav).forEach(a=>a.addEventListener("click",()=>menu(false)));addEventListener("keydown",e=>e.key==="Escape"&&menu(false));
addEventListener("resize",()=>innerWidth>1000&&menu(false));
const links=$$("a",nav),spy=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&links.forEach(l=>l.classList.toggle("on",l.hash==="#"+e.target.id))),{rootMargin:"-45% 0px -50% 0px"});
$$("section[id]").forEach(s=>spy.observe(s));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});
$$(".rv").forEach((el,i)=>{el.style.transitionDelay=(i%3)*90+"ms";io.observe(el)});
/* ---------- hero: theme, spotlight, 3D follow, bubbles ---------- */
const hero=$(".hero"),tilt=$("#tilt"),stage=$("#stage");
$$(".hero .sw").forEach(b=>b.onclick=()=>{$$(".hero .sw").forEach(x=>x.classList.toggle("on",x===b));hero.dataset.theme=b.dataset.t});
if(fine){hero.onmousemove=e=>{const r=hero.getBoundingClientRect();hero.style.setProperty("--sx",e.clientX-r.left+"px");hero.style.setProperty("--sy",e.clientY-r.top+"px")};
 stage.onmousemove=e=>{const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tilt.style.setProperty("--ry",x*28+"deg");tilt.style.setProperty("--rx",y*-20+"deg");stage.style.setProperty("--mx",x.toFixed(3));stage.style.setProperty("--my",y.toFixed(3))};
 stage.onmouseleave=()=>{["--ry","--rx"].forEach(k=>tilt.style.setProperty(k,"0deg"));stage.style.setProperty("--mx",0);stage.style.setProperty("--my",0)}}
if(!calm)for(let i=0;i<14;i++){const b=document.createElement("span"),big=i%5===0,s=big?40+Math.random()*30:8+Math.random()*26;b.className="bub";b.style.cssText=`width:${s}px;height:${s}px;left:${5+Math.random()*90}%;bottom:-80px;animation-duration:${(big?14:8)+Math.random()*9}s;animation-delay:${-Math.random()*14}s;${big?"filter:blur(2.5px);opacity:.8":""}`;stage.appendChild(b)}
/* ---------- collection: shade preview, enquiry shortcut, launch updates ---------- */
$$("#featCard .sw").forEach(b=>b.onclick=()=>{$$("#featCard .sw").forEach(x=>x.classList.toggle("on",x===b));$("#featCard").dataset.theme=b.dataset.t});
$$("[data-prod]").forEach(a=>a.addEventListener("click",()=>{$$('input[name="fi-checkbox-products"]').forEach(c=>c.checked=c.value===a.dataset.prod)}));
$$("form[data-notify]").forEach(f=>f.addEventListener("submit", async e=>{
  e.preventDefault();
  const input=$("input[type=\"email\"]",f);
  const button=$("button[type=\"submit\"],button:not([type])",f);
  const product=f.dataset.notify || "Mali launch updates";
  if(!input || !okEmail(input.value)){
    input?.focus();
    toast("Please enter a valid email address.");
    return;
  }
  if(typeof window.Forminit !== "function"){
    toast("The enquiry service could not load. Please refresh and try again.");
    return;
  }
  const previousDisabled=button?.disabled ?? false;
  if(button) button.disabled=true;
  try{
    const formData=new FormData();
    formData.append("fi-sender-email",input.value.trim());
    formData.append("fi-text-enquiry-type","Product launch notification");
    formData.append("fi-text-product",product);
    const {data,error}=await new window.Forminit().submit(FORM_ID,formData);
    if(error){
      console.error("Forminit launch-update error:",error);
      toast(error.message || "We could not save your request. Please try again.");
      return;
    }
    input.value="";
    toast("Thank you! Your launch-update request has been received.");
  }catch(error){
    console.error("Forminit launch-update network error:",error);
    toast("Something went wrong. Please check your connection and try again.");
  }finally{
    if(button) button.disabled=previousDisabled;
  }
}));
/* ---------- why: sticky chapters ---------- */
const steps=$$(".step"),icons=$$(".ic"),cnt=$("#cnt");
const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const i=+e.target.dataset.i;steps.forEach((s,k)=>s.classList.toggle("on",k===i));icons.forEach((s,k)=>s.classList.toggle("on",k===i));cnt.textContent="0"+(i+1)}),{rootMargin:"-45% 0px -45% 0px"});
steps.forEach(s=>so.observe(s));
/* ---------- ritual accordion ---------- */
const rps=$$(".rp"),act=p=>rps.forEach(x=>x.classList.toggle("on",x===p));
rps.forEach(p=>{p.onclick=()=>act(p);p.onfocus=()=>act(p);if(fine)p.onmouseenter=()=>innerWidth>1000&&act(p);p.onkeydown=e=>(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),act(p))});
/* ---------- enquiry form: Forminit ---------- */
const FORM_ID = "ohv6xg9kkqs";
const qty = $("#qty");
const qv = $("#qv");
const enquiryForm = $("#form");
const enquiryStatus = $("#ok");
const submitButton = enquiryForm.querySelector('button[type="submit"]');
const submitButtonLabel = submitButton.querySelector("span");
const defaultSubmitLabel = submitButtonLabel.textContent;

const upd = () => {
  qv.textContent = (+qty.value).toLocaleString("en-IN") + (qty.value == 10000 ? "+" : "") + " pcs";
  qty.style.setProperty("--p", (qty.value - 100) / 99 + "%");
};
qty.addEventListener("input", upd);
upd();

enquiryForm.addEventListener("submit", async event => {
  event.preventDefault();

  const nameInput = enquiryForm.querySelector('[name="fi-sender-fullName"]');
  const emailInput = enquiryForm.querySelector('[name="fi-sender-email"]');
  const nameValid = nameInput.value.trim().length > 1;
  const emailValid = okEmail(emailInput.value);

  nameInput.parentNode.classList.toggle("bad", !nameValid);
  emailInput.parentNode.classList.toggle("bad", !emailValid);

  if (!nameValid || !emailValid) {
    toast("Please check your name and email address.");
    (!nameValid ? nameInput : emailInput).focus();
    return;
  }

  if (typeof window.Forminit !== "function") {
    toast("The enquiry service could not load. Please refresh and try again.");
    return;
  }

  const formData = new FormData(enquiryForm);
  // Store the slider value as a numeric quantity (e.g. 1000), not the display label.
  formData.set("fi-number-quantity", String(Number(qty.value)));

  submitButton.disabled = true;
  submitButton.setAttribute("aria-busy", "true");
  submitButtonLabel.textContent = "Sending...";
  enquiryStatus.hidden = true;

  try {
    const forminit = new window.Forminit();
    const { data, error } = await forminit.submit(FORM_ID, formData);

    if (error) {
      console.error("Forminit submission error:", error);
      toast(error.message || "We could not send your enquiry. Please try again.");
      return;
    }

    enquiryStatus.textContent = "Your enquiry has been sent successfully. Thank you! We’ll get back to you soon.";
    enquiryStatus.hidden = false;
    toast("Thank you! Your MALI enquiry has been received.");
    enquiryForm.reset();
    upd();
  } catch (error) {
    console.error("Forminit network error:", error);
    toast("Something went wrong while sending. Please check your connection and try again.");
  } finally {
    submitButton.disabled = false;
    submitButton.removeAttribute("aria-busy");
    submitButtonLabel.textContent = defaultSubmitLabel;
  }
});

$$("#form input").forEach(input => input.addEventListener("input", () => {
  input.parentNode.classList.remove("bad");
}));
/* magnetic buttons */
if(fine&&!calm)$$(".mag").forEach(m=>{m.onmousemove=e=>{const r=m.getBoundingClientRect();m.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.15}px,${(e.clientY-r.top-r.height/2)*.25}px)`};m.onmouseleave=()=>m.style.transform=""});
