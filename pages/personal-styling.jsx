import NavBar from "../src/NavBar";
import { Link } from "react-router-dom";

var c = {
  red: "#A33B2E",
  black: "#1A1A1A",
  cream: "#F6F0E8",
  ink: "#3D3633",
  pale: "#EAE2D8",
  muted: "#8A7E72",
  light: "#B8AA9C",
};

const hero = "https://cdn.sanity.io/images/ljo6lofs/production/ebfe9ff4665fe138e3fba8bd5774f78140cf5a76-1200x753.jpg?w=1200&fit=max&fm=jpg&q=85";
const contact = { text: "sms:9177509894", email: "mailto:sophiazami9@gmail.com" };
const groups = [['Everyday styling',[
   ['Closet cleanout','$350','We’ll go through your closet and put together outfits from pieces you already own.','Typically 3 hours'],
   ['E-commerce shopping','15% of the total for clothes you keep if it’s over $1,500, otherwise 20%.','I’ll shop online for pieces that fit your style and budget.',null,true],
   ['In-person shopping / hourly services','$200 first hour, $150 per hour after','We’ll shop one-on-one so I can see how pieces look and fit as you try them on. We’ll build on what you already own and find pieces that fill the gaps in your wardrobe.',null,true],
   ['Texting questions','$50 per month','Text me when you’re deciding what to wear or figuring out how to style a piece.'],
   ['Sourcing fee','$75 per item','Looking for a specific piece? I’ll help you track it down.'],
 ]],['Premium',[
   ['Whole-season styling','$3,500','Unlimited shopping and styling advice for one season.'],
   ['Event styling','Upon request','I’ll help you put together a look for a specific event.'],
 ]]];

const stylingCss = `
 #personal-styling{--ink:#1a1a1a;--muted:#51453d;--red:#96382e;--rule:#dfd2c3;--serif:'DM Serif Display',Georgia,serif;--text:'Cormorant Garamond',Georgia,serif;color:var(--ink);font-family:var(--text);padding:0 0 34px;margin:0 auto;max-width:1040px}
 #personal-styling *{box-sizing:border-box}#personal-styling .inner{width:min(100% - 48px, 780px);margin:auto}
 #personal-styling h1,#personal-styling h2,#personal-styling h3{font-family:var(--serif);font-weight:400;margin:0;color:var(--ink)}
 #personal-styling .hero-copy{padding:29px 0 20px}#personal-styling .signature{font:600 12px/1 var(--text);letter-spacing:2.6px;color:var(--red);text-transform:uppercase;margin:0 0 9px}
 #personal-styling h1{font-size:clamp(42px,7vw,74px);line-height:1;letter-spacing:-.025em}#personal-styling h2{font-size:clamp(27px,4vw,38px);line-height:1.08}
 #personal-styling .hero-photo{width:100%;height:clamp(165px,49vw,350px);display:block;object-fit:cover;object-position:50% 47%}
 #personal-styling .how{padding:27px 0 18px}#personal-styling .how p,#personal-styling .inquiry p{font:500 19px/1.28 var(--text);color:var(--muted);margin:9px 0 4px;max-width:540px}
 #personal-styling a{display:inline-flex;align-items:center;min-height:44px;font:700 19px/1.12 var(--text);color:var(--red);text-underline-offset:3px}
 #personal-styling .offers{padding:23px 0 8px;border-top:1px solid var(--rule)}#personal-styling .offer-grid{display:grid;gap:24px;margin-top:9px}
 #personal-styling h3{font-size:21px;line-height:1.15;margin:0 0 4px}
 #personal-styling details{border-bottom:1px solid var(--rule)}
 #personal-styling summary{list-style:none;display:grid;grid-template-columns:minmax(0,1fr) auto 14px;align-items:center;gap:10px;min-height:48px;cursor:pointer;padding:10px 0}
 #personal-styling summary::-webkit-details-marker{display:none}#personal-styling summary:focus-visible{outline:2px solid var(--red);outline-offset:2px}
 #personal-styling summary.stack{grid-template-columns:minmax(0,1fr) 14px;gap:4px 10px}#personal-styling summary.stack .service-price{grid-row:2;grid-column:1}#personal-styling summary.stack .service-icon{grid-row:1/3;grid-column:2}
 #personal-styling .service-name{font:400 17px/1.15 var(--serif)}#personal-styling .service-name small{display:block;font:600 16px/1.18 var(--text);color:var(--muted);margin-top:3px}
 #personal-styling .service-price{font:600 17px/1.15 var(--text);color:var(--muted)}
 #personal-styling .service-icon{justify-self:center;position:relative;width:12px;height:12px;color:var(--red)}
 #personal-styling .service-icon:before,#personal-styling .service-icon:after{content:'';position:absolute;top:5px;left:0;width:12px;height:1px;background:currentColor}#personal-styling .service-icon:after{transform:rotate(90deg)}#personal-styling details[open] .service-icon:after{display:none}
 #personal-styling .service-description{font:600 18px/1.28 var(--text);margin:1px 22px 13px 0;color:var(--muted)}
 #personal-styling .inquiry{padding-top:23px}#personal-styling .inquiry p{margin-bottom:1px}#personal-styling .inquiry div{display:flex;gap:0 18px;flex-wrap:wrap}#personal-styling .inquiry a+a{font-weight:600}
 @media(min-width:760px){#personal-styling .hero-copy{padding:36px 0 25px}#personal-styling .hero-photo{width:min(100% - 48px, 900px);margin:auto}#personal-styling .how{padding-top:29px}#personal-styling .offer-grid{grid-template-columns:1fr 1fr;gap:46px}}
 `;

