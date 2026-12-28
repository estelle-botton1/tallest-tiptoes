import { useState, useEffect } from "react";
import NavBar from "../src/NavBar";
import HonestyBox from "../src/HonestyBox";
import SubscribeBox from "../src/SubscribeBox";
import HeroDynamic from "../src/HeroDynamic";
import { client, urlFor } from "../src/sanityClient";
import { Link } from "react-router-dom";

var c = { red: "#A33B2E", oldRose: "#B98589", ink: "#3D3633", black: "#1A1A1A", nude: "#F0DDD0", cream: "#F6F0E8", parchment: "#EDE4D8", warm: "#E0D2C2", pale: "#EAE2D8", muted: "#8A7E72", light: "#B8AA9C", white: "#FBF8F4" };
function hasAsset(img) { return img && img.asset; }

function FigureWalking() { return (<svg viewBox="0 0 50 80" style={{ width: "38px", height: "58px" }}><circle cx="25" cy="8" r="5" stroke={c.ink} strokeWidth="1" fill="none" /><line x1="25" y1="13" x2="25" y2="42" stroke={c.ink} strokeWidth="1" /><line x1="25" y1="20" x2="15" y2="30" stroke={c.ink} strokeWidth="1" /><line x1="25" y1="22" x2="38" y2="28" stroke={c.ink} strokeWidth="1" /><line x1="25" y1="42" x2="15" y2="65" stroke={c.ink} strokeWidth="1" /><line x1="25" y1="42" x2="35" y2="62" stroke={c.ink} strokeWidth="1" /></svg>); }

function Divider() {
  return (
    <div style={{ display: "flex", alignItems: "center", padding: "32px 0", gap: "16px" }}>
      <div style={{ flex: 1, height: "1px", background: c.warm }} />
      <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: c.light }} />
      <div style={{ flex: 1, height: "1px", background: c.warm }} />
    </div>
  );
}

function BorderDivider() { return (<div style={{ display: "flex", alignItems: "center", padding: "32px 0" }}><div style={{ flex: 1, height: "2.5px", background: c.warm }} /></div>); }

