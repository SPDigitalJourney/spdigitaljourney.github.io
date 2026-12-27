/* SPDigitalJourney AI Assistant - Universal - Paste on ALL HTML pages
   Usage: <script src="sp-ai-assistant.js"></script>  just before </body>
   No API key, no cost, works on GitHub Pages + phone.
*/
(function(){
if(window.SP_AI_LOADED) return; window.SP_AI_LOADED=true;
var RATE = "Rate Card 2027: Google ID New Setup Rs 3,500 | Correction Rs 1,999 | Services & Catalogue Rs 1,500 | WhatsApp Profile Rs 2,499 | Facebook & Instagram Rs 1,500 | YouTube Rs 1,499 | ChatGPT Rs 2,999 | Bing From Rs 999 | LinkedIn From Rs 1,999 | 360 Tour Basic Rs 2,999, Medium Rs 4,999, Premium Rs 9,999 (Popular), Deluxe Rs 14,999 | Website From Rs 9,999 | Google Ads Rs 400/day (Rs 300 spend + Rs 100 management) | Training From Rs 999/hr | Tech Support From Rs 499 | Maintenance From Rs 999/month | FREE Google Audit Rs 0.";
var CONTACT = "WhatsApp: +91 77993 45794 | Call: +91 77994 23794 | Email: rpsanjaypaul@gmail.com | Site: spdigitaljourney.com | Address: No 166, Achit Nagar, Soladevanahalli, Bengaluru 560107. MSME Udyam Certified. Onsite + Remote Pan-India & Global.";
function pageContext(){
  var t=document.title||"", u=location.pathname||"";
  if(u.includes("local-ranking")) return "This page is FREE Local Ranking Calculator. User answers 10 questions and gets Score / 100.";
  if(u.includes("calculator")) return "This page is Rate Card Calculator. User ticks services and gets Total, Pay Now / Pay Later, Email, WhatsApp, PDF.";
  if(u.includes("training")) return "This page is Training.";
  return "This page is SPDigitalJourney main website — Google Business Profile, Local SEO, 360 Tour, Website, Ads.";
}
function answer(q){
  var s=q.toLowerCase(); var ctx=pageContext();
  if(s.includes("human")||s.includes("call")||s.includes("talk")||s.includes("person")||s.includes("contact")||s.includes("number")||s.includes("whatsapp")) return "You can talk to SPDigitalJourney directly — WhatsApp: +91 77993 45794, Call: +91 77994 23794. Tap WhatsApp button below to send your message. We reply fast. "+CONTACT;
  if(s.includes("price")||s.includes("cost")||s.includes("charge")||s.includes("rate")||s.includes("how much")||s.includes("fees")) return "Here is Rate Card 2027: "+RATE+" For exact Total, open Rate Card Calculator, tick your services — Total comes auto. No extra charge without your approval.";
  if(s.includes("first")||s.includes("start")||s.includes("which service")||s.includes("what should i")) return "Correct order: 1) If NO Google profile → New Setup Rs 3,500. If profile exists but wrong → Correction Rs 1,999. 2) WhatsApp Profile Rs 2,499. 3) Services & Catalogue Rs 1,500. 4) Then 360 Tour / Website / Ads as needed. Start with FREE Audit — we check your live profile and tell you exact first step.";
  if(s.includes("pin")||s.includes("location")||s.includes("map")) return "PIN is most important — if PIN is 100m off, customers go to competitor. Fix: Google ID Correction Rs 1,999 — we put PIN exactly on your shop, correct Name, Phone, Category, Hours.";
  if(s.includes("review")) return "Reviews = trust + ranking. Ask every happy customer: 'Please give Google Review'. Reply to EVERY review. Maintenance Rs 999/month includes Review Reply + Monthly Posts + Photo updates.";
  if(s.includes("no call")||s.includes("no customer")||s.includes("not showing")||s.includes("not visible")||s.includes("low rank")) return "If no calls, usually 3 reasons: 1) PIN wrong, 2) Phone wrong / no WhatsApp, 3) No photos / reviews / posts. Fix Correction Rs 1,999 + Catalogue Rs 1,500 + Maintenance Rs 999/month. Send FREE Audit on WhatsApp — we check live and tell you exact reason.";
  if(s.includes("360")) return "360° Tour: Customers walk inside your shop from Google Maps. Basic Rs 2,999, Medium Rs 4,999, Premium Rs 9,999 (Popular), Deluxe Rs 14,999. Scanning + Editing + Publishing Live included. Builds trust — customers visit shops they have already seen inside.";
  if(s.includes("website")) return "Website From Rs 9,999: Dedicated GBP + Local SEO AI Website, Domain included, Call + WhatsApp + Maps buttons, Services + Photos + Reviews. Your own website, not just social media.";
  if(s.includes("ads")||s.includes("advertis")) return "Google Ads: Rs 400/day = Ad Budget Rs 300/day + Management Rs 100/day. Example: 30 days = Rs 12,000. You get Ads Invoice + Performance Report every month.";
  if(s.includes("pay later")||s.includes("pay now")||s.includes("advance")||s.includes("emi")||s.includes("installment")) return "In Rate Card Calculator: Pay Now = Advance = Total now. Pay Later = Advance Rs 0 now, Balance = Total, due by Due Date you pick (default 7 days). You confirm YES on WhatsApp / Email. Work starts after you confirm. No ranking guarantee — scope + price agreed before work.";
  if(s.includes("chatgpt")||s.includes("ai discovery")||s.includes("ai search")) return "ChatGPT Profile Rs 2,999: AI Discovery Setup — so when customers ask AI 'Best shop near me', your business appears. Includes Business Info, Services, Location, WhatsApp Connect.";
  if(s.includes("bing")) return "Bing Places From Rs 999: Bing Search + Maps + Copilot AI Visibility. Google + Bing = Double Reach.";
  if(s.includes("linkedin")) return "LinkedIn From Rs 1,999: Personal Profile + Company Page, Banner, Headline, About, Services Keywords. Best for B2B, Corporate Clients, Bulk Orders.";
  if(s.includes("maintenance")) return "Maintenance Rs 999/month: Monthly Google Posts, Photo updates, Review Replies, Ranking Support, Profile Check. Google loves active profiles — this keeps you ranking every month.";
  if(s.includes("training")) return "Training From Rs 999/hr: Learn Google Business Profile, WhatsApp Business, Local SEO — Onsite in Bengaluru or Online Remote. See Training page for details.";
  if(s.includes("support")||s.includes("tech")||s.includes("problem")||s.includes("issue")||s.includes("suspended")||s.includes("closed")||s.includes("duplicate")) return "Tech Support From Rs 499: Permanently Closed → Reopen, Duplicate Removal, Suspended Profile, PIN Correction, Verification Help, Call Setup. Documented format, Onsite hand-to-hand + Remote delivery. WhatsApp us your problem + screenshot.";
  if(s.includes("audit")||s.includes("free")) return "FREE Google Audit Rs 0: We check your Name, Phone, PIN, Photos, Reviews, Rating, Services, WhatsApp — and tell you Score + What to Fix + Exact Price. WhatsApp 'FREE Audit' to +91 77993 45794. No obligation.";
  if(s.includes("score")||s.includes("ranking")||s.includes("rank")) return "Your Local Ranking Score depends on: PIN exact (15), Phone correct (10), Name correct (10), Photos 20+ (10), Reviews + Rating (20), Services Listed (5), Review Replies (5), WhatsApp Connected (5), Google Post in 30 days (5). Check it FREE on Local Ranking Calculator page. "+ctx;
  if(s.includes("hello")||s.includes("hi")||s==="hey") return "Hi! Welcome to SPDigitalJourney. Tell me your problem — e.g. 'No Google profile', 'Phone wrong', 'No calls', 'Need price' — and I will tell you the correct fix + price. "+ctx;
  if(s.includes("time")||s.includes("how long")||s.includes("duration")) return "Most fixes: Correction / WhatsApp / Catalogue — 1-3 days. 360 Tour — same day scanning, live in 3-7 days. Website — 5-10 days. Exact time confirmed before work starts.";
  return "Based on this page — "+ctx+" — I can help with: Price / Rate Card, Which service first, PIN / Location, Reviews, 360 Tour, Website, Ads, Pay Later, FREE Audit, Contact. Ask e.g. 'What should I do first?' or 'How much will it cost?' Or WhatsApp us directly on +91 77993 45794 for correct guidance.";
}
var css=document.createElement("style"); css.innerHTML=
"#spAIbtn{position:fixed;right:16px;bottom:16px;z-index:99999;background:#0A1F44;color:#fff;border:3px solid #C9A227;border-radius:50px;padding:13px 18px;font-weight:bold;font-family:Arial;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3);font-size:15px}"+
"#spAIbtn span{background:#C9A227;color:#111;border-radius:50%;padding:2px 7px;margin-left:6px;font-size:12px}"+
"#spAIbox{position:fixed;right:16px;bottom:76px;z-index:99999;width:340px;max-width:calc(100vw - 32px);background:#fff;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.3);font-family:Arial;overflow:hidden;display:none}"+
"#spAIhead{background:#0A1F44;color:#fff;padding:12px 14px;display:flex;justify-content:space-between;align-items:center}"+
"#spAIhead b{font-size:15px}#spAIhead small{display:block;color:#C9A227;font-size:11px}"+
"#spAImsgs{height:260px;overflow:auto;padding:12px;font-size:14px;line-height:1.55;background:#f7f8fc}"+
"#spAImsgs div{margin-bottom:9px;background:#fff;padding:8px 10px;border-radius:8px;border:1px solid #e5e9f2}"+
"#spAImsgs .u{text-align:right;background:#FFF4CC}"+
"#spAIchips{padding:8px 10px;display:flex;flex-wrap:wrap;gap:6px;background:#fff;border-top:1px solid #eee}"+
".spChip{background:#FFF4CC;border:1px solid #C9A227;padding:5px 9px;border-radius:20px;font-size:12px;cursor:pointer}"+
"#spAIfoot{display:flex;gap:6px;padding:10px;background:#fff;border-top:1px solid #eee}"+
"#spAIin{flex:1;padding:10px;border:1px solid #ccd6ea;border-radius:8px;font-size:14px}"+
"#spAIsend{background:#0A1F44;color:#fff;border:0;padding:10px 14px;border-radius:8px;font-weight:bold;cursor:pointer}"+
"#spAIwa{display:block;text-align:center;background:#25D366;color:#fff;text-decoration:none;padding:11px;font-weight:bold;font-size:14px}";
document.head.appendChild(css);
var btn=document.createElement("button"); btn.id="spAIbtn"; btn.innerHTML="🤖 Ask AI <span>HELP</span>"; document.body.appendChild(btn);
var box=document.createElement("div"); box.id="spAIbox";
box.innerHTML='<div id="spAIhead"><div><b>🤖 SPDigitalJourney AI Assistant</b><small>Free Guidance • Correct Price • No Spam</small></div><span id="spAIclose" style="cursor:pointer;font-size:20px">×</span></div>'
+'<div id="spAImsgs"><div><b>AI Assistant:</b> Hi! I am here to help. Ask me — Price, Which service first, PIN, Reviews, 360 Tour, Pay Later, FREE Audit. I know this page, so I give correct guidance.</div></div>'
+'<div id="spAIchips"><span class="spChip">Which service first?</span><span class="spChip">How much will it cost?</span><span class="spChip">FREE Audit</span><span class="spChip">Why no calls?</span></div>'
+'<div id="spAIfoot"><input id="spAIin" placeholder="Type your question..."><button id="spAIsend">Ask</button></div>'
+'<a id="spAIwa" href="https://wa.me/917799345794?text=Hi%20SPDigitalJourney%2C%20I%20need%20help" target="_blank">💬 Continue on WhatsApp — 77993 45794</a>';
document.body.appendChild(box);
var msgs=box.querySelector("#spAImsgs");
function addMsg(t,u){var d=document.createElement("div"); if(u)d.className="u"; d.innerHTML=(u?"You: ":"<b>AI Assistant:</b> ")+t; msgs.appendChild(d); msgs.scrollTop=9999;}
function send(q){ if(!q)q=box.querySelector("#spAIin").value.trim(); if(!q)return; addMsg(q,true); box.querySelector("#spAIin").value=""; setTimeout(function(){addMsg(answer(q),false)},300);}
btn.onclick=function(){ box.style.display = box.style.display==="block"?"none":"block"; };
box.querySelector("#spAIclose").onclick=function(){ box.style.display="none"; };
box.querySelector("#spAIsend").onclick=function(){ send(""); };
box.querySelector("#spAIin").onkeypress=function(e){ if(e.key==="Enter") send(""); };
box.querySelectorAll(".spChip").forEach(function(c){ c.onclick=function(){ send(c.textContent); }; });
})();
