import { useState, useEffect } from "react";
import NavBar from "../src/NavBar";
import HonestyBox from "../src/HonestyBox";
import { client, urlFor } from "../src/sanityClient";
import { Link, useLocation, useSearchParams } from "react-router-dom";


var c = {
  red: "#A33B2E", oldRose: "#B98589", ink: "#3D3633", black: "#1A1A1A",
  cream: "#F6F0E8", parchment: "#EDE4D8", warm: "#E0D2C2", pale: "#EAE2D8",
  muted: "#8A7E72", light: "#B8AA9C", white: "#FBF8F4",
};


var moods = ["All", "Errands", "Dinner", "Weekend", "Event", "Daytime", "Night Out", "Work", "Vacation"];


export default function TheEdit() {
  const [outfits, setOutfits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeMood, setActiveMood] = useState("All");
  const [selected, setSelected] = useState(null);


  useEffect(function () {
    client.fetch('*[_type == "outfit"] | order(_createdAt desc) { _id, title, mood, date, image, images, note, items }')
      .then(function (data) { setOutfits(data); setLoading(false); })
      .catch(function () { setLoading(false); });
  }, []);


  var location = useLocation();
  useEffect(function () {
    if (location.state && location.state.selectedId && outfits.length > 0) {
      var match = outfits.find(function (o) { return o._id === location.state.selectedId; });
      if (match) setSelected(match);
    }
  }, [outfits, location.state]);


  const [searchParams] = useSearchParams();
  useEffect(function () {
    var outfitId = searchParams.get("outfit");
    if (outfitId && outfits.length > 0) {
      var match = outfits.find(function (o) { return o._id === outfitId; });
      if (match) setSelected(match);
    }
  }, [outfits, searchParams]);


  useEffect(function () {
    if (selected) { window.history.replaceState(null, "", "/the-edit?outfit=" + selected._id); }
    else { window.history.replaceState(null, "", "/the-edit"); }
  }, [selected]);


  var filtered = activeMood === "All" ? outfits : outfits.filter(function (o) { return o.mood === activeMood; });
  // Puffers sit under the two just-updated vacation edits, as on the homepage.
  var ordered = filtered.slice();
  var pufferIndex = ordered.findIndex(function (o) { return /puffer/i.test(o.title || ""); });
  var lastUpdatedIndex = ordered.reduce(function (last, o, i) { return UPDATED_IDS.indexOf(o._id) !== -1 ? i : last; }, -1);
  if (pufferIndex !== -1 && pufferIndex < lastUpdatedIndex) {
    var puffer = ordered.splice(pufferIndex, 1)[0];
    ordered.splice(lastUpdatedIndex, 0, puffer);
  }
  filtered = ordered;
  var leftCol = filtered.filter(function (_, i) { return i % 2 === 0; });
  var rightCol = filtered.filter(function (_, i) { return i % 2 === 1; });


  if (selected) { return <OutfitDetail outfit={selected} allOutfits={filtered} onOpen={function (o) { setSelected(o); window.scrollTo(0, 0); }} onClose={function () { setSelected(null); }} />; }


  return (
    <div style={{ minHeight: "100vh", background: c.cream, fontFamily: "'Playfair Display', Georgia, serif", color: c.black }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=DM+Serif+Display:ital@0;1&family=Caveat:wght@400;500;600&display=swap" rel="stylesheet" />
      <NavBar />
      <div style={{ padding: "32px 20px 0" }}>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "32px", fontWeight: "400", margin: "0 0 6px" }}>The Edit</h1>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "14px", fontStyle: "italic", color: c.muted, margin: "0" }}>What I wore and where I wore it</p>
      </div>
      <div style={{ display: "flex", gap: "6px", padding: "20px 20px 24px", overflowX: "auto", WebkitOverflowScrolling: "touch", scrollbarWidth: "none" }}>
        {moods.map(function (mood) { return (<button key={mood} onClick={function () { setActiveMood(mood); }} style={{ padding: "7px 16px", fontSize: "11px", fontFamily: "'Cormorant Garamond', serif", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase", whiteSpace: "nowrap", background: activeMood === mood ? c.black : "transparent", color: activeMood === mood ? c.cream : c.ink, border: "1px solid " + (activeMood === mood ? c.black : c.light), borderRadius: "2px", cursor: "pointer" }}>{mood}</button>); })}
      </div>
      {loading && (<div style={{ padding: "60px 20px", textAlign: "center" }}><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "14px", color: c.muted, fontStyle: "italic" }}>Loading...</p></div>)}
      {!loading && filtered.length === 0 && (<div style={{ padding: "60px 20px", textAlign: "center" }}><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", color: c.muted, fontStyle: "italic" }}>Coming soon</p></div>)}
      {filtered.length > 0 && (
        <div style={{ display: "flex", gap: "12px", padding: "0 20px 40px" }}>
          <div style={{ flex: 1 }}>{leftCol.map(function (outfit) { return <OutfitCard key={outfit._id} outfit={outfit} onClick={function () { setSelected(outfit); }} />; })}</div>
          <div style={{ flex: 1, marginTop: "32px" }}>{rightCol.map(function (outfit) { return <OutfitCard key={outfit._id} outfit={outfit} onClick={function () { setSelected(outfit); }} />; })}</div>
        </div>
      )}
      <HonestyBox />
      <footer style={{ padding: "24px 24px 40px", textAlign: "center", borderTop: "1px solid " + c.pale }}><p style={{ fontFamily: "'Caveat', cursive", fontSize: "20px", color: c.black, margin: "0" }}>Tallest Tiptoes</p></footer>
    </div>
  );
}


var UPDATED_IDS = ["f9b9173d-ff67-48a3-bbad-2d13d355172e", "21f5effd-b71b-4d18-8477-96d4e19f280d"];


function UpdatedSticker() {
  return <span data-edit-updated="true" style={{ position: "absolute", zIndex: 12, top: "8px", right: "8px", padding: "5px 9px 4px", minHeight: "22px", display: "grid", placeItems: "center", borderRadius: "2px", background: c.red, color: "#fff8ef", font: "700 12px/1 Cormorant Garamond, Georgia, serif", letterSpacing: "1.1px", textTransform: "uppercase", boxShadow: "0 1px 3px #24160e33", pointerEvents: "none" }}>Just Updated</span>;
}


function OutfitCard({ outfit, onClick }) {
  var h = 260 + (outfit._id ? outfit._id.charCodeAt(0) % 80 : 40);
  return (
    <div onClick={onClick} style={{ cursor: "pointer", marginBottom: "12px" }}>
      <div style={{ height: h + "px", borderRadius: "3px", overflow: "hidden", background: outfit.image ? "none" : "linear-gradient(160deg, " + c.warm + ", " + c.parchment + ")", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        {outfit.image ? (<img src={urlFor(outfit.image).width(400).url()} alt={outfit.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />) : (<span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "9px", color: c.muted, opacity: 0.4 }}>PHOTO</span>)}
        {UPDATED_IDS.indexOf(outfit._id) !== -1 && <UpdatedSticker />}
        {outfit.date && (<div style={{ position: "absolute", bottom: "8px", left: "8px", background: c.cream + "CC", padding: "3px 8px", borderRadius: "2px" }}><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", color: c.ink }}>{new Date(outfit.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span></div>)}
      </div>
      <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "14px", fontStyle: "italic", margin: "8px 0 0", lineHeight: "1.3", color: c.black }}>{outfit.title}</p>
      {outfit.mood && <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "11px", color: c.muted, fontStyle: "italic" }}>{outfit.mood}</span>}
    </div>
  );
}


function OutfitDetail({ outfit, allOutfits, onOpen, onClose }) {
  const [currentImg, setCurrentImg] = useState(0);
  var allImages = [];
  if (outfit.image) allImages.push(outfit.image);
  if (outfit.images) allImages = allImages.concat(outfit.images);
  if (allImages.length === 0) allImages = [null];


  // Next outfit: newest to oldest, matching the Edit grid.
  // After the last one, wrap to the first.
  // Hidden when there is only one outfit.
  var nextOutfit = null;
  if (allOutfits && allOutfits.length > 1) {
    var outfitIdx = allOutfits.findIndex(function (o) { return o._id === outfit._id; });
    if (outfitIdx >= 0) {
      var nextIdx = outfitIdx + 1;
      if (nextIdx >= allOutfits.length) nextIdx = 0;
      nextOutfit = allOutfits[nextIdx];
    }
  }


  return (
    <div style={{ minHeight: "100vh", background: c.cream, fontFamily: "'Playfair Display', Georgia, serif", color: c.black }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=DM+Serif+Display:ital@0;1&display=swap" rel="stylesheet" />
      <NavBar />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 20px", borderBottom: "1px solid " + c.pale }}>
        <span onClick={onClose} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "13px", color: c.muted, cursor: "pointer" }}>← Back</span>
        <span onClick={onClose} style={{ fontFamily: "'DM Serif Display', serif", fontSize: "16px", color: c.black, cursor: "pointer" }}>The Edit</span>
        <span onClick={function () {
          var url = "https://tallest-tiptoes.com/the-edit?outfit=" + outfit._id;
          if (navigator.share) { navigator.share({ title: outfit.title, url: url }); }
          else { navigator.clipboard.writeText(url); }
        }} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "13px", color: c.muted, cursor: "pointer" }}>Share</span>
      </div>


      <div style={{ position: "relative", height: "460px", overflow: "hidden", background: "linear-gradient(135deg, " + c.warm + ", " + c.parchment + ")" }}>
        {allImages[currentImg] ? (<img src={urlFor(allImages[currentImg]).width(1000).url()} alt={outfit.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />) : null}
        {allImages.length > 1 && (
          <div>
            <div onClick={function () { setCurrentImg(currentImg > 0 ? currentImg - 1 : allImages.length - 1); }} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", width: "36px", height: "36px", borderRadius: "50%", background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#fff", fontSize: "18px" }}>‹</div>
            <div onClick={function () { setCurrentImg(currentImg < allImages.length - 1 ? currentImg + 1 : 0); }} style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", width: "36px", height: "36px", borderRadius: "50%", background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#fff", fontSize: "18px" }}>›</div>
            <div style={{ position: "absolute", bottom: "12px", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "6px" }}>{allImages.map(function (_, i) { return <div key={i} style={{ width: "7px", height: "7px", borderRadius: "50%", background: i === currentImg ? "#fff" : "rgba(255,255,255,0.4)" }} />; })}</div>
          </div>
        )}
      </div>


      <div style={{ padding: "24px 20px 8px" }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", color: c.red }}>{outfit.date ? new Date(outfit.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : ""}{outfit.mood ? " \u00B7 " + outfit.mood : ""}</span>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "24px", fontWeight: "400", fontStyle: "italic", margin: "6px 0 0", lineHeight: "1.3" }}>{outfit.title}</h2>
      </div>


      {outfit.note && (<div style={{ padding: "12px 20px 20px" }}><div style={{ padding: "16px", background: c.parchment, borderRadius: "3px", borderLeft: "3px solid " + c.red }}><p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: outfit._id === "6accae52-539a-4001-a60d-3966e1c08e08" ? "18px" : "14px", fontStyle: "italic", color: c.ink, margin: "0", lineHeight: "1.6" }}>{outfit.note}</p></div></div>)}


      {outfit.items && outfit.items.length > 0 && (
        <div style={{ padding: "0 20px 20px" }}>
          <style>{`
            .edit-product-row { display: flex; align-items: center; gap: 16px; margin-bottom: 14px; }
            .edit-product-photo { width: 160px; height: auto; flex: none; display: block; border-radius: 3px; }
            .edit-product-caption { display: flex; align-items: center; justify-content: space-between; box-sizing: border-box; flex: 1; min-width: 0; gap: 8px; padding: 10px 14px; }
            .edit-product-caption > div { min-width: 0; overflow-wrap: anywhere; }
            .edit-product-price { flex-shrink: 0; max-width: 48%; text-align: right; overflow-wrap: anywhere; }
            @media (max-width: 600px) {
              .edit-product-row { gap: 12px; }
              .edit-product-photo { width: clamp(103px, 30.77vw, 120px); }
              .edit-product-caption { padding-inline: 12px; }
            }
            @media (max-width: 345px) {
              .edit-product-row { gap: 10px; }
              .edit-product-caption { padding: 8px 9px; gap: 6px; }
              .edit-product-caption p { line-height: 1.3; }
            }
          `}</style>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", letterSpacing: "2.5px", textTransform: "uppercase", color: c.muted }}>THE BREAKDOWN</span>
            <div style={{ flex: 1, height: "1px", background: c.pale }} />
          </div>
          {outfit.items.map(function (item, i) {
            var photoDimensions = item.image?.asset?._ref?.match(/-(\d+)x(\d+)-[a-z0-9]+$/i);
            var captionHeight = photoDimensions ? 2 + 80 * Number(photoDimensions[2]) / Number(photoDimensions[1]) : 102;
            var itemContent = item.image ? (
              <div className="edit-product-row" style={{ cursor: item.link ? "pointer" : "default" }}>
                <img className="edit-product-photo" src={urlFor(item.image).width(480).url()} alt={item.piece} />
                <div className="edit-product-caption" style={{ minHeight: captionHeight, border: "1px solid " + c.pale, borderRadius: "3px", background: c.white }}>
                  <div><p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "15px", fontStyle: "italic", margin: "0 0 2px", color: c.black }}>{item.piece}</p><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "12px", color: c.muted }}>{item.brand}</span></div>
                  <span className="edit-product-price" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "13px", fontWeight: "600", color: c.red }}>{item.price}</span>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", alignItems: "stretch", marginBottom: "8px", borderRadius: "3px", overflow: "hidden", border: "1px solid " + c.pale, background: c.white, cursor: item.link ? "pointer" : "default" }}>
                <div style={{ width: "80px", flexShrink: 0, overflow: "hidden", background: item.image ? "none" : "linear-gradient(135deg, " + c.pale + ", " + c.warm + "44)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {item.image ? (<img src={urlFor(item.image).width(200).url()} alt={item.piece} style={{ width: "100%", height: "100%", objectFit: "cover" }} />) : (<span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "8px", color: c.muted, opacity: 0.4 }}>PHOTO</span>)}
                </div>
                <div style={{ padding: "12px 14px", flex: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div><p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "15px", fontStyle: "italic", margin: "0 0 2px", color: c.black }}>{item.piece}</p><span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "12px", color: c.muted }}>{item.brand}</span></div>
                  <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "13px", fontWeight: "600", color: c.red }}>{item.price}</span>
                </div>
              </div>
            );
            if (item.link) { return <a key={i} href={item.link} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "inherit" }}>{itemContent}</a>; }
            return <div key={i}>{itemContent}</div>;
          })}
        </div>
      )}


      {nextOutfit && (
        <div style={{ padding: "10px 20px 28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10px", letterSpacing: "2.5px", textTransform: "uppercase", color: c.muted }}>NEXT OUTFIT</span>
            <div style={{ flex: 1, height: "1px", background: c.pale }} />
          </div>
          <div onClick={function () { onOpen(nextOutfit); }} style={{ cursor: "pointer" }}>
            <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: "19px", fontStyle: "italic", margin: "0", lineHeight: "1.3", color: c.black }}>{nextOutfit.title}</p>
            {nextOutfit.mood && (<p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "13px", color: c.muted, margin: "4px 0 0" }}>{nextOutfit.mood}</p>)}
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "27px", fontWeight: "600", color: c.red, margin: "2px 0 0", textDecoration: "underline", lineHeight: "1.25", minHeight: "44px", display: "flex", alignItems: "center" }}>Next outfit →</p>
          </div>
        </div>
      )}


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