export default function PersonalStyling() {
  return (
    <div style={{ minHeight: "100vh", background: c.cream, color: c.black }}>
      <style>{stylingCss}</style>
      <NavBar />
      <main id="personal-styling">
        <header className="hero-copy inner">
          <p className="signature">Sophia Zami</p>
          <h1>Personal styling</h1>
        </header>
        <img className="hero-photo" src={hero} alt="A stack of folded knitwear in pink, cream and other colors" width="1200" height="753" />
        <section className="how inner">
          <h2>How it works</h2>
          <p>Start with what you need: a closet cleanout, help finding a few pieces, or an outfit for a specific event. Text me and we can figure out what makes sense.</p>
          <a href={contact.text}>Text me about styling →</a>
        </section>
        <section className="offers inner">
          <h2>Styling services</h2>
          <div className="offer-grid">
            {groups.map(([group, services]) => (
              <section key={group}>
                <h3>{group}</h3>
                {services.map(([title, rate, description, qualifier, stack]) => (
                  <details key={title}>
                    <summary className={stack ? "stack" : undefined}>
                      <span className="service-name">{title}{qualifier ? <small>{qualifier}</small> : null}</span>
                      <span className="service-price">{rate}</span>
                      <span className="service-icon" aria-hidden="true" />
                    </summary>
                    <p className="service-description">{description}</p>
                  </details>
                ))}
              </section>
            ))}
          </div>
        </section>
        <section className="inquiry inner">
          <h2>Get in touch</h2>
          <div>
            <a href={contact.text}>Text Sophia →</a>
            <a href={contact.email}>Email Sophia →</a>
          </div>
        </section>
      </main>
      <footer style={{ padding: "32px 24px 48px", textAlign: "center", borderTop: "1px solid " + c.pale }}>
        <p style={{ fontFamily: "'Caveat', cursive", fontSize: "24px", color: c.black, margin: "0 0 16px" }}>Tallest Tiptoes</p>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "11px", color: c.light, margin: 0 }}>2026 Tallest Tiptoes</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "12px" }}>
          <Link to="/privacy-policy" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", color: c.light, textDecoration: "none" }}>Privacy Policy</Link>
          <Link to="/terms-and-conditions" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", color: c.light, textDecoration: "none" }}>Terms & Conditions</Link>
        </div>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "11px", color: c.muted, margin: "16px 0 0" }}>Website by <a href="mailto:estellebotton1@gmail.com" style={{ color: c.muted, textDecoration: "none" }}>Estelle Botton</a></p>
      </footer>
    </div>
  );
}
