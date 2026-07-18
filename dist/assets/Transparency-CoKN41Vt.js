import{j as a}from"./vendor-motion-XhmsK6Gf.js";import{u as i,a as n,c as s,d as l}from"./index-hqJoMCDw.js";import"./vendor-react-nf7bT_Uh.js";function p(){const{t}=i(),r=[{icon:a.jsx(n,{width:24,height:24}),title:t("transparency.card1Title"),desc:t("transparency.card1Desc"),label:t("transparency.card1Label"),value:t("transparency.card1Value"),teal:!0},{icon:a.jsx(s,{width:24,height:24}),title:t("transparency.card2Title"),desc:t("transparency.card2Desc"),label:t("transparency.card2Label"),value:t("transparency.card2Value"),teal:!1},{icon:a.jsx(l,{width:24,height:24}),title:t("transparency.card3Title"),desc:t("transparency.card3Desc"),label:t("transparency.card3Label"),value:t("transparency.card3Value"),teal:!1}];return a.jsxs("section",{id:"transparencia",style:{position:"relative"},children:[a.jsxs("div",{style:{position:"relative",overflow:"hidden",display:"flex",alignItems:"center",minHeight:"clamp(560px, 78vh, 760px)",maxWidth:"var(--maxw)",margin:"0 auto"},children:[a.jsxs("video",{muted:!0,loop:!0,autoPlay:!0,playsInline:!0,preload:"metadata",disablePictureInPicture:!0,className:"trans-video",style:{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"center center",zIndex:0},children:[a.jsx("source",{src:"/card-bg.webm",type:"video/webm"}),a.jsx("source",{src:"/card-bg.mp4",type:"video/mp4"}),a.jsx("track",{kind:"captions"})]}),a.jsx("div",{className:"trans-overlay",style:{position:"absolute",inset:0,background:`
            linear-gradient(
              to bottom,
              rgba(12,10,7,0.72) 0%,
              rgba(12,10,7,0.52) 42%,
              rgba(12,10,7,0.52) 58%,
              rgba(12,10,7,0.85) 100%
            )
          `,zIndex:1}}),a.jsx("div",{style:{position:"relative",zIndex:2,width:"100%",padding:"clamp(48px, 7vh, 84px) clamp(20px, 5vw, 80px)"},children:a.jsxs("div",{style:{maxWidth:"var(--maxw)",margin:"0 auto"},children:[a.jsxs("div",{className:"trans-heading",style:{textAlign:"center",marginBottom:"clamp(20px, 3vw, 36px)"},children:[a.jsxs("h2",{className:"h2",style:{color:"#fbf6ec"},children:[t("transparency.titleA"),a.jsx("br",{}),a.jsx("span",{className:"teal",children:t("transparency.titleB")})]}),a.jsx("p",{className:"lead trans-lead",style:{marginTop:14,color:"rgba(212,200,185,0.85)",maxWidth:460,margin:"14px auto 0",fontSize:"1rem"},children:t("transparency.lead")})]}),a.jsx("div",{className:"trans-cards",style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:16,maxWidth:860,margin:"0 auto"},children:r.map(e=>a.jsxs("div",{className:"trans-card-item",style:{background:"rgba(9,7,4,0.72)",border:"1px solid rgba(240,230,212,0.1)",borderRadius:"var(--radius)",padding:"20px",display:"flex",gap:12},children:[a.jsx("div",{style:{width:36,height:36,borderRadius:9,display:"grid",placeItems:"center",flexShrink:0,background:"rgba(0,195,166,0.1)",border:"1px solid rgba(0,195,166,0.22)",color:"var(--teal)"},children:e.icon}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,flex:1,minWidth:0},children:[a.jsx("h3",{style:{fontFamily:"var(--font-display)",fontWeight:500,fontSize:"clamp(0.85rem, 1.2vw, 1rem)",letterSpacing:"-0.02em",color:"#fbf6ec",margin:0},children:e.title}),a.jsx("p",{className:"trans-card-desc",style:{fontSize:"0.82rem",color:"rgba(157,145,125,0.9)",lineHeight:1.5,margin:0},children:e.desc}),a.jsxs("div",{className:"trans-card-stat",style:{paddingTop:6,borderTop:"1px solid rgba(240,230,212,0.08)",marginTop:2},children:[a.jsx("div",{className:"trans-card-stat-label",style:{fontSize:"0.66rem",color:"rgba(157,145,125,0.6)",letterSpacing:"0.06em",textTransform:"uppercase",marginBottom:2},children:e.label}),a.jsx("div",{style:{fontFamily:"var(--font-display)",fontWeight:600,fontSize:"0.88rem",color:e.teal?"var(--teal)":"var(--ink)"},children:e.value})]})]})]},e.title))})]})})]}),a.jsx("style",{children:`
      /* ── Desktop default ── */
      .trans-card-item {
        flex-direction: column;
      }

      /* ── Mobile overrides (≤ 640px) ── */
      @media (max-width: 640px) {
        /* Shift video focal point left */
        .trans-video {
          object-position: 25% center !important;
        }

        /* Darken overlay on mobile for legibility */
        #transparencia .trans-overlay {
          background: linear-gradient(
            to bottom,
            rgba(12,10,7,0.70) 0%,
            rgba(12,10,7,0.45) 40%,
            rgba(12,10,7,0.55) 60%,
            rgba(12,10,7,0.85) 100%
          ) !important;
        }

        /* Shrink heading */
        #transparencia .h2 {
          font-size: clamp(1.55rem, 6.5vw, 2rem) !important;
          line-height: 1.2 !important;
        }

        /* Tighter heading gap */
        .trans-heading {
          margin-bottom: 14px !important;
        }

        /* Hide subtext */
        .trans-lead {
          display: none;
        }

        /* Single column compact cards */
        .trans-cards {
          grid-template-columns: 1fr !important;
          gap: 8px !important;
          max-width: 100% !important;
        }

        /* Compact card layout: row (icon left, text+stat right) */
        .trans-card-item {
          flex-direction: row !important;
          align-items: center !important;
          padding: 14px 16px !important;
          gap: 14px !important;
        }

        /* Icon stays fixed size */
        .trans-card-item > div:first-child {
          flex-shrink: 0;
        }

        /* Text wrapper fills remaining space */
        .trans-card-item > div:last-child {
          flex: 1;
          min-width: 0;
        }

        .trans-card-item h4 {
          font-size: 0.88rem !important;
        }

        /* Hide desc */
        .trans-card-desc {
          display: none;
        }

        /* Stat inline — no top border */
        .trans-card-stat {
          border-top: none !important;
          padding-top: 0 !important;
          margin-top: 2px !important;
          display: flex !important;
          gap: 5px !important;
          align-items: center !important;
        }

        .trans-card-stat-label {
          margin-bottom: 0 !important;
        }

        .trans-card-stat-label::after {
          content: ':';
        }

        /* Fine print */
        .trans-fine {
          margin-top: 10px !important;
          font-size: 10px !important;
        }
      }
    `})]})}export{p as default};