function ForumPreview() {
  const [posts, setPosts] = useState([]);
  useEffect(function () { client.fetch('*[_type == "forumPost"] | order(coalesce(sortOrder, 999) asc, _createdAt desc) [0...3] { _id, title, format, date, preview, image }').then(function (data) { setPosts(data); }); }, []);
  var featured = posts.length > 0 ? posts[0] : null;
  var side = posts.length > 1 ? posts.slice(1, 3) : [];
  if (!featured) { return (<div><div style={{ height: "220px", background: "linear-gradient(135deg, " + c.parchment + ", " + c.warm + "88)", borderRadius: "3px", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", letterSpacing: "2px", color: c.muted, opacity: 0.4 }}>FEATURED IMAGE</span></div><h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "20px", fontWeight: "400", fontStyle: "italic", margin: "12px 0 6px" }}>Coming soon</h3></div>); }
  return (
    <div>
      <Link to="/the-forum" state={{ selectedId: featured._id }} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
        <div style={{ height: "220px", borderRadius: "3px", overflow: "hidden", position: "relative", display: "flex", alignItems: "center", justifyContent: "center", background: hasAsset(featured.image) ? "none" : "linear-gradient(135deg, " + c.parchment + ", " + c.warm + "88)", marginBottom: "12px" }}>
          {hasAsset(featured.image) && <img src={urlFor(featured.image).width(800).url()} alt={featured.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
          {featured.format && (<div style={{ position: "absolute", top: "12px", left: "12px", padding: "4px 12px", background: c.red, borderRadius: "2px" }}><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "9px", fontWeight: "600", letterSpacing: "1.5px", textTransform: "uppercase", color: c.cream }}>{featured.format}</span></div>)}
        </div>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: c.red }}>{featured.format || "POST"}</span>
        <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "20px", fontWeight: "400", fontStyle: "italic", margin: "6px 0 6px", lineHeight: "1.3" }}>{featured.title}</h3>
        {featured.preview && <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "14px", color: c.muted, margin: "0 0 4px", lineHeight: "1.5" }}>{featured.preview}</p>}
      </Link>
      {side.length > 0 && (
        <div style={{ display: "flex", gap: "12px", marginTop: "16px" }}>
          {side.map(function (post) {
            return (
              <Link key={post._id} to="/the-forum" state={{ selectedId: post._id }} style={{ flex: 1, textDecoration: "none", color: "inherit" }}>
                <div style={{ height: "120px", borderRadius: "3px", overflow: "hidden", background: hasAsset(post.image) ? "none" : "linear-gradient(135deg, " + c.warm + ", " + c.cream + ")" }}>{hasAsset(post.image) && <img src={urlFor(post.image).width(400).url()} alt={post.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}</div>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "9px", letterSpacing: "2px", color: post.format === "Vlog" ? c.ink : c.oldRose, display: "block", marginTop: "8px" }}>{post.format || "POST"}</span>
                <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "15px", fontWeight: "400", fontStyle: "italic", margin: "3px 0 0" }}>{post.title}</p>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function NewSticker() {
  return <span data-home-new="true" style={{ position: "absolute", zIndex: 12, top: "8px", right: "8px", padding: "5px 9px 4px", minHeight: "22px", display: "grid", placeItems: "center", borderRadius: "2px", background: c.red, color: "#fff8ef", font: "700 12px/1 Cormorant Garamond, Georgia, serif", letterSpacing: "1.1px", textTransform: "uppercase", boxShadow: "0 1px 3px #24160e33", pointerEvents: "none" }}>New</span>;
}

function UpdatedSticker() {
  return <span data-home-updated="true" style={{ position: "absolute", zIndex: 12, top: "8px", right: "8px", padding: "5px 9px 4px", minHeight: "22px", display: "grid", placeItems: "center", borderRadius: "2px", background: c.red, color: "#fff8ef", font: "700 12px/1 Cormorant Garamond, Georgia, serif", letterSpacing: "1.1px", textTransform: "uppercase", boxShadow: "0 1px 3px #24160e33", pointerEvents: "none" }}>Just Updated</span>;
}

function EditPreview() {
  const [outfits, setOutfits] = useState([]);
  useEffect(function () { client.fetch('*[_type == "outfit"] | order(_createdAt desc) [0...4] { _id, title, mood, image }').then(function (data) { setOutfits(data); }); }, []);
  if (outfits.length === 0) { return (<Link to="/the-edit" style={{ textDecoration: "none", color: "inherit", display: "block" }}><div style={{ display: "flex", gap: "10px" }}><div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}><div style={{ height: "210px", background: "linear-gradient(160deg, " + c.warm + ", " + c.parchment + ")", borderRadius: "3px" }} /><div style={{ height: "150px", background: "linear-gradient(160deg, " + c.parchment + ", " + c.cream + ")", borderRadius: "3px" }} /></div><div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "10px", marginTop: "28px" }}><div style={{ height: "190px", background: "linear-gradient(160deg, " + c.cream + ", " + c.warm + "66)", borderRadius: "3px" }} /><div style={{ height: "170px", background: "linear-gradient(160deg, " + c.pale + ", " + c.cream + ")", borderRadius: "3px" }} /></div></div></Link>); }
  var left = outfits.filter(function (_, i) { return i % 2 === 0; });
  var right = outfits.filter(function (_, i) { return i % 2 === 1; });
    var orderedOutfits = outfits.slice();
    var pufferIndex = orderedOutfits.findIndex(function (o) { return /puffer/i.test(o.title || ""); });
    if (pufferIndex !== -1 && pufferIndex !== 2) {
          var puffer = orderedOutfits.splice(pufferIndex, 1)[0];
          orderedOutfits.splice(Math.min(2, orderedOutfits.length), 0, puffer);
    }
    left = orderedOutfits.filter(function (_, i) { return i % 2 === 0; });
    right = orderedOutfits.filter(function (_, i) { return i % 2 === 1; });
  return (
    <div>
      <div style={{ display: "flex", gap: "10px" }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
          {left.map(function (o) { return (<Link key={o._id} to="/the-edit" state={{ selectedId: o._id }} style={{ textDecoration: "none", color: "inherit" }}><div style={{ height: "200px", borderRadius: "3px", overflow: "hidden", position: "relative", background: hasAsset(o.image) ? "none" : "linear-gradient(160deg, " + c.warm + ", " + c.parchment + ")" }}>{hasAsset(o.image) && <img src={urlFor(o.image).width(400).url()} alt={o.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}{(o._id === "f9b9173d-ff67-48a3-bbad-2d13d355172e" || o._id === "21f5effd-b71b-4d18-8477-96d4e19f280d") && <UpdatedSticker />}<div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "24px 12px 10px", background: "linear-gradient(transparent, rgba(0, 0, 0, 0.55))" }}><p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "16px", fontStyle: "italic", margin: "0", color: "#F6F0E8" }}>{o.title}</p><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#F6F0E8", opacity: 0.85 }}>Shop the look →</span></div></div></Link>); })}
        </div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "10px", marginTop: "28px" }}>
          {right.map(function (o) { return (<Link key={o._id} to="/the-edit" state={{ selectedId: o._id }} style={{ textDecoration: "none", color: "inherit" }}><div style={{ height: "200px", borderRadius: "3px", overflow: "hidden", position: "relative", background: hasAsset(o.image) ? "none" : "linear-gradient(160deg, " + c.cream + ", " + c.warm + "66)" }}>{hasAsset(o.image) && <img src={urlFor(o.image).width(400).url()} alt={o.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}{(o._id === "f9b9173d-ff67-48a3-bbad-2d13d355172e" || o._id === "21f5effd-b71b-4d18-8477-96d4e19f280d") && <UpdatedSticker />}<div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "24px 12px 10px", background: "linear-gradient(transparent, rgba(0, 0, 0, 0.55))" }}><p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "16px", fontStyle: "italic", margin: "0", color: "#F6F0E8" }}>{o.title}</p><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", letterSpacing: "1.5px", textTransform: "uppercase", color: "#F6F0E8", opacity: 0.85 }}>Shop the look →</span></div></div></Link>); })}
        </div>
      </div>
      {outfits[0] && (<Link to="/the-edit" state={{ selectedId: outfits[0]._id }} style={{ textDecoration: "none", color: "inherit" }}><div style={{ marginTop: "14px", padding: "12px 14px", background: c.white, borderRadius: "3px", border: "1px solid " + c.pale, display: "flex", justifyContent: "space-between", alignItems: "center" }}><div><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: c.muted }}>LATEST</span><p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "15px", fontStyle: "italic", margin: "2px 0 0" }}>{outfits[0].title}</p></div><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "11px", color: c.red, fontStyle: "italic" }}>{outfits[0].mood}</span></div></Link>)}
    </div>
  );
}

function ShopPreview() {
  const [products, setProducts] = useState([]);
  useEffect(function () { client.fetch('*[_type == "product"] | order(_createdAt desc) [0...3] { _id, title, price, category, images }').then(function (data) { setProducts(data); }); }, []);
  if (products.length === 0) { return (<Link to="/the-shop" style={{ textDecoration: "none", color: "inherit", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>{[{ label: "MADE BY ME", bg: c.black, t: c.cream }, { label: "COLLECTED", bg: c.warm, t: c.black }, { label: "MY CLOSET", bg: c.parchment, t: c.black }].map(function (item, i) { return (<div key={i}><div style={{ aspectRatio: "3/4", background: item.bg, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "2px" }}><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "8px", letterSpacing: "1px", color: item.t, opacity: 0.4 }}>PHOTO</span></div><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "9px", letterSpacing: "1.5px", textTransform: "uppercase", color: c.red, display: "block", marginTop: "6px" }}>{item.label}</span></div>); })}</Link>); }
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
      {products.map(function (product) {
        var img = product.images && product.images.length > 0 && hasAsset(product.images[0]) ? product.images[0] : null;
        return (<Link key={product._id} to="/the-shop" state={{ selectedId: product._id }} style={{ textDecoration: "none", color: "inherit" }}><div style={{ aspectRatio: "3/4", overflow: "hidden", background: img ? "none" : "linear-gradient(160deg, " + c.warm + ", " + c.parchment + ")", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "2px" }}>{img ? <img src={urlFor(img).width(300).url()} alt={product.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "8px", color: c.muted, opacity: 0.4 }}>PHOTO</span>}</div><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "12px", margin: "6px 0 2px", color: c.black }}>{product.title}</p><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "12px", color: c.ink }}>{product.price}</span></Link>);
      })}
    </div>
  );
}

function HisNotHersPreview() {
  const [items, setItems] = useState([]);
  useEffect(function () { client.fetch('*[_type == "mensItem" && category == "Outfit Guide"] | order(_createdAt desc) [0...4] { _id, title, mood, image, images }').then(function (data) { setItems(data); }); }, []);
  if (items.length === 0) { return (<Link to="/his-not-hers" style={{ textDecoration: "none", color: "inherit", display: "block" }}><div style={{ display: "flex", gap: "10px" }}><div style={{ flex: 1, height: "200px", background: "linear-gradient(160deg, " + c.warm + ", " + c.parchment + ")", borderRadius: "3px" }} /><div style={{ flex: 1, height: "200px", background: "linear-gradient(160deg, " + c.parchment + ", " + c.cream + ")", borderRadius: "3px", marginTop: "28px" }} /></div></Link>); }
  var left = items.filter(function (_, i) { return i % 2 === 0; });
  var right = items.filter(function (_, i) { return i % 2 === 1; });
  return (
    <div style={{ display: "flex", gap: "10px" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
        {left.map(function (item) {
          var safe = item.images && item.images.length > 0 && item.images[0] && item.images[0].asset ? item.images[0] : (item.image && item.image.asset ? item.image : null);
          return (<Link key={item._id} to="/his-not-hers" state={{ selectedId: item._id }} style={{ textDecoration: "none", color: "inherit" }}><div style={{ height: "200px", borderRadius: "3px", overflow: "hidden", background: safe ? "none" : "linear-gradient(160deg, " + c.warm + ", " + c.parchment + ")" }}>{safe && <img src={urlFor(safe).width(400).url()} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}</div><p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "14px", fontStyle: "italic", margin: "6px 0 0", color: c.black }}>{item.title}</p>{item.mood && <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "11px", color: c.muted, fontStyle: "italic" }}>{item.mood}</span>}</Link>);
        })}
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "10px", marginTop: "28px" }}>
        {right.map(function (item) {
          var safe = item.images && item.images.length > 0 && item.images[0] && item.images[0].asset ? item.images[0] : (item.image && item.image.asset ? item.image : null);
          return (<Link key={item._id} to="/his-not-hers" state={{ selectedId: item._id }} style={{ textDecoration: "none", color: "inherit" }}><div style={{ height: "200px", borderRadius: "3px", overflow: "hidden", background: safe ? "none" : "linear-gradient(160deg, " + c.cream + ", " + c.warm + "66)" }}>{safe && <img src={urlFor(safe).width(400).url()} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}</div><p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "14px", fontStyle: "italic", margin: "6px 0 0", color: c.black }}>{item.title}</p>{item.mood && <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "11px", color: c.muted, fontStyle: "italic" }}>{item.mood}</span>}</Link>);
        })}
      </div>
    </div>
  );
}

function GuidePreview() {
  const [guides, setGuides] = useState([]);
  useEffect(function () { client.fetch('*[_type == "guide"] | order(_createdAt desc) [0...4] { _id, title, category, image }').then(function (data) { setGuides(data); }); }, []);
  var catBgs = { "What I'm Eating": c.warm, "Where I'm Going": c.nude + "88", "How I'm Hosting": c.parchment, "Things I'm Liking": c.pale };
  if (guides.length === 0) { return (<Link to="/the-guide" style={{ textDecoration: "none", color: "inherit", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>{[{ title: "What I'm Eating", bg: c.warm }, { title: "Where I'm Going", bg: c.parchment }, { title: "How I'm Hosting", bg: c.pale }, { title: "Things I'm Liking", bg: c.nude + "88" }].map(function (g, i) { return (<div key={i} style={{ background: g.bg, borderRadius: "3px", padding: "20px 16px", display: "flex", flexDirection: "column", justifyContent: "flex-end", minHeight: "100px" }}><p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "17px", fontStyle: "italic", margin: "0", color: c.black }}>{g.title}</p><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "11px", color: c.red, fontStyle: "italic" }}>Browse</span></div>); })}</Link>); }
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
      {guides.map(function (guide) {
        var bg = catBgs[guide.category] || c.warm;
        return (
          <Link key={guide._id} to="/the-guide" state={{ selectedId: guide._id }} style={{ textDecoration: "none", color: "inherit" }}>
            <div style={{ borderRadius: "3px", overflow: "hidden", position: "relative", minHeight: "120px", background: hasAsset(guide.image) ? "none" : bg, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
              {hasAsset(guide.image) && <img src={urlFor(guide.image).width(400).url()} alt={guide.title} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }} />}
              {guide._id === "c4f01521-9877-46b6-b094-78bd1174a3fb" && <NewSticker />}
              <div style={{ position: "relative", zIndex: 1, padding: "16px", background: hasAsset(guide.image) ? "linear-gradient(transparent, rgba(0,0,0,0.5))" : "none" }}>
                <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "9px", letterSpacing: "1.5px", textTransform: "uppercase", color: hasAsset(guide.image) ? "#F6F0E8" : c.red }}>{guide.category}</span>
                <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "15px", fontStyle: "italic", margin: "2px 0 0", color: hasAsset(guide.image) ? "#F6F0E8" : c.black }}>{guide.title}</p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default function Homepage() {
  const [loaded, setLoaded] = useState(false);
  useEffect(function () { setTimeout(function () { setLoaded(true); }, 50); }, []);
  var fadeIn = function (delay) { return { opacity: loaded ? 1 : 0, transform: loaded ? "translateY(0)" : "translateY(24px)", transition: "all 0.7s cubic-bezier(0.22, 1, 0.36, 1) " + (delay || 0) + "s" }; };
  var linkStyle = { fontFamily: "'Cormorant Garamond', serif", fontSize: "12px", color: c.red, fontStyle: "italic", textDecoration: "none" };

  return (
    <div style={{ minHeight: "100vh", background: c.cream, fontFamily: "'Playfair Display', Georgia, serif", color: c.black }}>
      <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=DM+Serif+Display:ital@0;1&display=swap" rel="stylesheet" />
      <style>{`
        @media (max-width: 600px) {
          .home-masthead-nav > div > div:last-child { height: 0 !important; }
          .home-masthead-nav nav {
            position: absolute !important;
            background: transparent !important;
            backdrop-filter: none !important;
            border: 0 !important;
            pointer-events: none;
          }
          .home-masthead-nav nav > div:first-child {
            flex: 0 0 44px;
            min-height: 44px;
            padding: 12px 0 !important;
            margin-top: -8px;
            pointer-events: auto;
          }
          .home-masthead-nav nav > a {
            top: 12px;
            font-size: 21px !important;
            line-height: 1.2;
            white-space: nowrap;
            pointer-events: auto;
          }
          .home-masthead-art > div { padding-top: 39px !important; }
          .home-masthead-art > div > div {
            aspect-ratio: 720 / 205 !important;
            container-type: inline-size;
          }
          .home-masthead-art svg { top: -6.6cqw !important; }
          .home-masthead-art img {
            width: 23.3333%;
            height: auto !important;
            top: -6.357cqw !important;
          }
          .home-intro { padding: 1px 18px 4px !important; }
          .home-intro > p {
            font-size: 18px !important;
            font-weight: 500;
            line-height: 1.25;
            text-wrap: balance;
          }
          .home-intro-edit { white-space: nowrap; }
          .home-first-divider > div { padding: 22px 0 !important; }
        }
      `}</style>
      <div className="home-masthead-nav"><NavBar /></div>
      <div className="home-masthead-art"><HeroDynamic /></div>
      <div className="home-intro" style={{ textAlign: "center", padding: "0 24px 4px" }}>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", fontStyle: "italic", color: c.ink, margin: 0 }}>New here? Start with <span className="home-intro-edit">The Edit</span> - tap a look to shop it.</p>
      </div>
      <div className="home-first-divider"><BorderDivider /></div>

      <section style={{ padding: "0 20px", position: "relative", ...fadeIn(0.2) }}>
        <Link to="/the-edit" style={{ position: "absolute", top: "-5px", right: "20px", opacity: 0.15, zIndex: 2 }}><FigureWalking /></Link>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "16px" }}>
          <Link to="/the-edit" style={{ textDecoration: "none", color: "inherit" }}><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", letterSpacing: "2.5px", textTransform: "uppercase", color: c.muted }}>01</span><h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "26px", fontWeight: "400", margin: "4px 0 0" }}>The Edit</h2><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "15px", fontStyle: "italic", color: c.ink, margin: "4px 0 0" }}>Outfits I wore. Things I found.</p></Link>
          <Link to="/the-edit" style={linkStyle}>See all</Link>
        </div>
        <Link to="/the-edit" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", color: c.red, textDecoration: "underline", display: "inline-block", margin: "2px 0 14px" }}>Click to shop the edit &#8594;</Link>
        <EditPreview />
      </section>

      <Divider />

      <section style={{ padding: "0 20px", position: "relative", ...fadeIn(0.15) }}>
        <Link to="/the-forum" style={{ position: "absolute", top: "-5px", right: "20px", opacity: 0.15, zIndex: 2 }}><FigureWalking /></Link>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "16px" }}>
          <Link to="/the-forum" style={{ textDecoration: "none", color: "inherit" }}><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", letterSpacing: "2.5px", textTransform: "uppercase", color: c.muted }}>02</span><h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "26px", fontWeight: "400", margin: "4px 0 0" }}>The Forum</h2><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "15px", fontStyle: "italic", color: c.ink, margin: "4px 0 0" }}>Essays on clothes, and everything around them.</p></Link>
          <Link to="/the-forum" style={linkStyle}>See all</Link>
        </div>
        <ForumPreview />
      </section>

      <Divider />

      <section style={{ padding: "0 20px", position: "relative", ...fadeIn(0.35) }}>
        <Link to="/the-guide" style={{ position: "absolute", top: "-8px", right: "20px", opacity: 0.15, zIndex: 2 }}><FigureWalking /></Link>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "16px" }}>
          <Link to="/the-guide" style={{ textDecoration: "none", color: "inherit" }}><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", letterSpacing: "2.5px", textTransform: "uppercase", color: c.muted }}>03</span><h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "26px", fontWeight: "400", margin: "4px 0 0" }}>The Guide</h2><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "15px", fontStyle: "italic", color: c.ink, margin: "4px 0 0" }}>Where I'm going, what I'm eating, how I'm hosting.</p></Link>
          <Link to="/the-guide" style={linkStyle}>See all</Link>
        </div>
        <GuidePreview />
      </section>

      <Divider />

      <section style={{ padding: "0 20px", position: "relative", ...fadeIn(0.3) }}>
        <Link to="/his-not-hers" style={{ position: "absolute", top: "-5px", right: "20px", opacity: 0.15, zIndex: 2 }}><FigureWalking /></Link>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "16px" }}>
          <Link to="/his-not-hers" style={{ textDecoration: "none", color: "inherit" }}><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", letterSpacing: "2.5px", textTransform: "uppercase", color: c.muted }}>04</span><h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "26px", fontWeight: "400", margin: "4px 0 0" }}>His Not Hers</h2><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "15px", fontStyle: "italic", color: c.ink, margin: "4px 0 0" }}>My picks for men's wardrobes.</p></Link>
          <Link to="/his-not-hers" style={linkStyle}>See all</Link>
        </div>
        <HisNotHersPreview />
      </section>

      <Divider />

      <section style={{ padding: "0 20px", position: "relative", ...fadeIn(0.25) }}>
        <Link to="/the-shop" style={{ position: "absolute", top: "-5px", right: "20px", opacity: 0.15, zIndex: 2 }}><FigureWalking /></Link>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "16px" }}>
          <Link to="/the-shop" style={{ textDecoration: "none", color: "inherit" }}><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", letterSpacing: "2.5px", textTransform: "uppercase", color: c.muted }}>05</span><h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "26px", fontWeight: "400", margin: "4px 0 0" }}>The Shop</h2><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "15px", fontStyle: "italic", color: c.ink, margin: "4px 0 0" }}>Shop special things I've made and collected.</p></Link>
          <Link to="/the-shop" style={linkStyle}>See all</Link>
        </div>
        <ShopPreview />
      </section>

      <Divider />
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "44px", padding: "0 20px 16px", margin: "-12px 0 0", boxSizing: "content-box" }}>
        <Link to="/personal-styling" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", color: "#96382e", textDecoration: "underline", textUnderlineOffset: "3px", font: "700 19px/1.12 Cormorant Garamond, Georgia, serif" }}>Book a styling session with me →</Link>
      </div>
      <SubscribeBox />
      <HonestyBox />

      <footer style={{ padding: "32px 24px 48px", textAlign: "center", borderTop: "1px solid " + c.pale }}>
        <p style={{ fontFamily: "'Caveat', cursive", fontSize: "24px", color: c.black, margin: "0 0 16px" }}>Tallest Tiptoes</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "24px", marginBottom: "20px" }}>
          <a href="https://www.instagram.com/tallest_tiptoesss" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "12px", color: c.muted, textDecoration: "none" }}>Instagram</a>
          <a href="https://substack.com/@sophiazami" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "12px", color: c.muted, textDecoration: "none" }}>Substack</a>
          <a href="https://shopmy.us/sophiazami/closet" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "12px", color: c.muted, textDecoration: "none" }}>ShopMy</a>
        </div>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "11px", color: c.light, margin: 0 }}>2026 Tallest Tiptoes</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "12px" }}>
          <Link to="/privacy-policy" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", color: c.light, textDecoration: "none" }}>Privacy Policy</Link>
          <Link to="/terms-and-conditions" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", color: c.light, textDecoration: "none" }}>Terms & Conditions</Link>
        </div>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "13px", color: c.muted, margin: "16px 0 0" }}>Website by <a href="mailto:estellebotton1@gmail.com" style={{ color: c.muted, textDecoration: "none" }}>Estelle Botton</a></p>
      </footer>
    </div>
  );
}
