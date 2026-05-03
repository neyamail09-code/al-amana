import Head from 'next/head'
import { useState, useEffect, useCallback } from 'react'

// ─── CODE ADMIN (à changer avant de déployer) ──────────────────────────────
const ADMIN_CODE = "AMANA2024"

// ─── CONFIGURATION PAR DÉFAUT ──────────────────────────────────────────────
const DEFAULT_CONFIG = {
  nomGroupe: "AL-AMĀNA INVEST",
  slogan: "S'unir pour bâtir, ensemble dans la confiance.",
  devise: "FCFA",
  indicatifPays: "+226",
  pays: "Burkina Faso",
  dateCreation: "2025-01-01",
  dateExpiration: "2026-12-31",
  cotisationMensuelle: 10000,
  jourLimitePaiement: 5,
  pourcentageReserve: 10,
  preavisRetrait: 3,
  membresMinimum: 100,
  responsableNom: "Ibrahim Al-Amine",
  responsableNumero: "AAI-001",
  responsableTel: "+226 70 11 22 33",
  compteDepot: "BF-CIB-2024-00147",
  banque: "Coris Bank International",
  rib: "BF089 00023 00000147890 12",
  objectifCapital: 5000000,
  amendeRetard: 1000,
}

// ─── DONNÉES INITIALES ─────────────────────────────────────────────────────
const INIT_MEMBERS = [
  { id:1, numero:"AAI-001", nom:"Al-Amine",  prenom:"Ibrahim",  habitation:"Ouagadougou",    telephone:"+226 70 11 22 33", urgence:"+226 76 99 88 77", versements:120000, dateAdhesion:"2025-01-15", statut:"actif",  role:"Responsable Financier", parrain:null },
  { id:2, numero:"AAI-002", nom:"Diallo",     prenom:"Fatimata", habitation:"Bobo-Dioulasso", telephone:"+226 71 22 33 44", urgence:"+226 70 77 66 55", versements:90000,  dateAdhesion:"2025-01-20", statut:"actif",  role:"Secrétaire",            parrain:"AAI-001" },
  { id:3, numero:"AAI-003", nom:"Ouédraogo",  prenom:"Youssef",  habitation:"Koudougou",      telephone:"+226 65 33 44 55", urgence:"+226 70 11 00 99", versements:150000, dateAdhesion:"2025-02-01", statut:"actif",  role:"Trésorier",             parrain:"AAI-001" },
  { id:4, numero:"AAI-004", nom:"Konaté",     prenom:"Mariam",   habitation:"Ouagadougou",    telephone:"+226 70 44 55 66", urgence:"+226 76 22 11 00", versements:100000, dateAdhesion:"2025-02-10", statut:"actif",  role:"Membre",                parrain:"AAI-002" },
  { id:5, numero:"AAI-005", nom:"Touré",      prenom:"Moussa",   habitation:"Banfora",        telephone:"+226 65 55 66 77", urgence:"+226 70 33 22 11", versements:40000,  dateAdhesion:"2025-03-01", statut:"retard", role:"Membre",                parrain:"AAI-002" },
  { id:6, numero:"AAI-006", nom:"Sawadogo",   prenom:"Aminata",  habitation:"Dédougou",       telephone:"+226 71 66 77 88", urgence:"+226 65 44 33 22", versements:110000, dateAdhesion:"2025-03-15", statut:"actif",  role:"Membre",                parrain:"AAI-003" },
]
const INIT_VOTES = [
  { id:1, sujet:"Achat terrain agricole 3 hectares",    description:"Acquisition d'un terrain de 3 ha à Ouagadougou. Budget : 3 500 000 FCFA.", pour:4, contre:1, abstention:1, statut:"ouvert", deadline:"2026-05-30", proposePar:"AAI-001" },
  { id:2, sujet:"Augmentation cotisation mensuelle",    description:"Porter la cotisation de 10 000 à 15 000 FCFA.",                            pour:2, contre:3, abstention:1, statut:"ouvert", deadline:"2026-05-20", proposePar:"AAI-003" },
]
const INIT_PROJETS = [
  { id:1, nom:"Terrain Agricole",       lieu:"Ouagadougou",    budget:3500000, collecte:2100000, statut:"En cours",       desc:"Acquisition d'un terrain pour agriculture collective.", categorie:"Agriculture" },
  { id:2, nom:"Ferme Avicole",          lieu:"Bobo-Dioulasso", budget:6000000, collecte:1500000, statut:"En préparation", desc:"Lancement d'une ferme avicole à grande échelle.",        categorie:"Élevage"    },
  { id:3, nom:"Matériel Construction",  lieu:"Multi-sites",    budget:2000000, collecte:2000000, statut:"Financé ✓",      desc:"Achat de matériel de construction partagé.",             categorie:"Construction"},
]
const INIT_TRANSACTIONS = [
  { id:1, memberId:1, montant:10000, date:"2026-04-05", mois:"Avril 2026", note:"Cotisation mensuelle" },
  { id:2, memberId:2, montant:10000, date:"2026-04-04", mois:"Avril 2026", note:"Cotisation mensuelle" },
  { id:3, memberId:3, montant:10000, date:"2026-04-05", mois:"Avril 2026", note:"Cotisation mensuelle" },
  { id:4, memberId:6, montant:10000, date:"2026-04-03", mois:"Avril 2026", note:"Cotisation mensuelle" },
]

// ─── COULEURS ──────────────────────────────────────────────────────────────
const G = {
  g1:"#0f5c2e", g2:"#1a7a3c", g3:"#25a050",
  gold:"#b8912a", goldL:"#d4a83a",
  cream:"#faf6ee", dark:"#0a2416", darkM:"#143d24",
  gray:"#6b7c74", grayL:"#e8ede9",
  white:"#ffffff", red:"#b91c1c", orange:"#d97706", blue:"#1d4ed8",
}

const fmt = n => new Intl.NumberFormat("fr-FR").format(Math.round(n))

// ─── LOGO SVG ──────────────────────────────────────────────────────────────
const Logo = ({ size = 100 }) => (
  <svg viewBox="0 0 200 200" width={size} height={size}>
    <defs>
      <linearGradient id="tg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#25a050"/><stop offset="100%" stopColor="#0f5c2e"/></linearGradient>
      <linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#d4a83a"/><stop offset="100%" stopColor="#b8912a"/></linearGradient>
    </defs>
    <circle cx="100" cy="92" r="76" fill="none" stroke="url(#tg)" strokeWidth="5.5"/>
    <path d="M38 128 Q55 110 72 120 Q86 128 100 136 Q114 128 128 120 Q145 110 162 128" fill="none" stroke="url(#tg)" strokeWidth="5" strokeLinecap="round"/>
    <path d="M48 143 Q62 124 78 132 Q90 138 100 148 Q110 138 122 132 Q138 124 152 143" fill="none" stroke="url(#tg)" strokeWidth="4.5" strokeLinecap="round"/>
    <path d="M95 132 Q98 102 100 72 Q102 102 105 132" fill="url(#gg)"/>
    <ellipse cx="84" cy="98" rx="13" ry="8" fill="url(#tg)" transform="rotate(-35 84 98)"/>
    <ellipse cx="116" cy="98" rx="13" ry="8" fill="url(#tg)" transform="rotate(35 116 98)"/>
    <ellipse cx="76" cy="82" rx="12" ry="7" fill="#1a7a3c" transform="rotate(-50 76 82)"/>
    <ellipse cx="124" cy="82" rx="12" ry="7" fill="#1a7a3c" transform="rotate(50 124 82)"/>
    <ellipse cx="88" cy="66" rx="11" ry="7" fill="url(#tg)" transform="rotate(-22 88 66)"/>
    <ellipse cx="112" cy="66" rx="11" ry="7" fill="url(#tg)" transform="rotate(22 112 66)"/>
    <ellipse cx="100" cy="54" rx="10" ry="6.5" fill="#25a050"/>
    <path d="M93 28 Q101 21 110 28 Q105 24 100 28 Q104 33 98 35 Q103 30 93 28Z" fill="url(#gg)"/>
    <polygon points="100,17 102,23 108,23 103,27 105,33 100,29.5 95,33 97,27 92,23 98,23" fill="url(#gg)" transform="scale(0.55) translate(80 12)"/>
  </svg>
)

const NAV = [
  { key:"accueil",  emoji:"🏠", label:"Accueil"  },
  { key:"membres",  emoji:"👥", label:"Membres"  },
  { key:"caisse",   emoji:"💰", label:"Caisse"   },
  { key:"projets",  emoji:"📊", label:"Projets"  },
  { key:"votes",    emoji:"🗳️", label:"Votes"    },
  { key:"regles",   emoji:"📜", label:"Règles"   },
  { key:"params",   emoji:"⚙️", label:"Params"   },
]

// ─── COMPOSANT PRINCIPAL ───────────────────────────────────────────────────
export default function AlAmanaInvest() {
  const [splash,     setSplash]     = useState(true)
  const [page,       setPage]       = useState("accueil")
  const [cfg,        setCfg]        = useState(DEFAULT_CONFIG)
  const [cfgEdit,    setCfgEdit]    = useState(DEFAULT_CONFIG)
  const [cfgDirty,   setCfgDirty]   = useState(false)
  const [members,    setMembers]    = useState(INIT_MEMBERS)
  const [votes,      setVotes]      = useState(INIT_VOTES)
  const [projets,    setProjets]    = useState(INIT_PROJETS)
  const [txns,       setTxns]       = useState(INIT_TRANSACTIONS)
  const [notifs,     setNotifs]     = useState([
    { id:1, msg:"Ibrahim Al-Amine a versé 10 000 FCFA",       time:"Il y a 2h", read:false },
    { id:2, msg:"Réunion du groupe le 30 du mois",            time:"Il y a 1j", read:false },
    { id:3, msg:"Nouveau membre : Sawadogo Aminata inscrit(e)", time:"Il y a 3j", read:true  },
  ])
  const [isAdmin,    setIsAdmin]    = useState(false)
  const [userVotes,  setUserVotes]  = useState({})
  const [toast,      setToast]      = useState(null)
  const [modal,      setModal]      = useState(null)
  const [selectedM,  setSelectedM]  = useState(null)
  const [search,     setSearch]     = useState("")
  const [filterS,    setFilterS]    = useState("tous")

  // Formulaires
  const [fIns,    setFIns]    = useState({ nom:"", prenom:"", habitation:"Ouagadougou", telephone:"+226 ", urgence:"+226 ", parrain:"", e1:false, e2:false, e3:false })
  const [fVer,    setFVer]    = useState({ membreId:"", montant:"", mois:"", note:"Cotisation mensuelle" })
  const [fVote,   setFVote]   = useState({ sujet:"", description:"", deadline:"" })
  const [fProjet, setFProjet] = useState({ nom:"", lieu:"", budget:"", desc:"", categorie:"Agriculture", dateDebut:"" })
  const [fAdmin,  setFAdmin]  = useState("")

  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 3200)
    return () => clearTimeout(t)
  }, [])

  // Sauvegarder dans localStorage pour persistance basique
  useEffect(() => {
    if (typeof window === 'undefined') return
    try {
      const saved = localStorage.getItem('alamana_data')
      if (saved) {
        const data = JSON.parse(saved)
        if (data.members)  setMembers(data.members)
        if (data.txns)     setTxns(data.txns)
        if (data.votes)    setVotes(data.votes)
        if (data.projets)  setProjets(data.projets)
        if (data.cfg)      { setCfg(data.cfg); setCfgEdit(data.cfg) }
        if (data.notifs)   setNotifs(data.notifs)
      }
    } catch(e) {}
  }, [])

  const save = useCallback((updates) => {
    if (typeof window === 'undefined') return
    try {
      const current = JSON.parse(localStorage.getItem('alamana_data') || '{}')
      localStorage.setItem('alamana_data', JSON.stringify({ ...current, ...updates }))
    } catch(e) {}
  }, [])

  const toast$ = useCallback((msg, err=false) => {
    setToast({ msg, err })
    setTimeout(() => setToast(null), 3500)
  }, [])

  const notif$ = useCallback((msg) => {
    setNotifs(p => {
      const next = [{ id:Date.now(), msg, time:"À l'instant", read:false }, ...p]
      save({ notifs: next })
      return next
    })
  }, [save])

  // Calculs
  const totalVersements = members.reduce((s,m) => s + m.versements, 0)
  const reserve         = Math.round(totalVersements * cfg.pourcentageReserve / 100)
  const disponible      = totalVersements - reserve
  const unread          = notifs.filter(n => !n.read).length

  const filteredMembers = members
    .filter(m => filterS === "tous" || m.statut === filterS)
    .filter(m => !search || `${m.prenom} ${m.nom} ${m.numero}`.toLowerCase().includes(search.toLowerCase()))

  // ── ACTIONS ──────────────────────────────────────────────────────────────
  const doInscription = () => {
    if (!fIns.nom || !fIns.prenom || !fIns.telephone) return toast$("Champs obligatoires manquants (*)", true)
    if (!fIns.e1 || !fIns.e2 || !fIns.e3) return toast$("Acceptez toutes les conditions d'adhésion", true)
    const id     = members.length + 1
    const numero = `AAI-${String(id).padStart(3,"0")}`
    const newM   = { id, numero, nom:fIns.nom, prenom:fIns.prenom, habitation:fIns.habitation, telephone:fIns.telephone, urgence:fIns.urgence, parrain:fIns.parrain||null, versements:0, dateAdhesion:new Date().toISOString().slice(0,10), statut:"actif", role:"Membre" }
    setMembers(p => { const next = [...p, newM]; save({ members:next }); return next })
    notif$(`✅ Nouveau membre : ${fIns.prenom} ${fIns.nom} (${numero})`)
    setFIns({ nom:"", prenom:"", habitation:"Ouagadougou", telephone:"+226 ", urgence:"+226 ", parrain:"", e1:false, e2:false, e3:false })
    setModal(null)
    toast$(`🎉 Bienvenue ${fIns.prenom} ! Numéro : ${numero}`)
  }

  const doVersement = () => {
    if (!fVer.membreId || !fVer.montant) return toast$("Membre et montant requis", true)
    const mt  = parseInt(fVer.montant)
    if (!mt || mt <= 0) return toast$("Montant invalide", true)
    const mid = parseInt(fVer.membreId)
    setMembers(p => { const next = p.map(m => m.id===mid ? {...m, versements:m.versements+mt, statut:"actif"} : m); save({ members:next }); return next })
    const newT = { id:Date.now(), memberId:mid, montant:mt, date:new Date().toISOString().slice(0,10), mois:fVer.mois||"Courant", note:fVer.note }
    setTxns(p => { const next = [newT,...p]; save({ txns:next }); return next })
    const m = members.find(x => x.id===mid)
    notif$(`💰 ${m?.prenom} ${m?.nom} a versé ${fmt(mt)} ${cfg.devise}`)
    setFVer({ membreId:"", montant:"", mois:"", note:"Cotisation mensuelle" })
    setModal(null)
    toast$(`✅ ${fmt(mt)} ${cfg.devise} enregistrés !`)
  }

  const doVote = (vid, choix) => {
    if (userVotes[vid]) return toast$("Vous avez déjà voté", true)
    setVotes(p => { const next = p.map(v => v.id===vid ? {...v,[choix]:v[choix]+1} : v); save({ votes:next }); return next })
    setUserVotes(p => ({...p,[vid]:choix}))
    toast$(`✅ Vote "${choix.toUpperCase()}" enregistré`)
  }

  const doNewVote = () => {
    if (!fVote.sujet) return toast$("Le sujet est requis", true)
    const newV = { id:Date.now(), sujet:fVote.sujet, description:fVote.description, pour:0, contre:0, abstention:0, statut:"ouvert", deadline:fVote.deadline||"À définir", proposePar:cfg.responsableNumero }
    setVotes(p => { const next = [newV,...p]; save({ votes:next }); return next })
    notif$(`🗳️ Nouveau vote ouvert : "${fVote.sujet}"`)
    setFVote({ sujet:"", description:"", deadline:"" })
    setModal(null)
    toast$("🗳️ Vote ouvert à tous !")
  }

  const doNewProjet = () => {
    if (!fProjet.nom || !fProjet.budget) return toast$("Nom et budget requis", true)
    const newP = { id:Date.now(), ...fProjet, budget:parseInt(fProjet.budget), collecte:0, statut:"En préparation" }
    setProjets(p => { const next = [newP,...p]; save({ projets:next }); return next })
    notif$(`📊 Nouveau projet : "${fProjet.nom}"`)
    setFProjet({ nom:"", lieu:"", budget:"", desc:"", categorie:"Agriculture", dateDebut:"" })
    setModal(null)
    toast$("✅ Projet ajouté !")
  }

  const doAdminLogin = () => {
    if (fAdmin === ADMIN_CODE) { setIsAdmin(true); setModal(null); toast$("🔓 Accès administrateur accordé") }
    else toast$("Code administrateur incorrect", true)
    setFAdmin("")
  }

  const saveCfg = () => {
    setCfg(cfgEdit)
    setCfgDirty(false)
    save({ cfg: cfgEdit })
    notif$("⚙️ Paramètres mis à jour par l'administrateur")
    toast$("✅ Paramètres sauvegardés !")
  }

  const inputCfg = (key, val) => { setCfgEdit(p => ({...p,[key]:val})); setCfgDirty(true) }

  const sendBell = () => {
    notif$("🔔 Alerte diffusée à tous les membres par l'administrateur")
    toast$("🔔 Tous les membres ont été notifiés !")
  }

  // ── STYLES ───────────────────────────────────────────────────────────────
  const S = {
    card:     { background:G.white, borderRadius:18, padding:18, marginBottom:14, boxShadow:"0 2px 18px rgba(10,36,22,.07)", border:"1px solid rgba(26,122,60,.09)" },
    inp:      { width:"100%", padding:"11px 13px", borderRadius:10, border:"1.5px solid #d5e2d8", fontSize:14, background:G.white, color:G.dark, transition:"border .2s", outline:"none" },
    lbl:      { fontSize:10.5, fontWeight:700, color:G.gray, letterSpacing:.9, textTransform:"uppercase", display:"block", marginBottom:4, marginTop:10 },
    chip:     (c,bg) => ({ display:"inline-flex", alignItems:"center", padding:"3px 9px", borderRadius:20, fontSize:10, fontWeight:700, color:c, background:bg }),
    btn:      (v) => {
      const vars = {
        primary: { background:`linear-gradient(135deg,${G.g1},${G.g2})`, color:G.white, boxShadow:`0 4px 16px ${G.g1}40` },
        gold:    { background:`linear-gradient(135deg,${G.gold},${G.goldL})`, color:G.white, boxShadow:`0 4px 16px ${G.gold}40` },
        outline: { background:"transparent", color:G.g1, border:`2px solid ${G.g1}` },
        ghost:   { background:G.grayL, color:G.dark },
      }[v] || {}
      return { ...vars, border:vars.border||"none", borderRadius:12, padding:"12px 18px", fontWeight:700, fontSize:13.5, width:"100%", marginTop:8, cursor:"pointer", fontFamily:"Georgia,serif", transition:"all .2s" }
    },
    pbar:     (pct,c1,c2) => ({ height:"100%", width:`${Math.min(pct,100)}%`, background:`linear-gradient(90deg,${c1},${c2})`, borderRadius:3, transition:"width .8s ease" }),
    secTitle: { fontSize:15, fontWeight:"bold", color:G.g1, marginBottom:14 },
    dot:      { width:7, height:7, borderRadius:"50%", background:G.gold, marginTop:5, flexShrink:0 },
  }

  // ── SPLASH ────────────────────────────────────────────────────────────────
  if (splash) return (
    <div style={{ position:"fixed", inset:0, background:`linear-gradient(155deg,${G.dark} 0%,${G.g1} 55%,${G.gold} 130%)`, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", fontFamily:"Georgia,serif" }}>
      <style>{`
        @keyframes su{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes gw{0%,100%{filter:drop-shadow(0 0 6px rgba(212,168,58,.45))}50%{filter:drop-shadow(0 0 22px rgba(212,168,58,.8))}}
        @keyframes dp{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.2)}}
      `}</style>
      <div style={{ animation:"gw 2s ease-in-out infinite" }}><Logo size={155}/></div>
      <div style={{ color:"#fff", fontSize:30, fontWeight:"bold", letterSpacing:5, marginTop:18, animation:"su .8s ease .2s both" }}>AL-AMĀNA</div>
      <div style={{ color:G.goldL, fontSize:18, letterSpacing:8, fontWeight:700, animation:"su .8s ease .4s both" }}>INVEST</div>
      <div style={{ width:180, height:1, background:`linear-gradient(90deg,transparent,${G.gold},transparent)`, margin:"14px 0", animation:"su .8s ease .6s both" }}/>
      <div style={{ color:"rgba(255,255,255,.55)", fontSize:10.5, letterSpacing:1.8, textAlign:"center", padding:"0 40px", lineHeight:2, animation:"su .8s ease .8s both" }}>
        S'UNIR POUR BÂTIR • ENSEMBLE DANS LA CONFIANCE
      </div>
      <div style={{ display:"flex", gap:9, marginTop:46, animation:"su .8s ease 1s both" }}>
        {[0,1,2].map(i => <div key={i} style={{ width:8, height:8, borderRadius:"50%", background:i===1?G.gold:"rgba(255,255,255,.35)", animation:`dp 1.4s ease-in-out ${i*.35}s infinite` }}/>)}
      </div>
    </div>
  )

  return (
    <div style={{ fontFamily:"Georgia,serif", background:G.cream, minHeight:"100vh", paddingBottom:78, color:G.dark }}>
      <Head>
        <title>AL-AMĀNA INVEST</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"/>
        <meta name="theme-color" content="#1a7a3c"/>
      </Head>
      <style>{`
        @keyframes sld{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fdi{from{opacity:0}to{opacity:1}}
        button:active{opacity:.85;transform:scale(.98)}
      `}</style>

      {/* ── HEADER ── */}
      <div style={{ background:`linear-gradient(135deg,${G.dark},${G.g1})`, padding:"12px 15px", display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:100, boxShadow:"0 4px 22px rgba(10,36,22,.35)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:9 }}>
          <Logo size={40}/>
          <div>
            <div style={{ color:G.white, fontSize:15.5, fontWeight:"bold", letterSpacing:1.5 }}>AL-AMĀNA</div>
            <div style={{ color:G.goldL, fontSize:8, letterSpacing:2.5, fontWeight:600 }}>INVEST • BURKINA FASO 🇧🇫</div>
          </div>
        </div>
        <div style={{ display:"flex", gap:6, alignItems:"center" }}>
          <button onClick={sendBell} style={{ background:"rgba(255,255,255,.13)", border:"none", borderRadius:"50%", width:35, height:35, fontSize:16, color:G.white }}>🔔</button>
          <button onClick={() => setModal("notif")} style={{ position:"relative", background:"rgba(255,255,255,.13)", border:"none", borderRadius:"50%", width:35, height:35, fontSize:16, color:G.white }}>
            📨
            {unread > 0 && <span style={{ position:"absolute", top:1, right:1, width:13, height:13, borderRadius:"50%", background:G.gold, fontSize:8, display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontWeight:"bold" }}>{unread}</span>}
          </button>
          <button onClick={() => setModal("appel")} style={{ background:"rgba(255,255,255,.13)", border:"none", borderRadius:"50%", width:35, height:35, fontSize:16, color:G.white }}>📞</button>
          {isAdmin
            ? <div style={{ display:"flex", alignItems:"center", gap:5, background:`${G.gold}28`, borderRadius:20, padding:"5px 10px", cursor:"pointer" }} onClick={() => { setIsAdmin(false); toast$("Déconnexion admin") }}>
                <span style={{ fontSize:10, color:G.goldL, fontWeight:700 }}>🛡️ ADMIN ✕</span>
              </div>
            : <button onClick={() => setModal("adminLogin")} style={{ background:`linear-gradient(135deg,${G.gold},${G.goldL})`, border:"none", borderRadius:20, padding:"7px 12px", color:"white", fontSize:10.5, fontWeight:800, cursor:"pointer" }}>🔐 Admin</button>
          }
        </div>
      </div>

      {/* ── CONTENU ── */}
      <div style={{ padding:"15px", maxWidth:600, margin:"0 auto" }}>

        {/* ACCUEIL */}
        {page === "accueil" && <>
          <div style={{ background:`linear-gradient(135deg,${G.dark},${G.g1})`, borderRadius:20, padding:"22px 18px", marginBottom:14, textAlign:"center", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:-25, right:-25, opacity:.06 }}><Logo size={145}/></div>
            <Logo size={62}/>
            <div style={{ color:G.white, fontSize:19, fontWeight:"bold", letterSpacing:2, marginTop:9 }}>{cfg.nomGroupe}</div>
            <div style={{ color:G.goldL, fontSize:11, fontStyle:"italic", marginTop:4 }}>{cfg.slogan}</div>
            <div style={{ display:"flex", justifyContent:"center", flexWrap:"wrap", gap:7, marginTop:12 }}>
              <span style={{ background:"rgba(255,255,255,.1)", borderRadius:20, padding:"4px 11px", fontSize:9.5, color:"rgba(255,255,255,.75)" }}>
                🗓️ Valide jusqu'au {new Date(cfg.dateExpiration).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"})}
              </span>
              <span style={{ background:`${G.gold}28`, borderRadius:20, padding:"4px 11px", fontSize:9.5, color:G.goldL }}>🇧🇫 {cfg.pays}</span>
            </div>
          </div>

          {/* Stats */}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
            {[
              { lbl:"MEMBRES",        val:`${members.filter(m=>m.statut==="actif").length}/${members.length}`, sub:`/ ${cfg.membresMinimum} min.`, color:G.g1,   icon:"👥", pct:(members.length/cfg.membresMinimum)*100 },
              { lbl:"CAISSE TOTALE",  val:fmt(totalVersements),   sub:cfg.devise, color:G.gold, icon:"💰", pct:null },
              { lbl:`RÉSERVE (${cfg.pourcentageReserve}%)`, val:fmt(reserve),  sub:cfg.devise, color:G.blue, icon:"🛡️", pct:null },
              { lbl:"DISPONIBLE",     val:fmt(disponible),        sub:cfg.devise, color:G.g3,   icon:"✅", pct:null },
            ].map((s,i) => (
              <div key={i} style={{ background:G.white, borderRadius:14, padding:"13px 11px", textAlign:"center", boxShadow:"0 2px 10px rgba(10,36,22,.06)", border:`1px solid ${s.color}18` }}>
                <div style={{ fontSize:19 }}>{s.icon}</div>
                <div style={{ fontSize:9, color:G.gray, marginTop:3, letterSpacing:.5 }}>{s.lbl}</div>
                <div style={{ fontSize:i===0?18:14, fontWeight:"bold", color:s.color, margin:"4px 0", lineHeight:1.2 }}>{s.val}</div>
                <div style={{ fontSize:9, color:G.gray }}>{s.sub}</div>
                {s.pct!==null && <div style={{ height:5, borderRadius:3, background:G.grayL, overflow:"hidden", marginTop:6 }}><div style={S.pbar(s.pct,s.color,G.gold)}/></div>}
              </div>
            ))}
          </div>

          {/* Objectif */}
          <div style={S.card}>
            <div style={S.secTitle}>📈 Progression vers l'objectif</div>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:6 }}>
              <span style={{ color:G.g1, fontWeight:700 }}>{fmt(totalVersements)} {cfg.devise}</span>
              <span style={{ color:G.gray }}>Objectif : {fmt(cfg.objectifCapital)} {cfg.devise}</span>
            </div>
            <div style={{ height:10, borderRadius:5, background:G.grayL, overflow:"hidden" }}>
              <div style={S.pbar((totalVersements/cfg.objectifCapital)*100,G.g1,G.gold)}/>
            </div>
            <div style={{ fontSize:10, color:G.gray, marginTop:4, textAlign:"right" }}>{Math.round((totalVersements/cfg.objectifCapital)*100)}% atteint</div>
          </div>

          {/* Responsable */}
          <div style={{ ...S.card, background:`linear-gradient(135deg,${G.dark},${G.darkM})` }}>
            <div style={{ fontSize:9.5, color:"rgba(255,255,255,.4)", letterSpacing:1.5, marginBottom:10, textTransform:"uppercase" }}>📋 Responsable des versements</div>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:50, height:50, borderRadius:"50%", background:`linear-gradient(135deg,${G.gold},${G.goldL})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:"bold", color:G.white, flexShrink:0 }}>
                {cfg.responsableNom.split(" ").map(w=>w[0]).join("").slice(0,2)}
              </div>
              <div>
                <div style={{ color:G.white, fontWeight:"bold", fontSize:15 }}>{cfg.responsableNom}</div>
                <div style={{ color:G.goldL, fontSize:11 }}>{cfg.responsableNumero} • {cfg.responsableTel}</div>
              </div>
            </div>
            <div style={{ marginTop:12, background:"rgba(255,255,255,.06)", borderRadius:10, padding:"10px 12px" }}>
              <div style={{ fontSize:9, color:"rgba(255,255,255,.4)", letterSpacing:1, marginBottom:3 }}>COMPTE DÉPÔT OFFICIEL</div>
              <div style={{ fontSize:13, color:G.goldL, fontWeight:700 }}>{cfg.compteDepot}</div>
              <div style={{ fontSize:10.5, color:"rgba(255,255,255,.55)", marginTop:2 }}>{cfg.banque}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,.35)", marginTop:2 }}>RIB : {cfg.rib}</div>
            </div>
            <button style={S.btn("gold")} onClick={() => setModal("versement")}>💳 Effectuer un versement</button>
          </div>

          {/* Derniers versements */}
          <div style={S.card}>
            <div style={S.secTitle}>💸 Derniers versements</div>
            {txns.slice(0,5).map(t => {
              const m = members.find(x => x.id===t.memberId)
              return (
                <div key={t.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:`1px solid ${G.grayL}` }}>
                  <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                    <div style={{ width:34, height:34, borderRadius:"50%", background:`${G.g1}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:"bold", color:G.g1 }}>
                      {m?.prenom?.[0]}{m?.nom?.[0]}
                    </div>
                    <div>
                      <div style={{ fontSize:13, fontWeight:600 }}>{m?.prenom} {m?.nom}</div>
                      <div style={{ fontSize:9.5, color:G.gray }}>{t.mois} • {t.note}</div>
                    </div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontSize:13, fontWeight:"bold", color:G.g1 }}>+{fmt(t.montant)}</div>
                    <div style={{ fontSize:9, color:G.gray }}>{cfg.devise}</div>
                  </div>
                </div>
              )
            })}
          </div>
          <button style={S.btn("primary")} onClick={() => setModal("inscription")}>➕ Rejoindre AL-AMĀNA INVEST</button>
        </>}

        {/* MEMBRES */}
        {page === "membres" && <>
          <div style={S.card}>
            <div style={S.secTitle}>👥 Membres ({members.length} / {cfg.membresMinimum} minimum)</div>
            <input style={{ ...S.inp, marginBottom:10 }} placeholder="🔍 Rechercher nom, prénom, numéro..." value={search} onChange={e=>setSearch(e.target.value)}/>
            <div style={{ display:"flex", gap:7, flexWrap:"wrap", marginBottom:12 }}>
              {["tous","actif","retard"].map(s => (
                <button key={s} onClick={() => setFilterS(s)} style={{ padding:"5px 13px", borderRadius:20, border:`1.5px solid ${filterS===s?G.g1:"#d5e2d8"}`, background:filterS===s?G.g1:G.white, color:filterS===s?G.white:G.dark, fontSize:11, fontWeight:700, cursor:"pointer" }}>
                  {s==="tous"?`Tous (${members.length})`:s==="actif"?`✓ Actifs (${members.filter(m=>m.statut==="actif").length})`:`⚠ Retard (${members.filter(m=>m.statut==="retard").length})`}
                </button>
              ))}
            </div>
            {filteredMembers.map((m,i) => (
              <div key={m.id} onClick={() => { setSelectedM(m); setModal("fiche") }} style={{ background:"#f8faf9", borderRadius:13, padding:13, marginBottom:8, border:`1px solid ${G.grayL}`, cursor:"pointer" }}>
                <div style={{ display:"flex", alignItems:"flex-start", gap:10 }}>
                  <div style={{ width:46, height:46, borderRadius:"50%", background:`linear-gradient(135deg,${[G.g1,G.gold,G.blue][i%3]},${[G.g2,G.goldL,"#2563eb"][i%3]})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:"bold", color:G.white, flexShrink:0 }}>
                    {m.prenom?.[0]}{m.nom?.[0]}
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                      <div>
                        <div style={{ fontSize:14, fontWeight:"bold" }}>{m.prenom} {m.nom}</div>
                        <div style={{ fontSize:10, color:G.gray }}>🔢 {m.numero} • {m.role}</div>
                        <div style={{ fontSize:10, color:G.gray }}>📍 {m.habitation} • 📞 {m.telephone}</div>
                        {m.urgence && <div style={{ fontSize:10, color:G.red }}>🆘 {m.urgence}</div>}
                      </div>
                      <div style={{ textAlign:"right", flexShrink:0 }}>
                        <div style={{ fontSize:13, fontWeight:"bold", color:G.g1 }}>{fmt(m.versements)}</div>
                        <div style={{ fontSize:9, color:G.gray }}>{cfg.devise}</div>
                        <span style={S.chip(m.statut==="actif"?G.g1:G.orange,m.statut==="actif"?`${G.g1}18`:`${G.orange}18`)}>{m.statut==="actif"?"✓ À jour":"⚠ Retard"}</span>
                      </div>
                    </div>
                    <div style={{ fontSize:9, color:G.gray, marginTop:4 }}>Adhésion : {new Date(m.dateAdhesion).toLocaleDateString("fr-FR")}{m.parrain?` • Parrain : ${m.parrain}`:""}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button style={S.btn("primary")} onClick={() => setModal("inscription")}>➕ Inscrire un nouveau membre</button>
        </>}

        {/* CAISSE */}
        {page === "caisse" && <>
          <div style={{ background:`linear-gradient(135deg,${G.dark},${G.g1})`, borderRadius:20, padding:"22px", marginBottom:14, textAlign:"center" }}>
            <div style={{ fontSize:10, color:"rgba(255,255,255,.45)", letterSpacing:2, marginBottom:5 }}>CAISSE TOTALE AL-AMĀNA</div>
            <div style={{ fontSize:36, fontWeight:"bold", color:G.white }}>{fmt(totalVersements)}</div>
            <div style={{ fontSize:14, color:G.goldL }}>{cfg.devise}</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginTop:14 }}>
              {[["Réserve",reserve,G.goldL],["Disponible",disponible,"#6effa8"],["Cotis./mois",cfg.cotisationMensuelle,"rgba(255,255,255,.65)"]].map(([l,v,c])=>(
                <div key={l} style={{ background:"rgba(255,255,255,.07)", borderRadius:10, padding:"8px 5px" }}>
                  <div style={{ fontSize:9, color:"rgba(255,255,255,.4)", letterSpacing:.4 }}>{l}</div>
                  <div style={{ fontSize:12, fontWeight:"bold", color:c, marginTop:2 }}>{fmt(v)}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={S.card}>
            <div style={S.secTitle}>📅 Règles financières</div>
            {[`Date limite : le ${cfg.jourLimitePaiement} de chaque mois.`,`Amende retard : ${fmt(cfg.amendeRetard)} ${cfg.devise}.`,`${cfg.pourcentageReserve}% de chaque cotisation en réserve.`,"Qard Hassan : prêt sans intérêt entre membres.",`Compte dépôt : ${cfg.compteDepot}.`,`Banque : ${cfg.banque}`,`RIB : ${cfg.rib}`].map((r,i)=>(
              <div key={i} style={{ display:"flex", gap:9, marginBottom:7 }}><div style={S.dot}/><div style={{ fontSize:13 }}>{r}</div></div>
            ))}
          </div>
          <div style={S.card}>
            <div style={S.secTitle}>💰 Versements par membre</div>
            {[...members].sort((a,b)=>b.versements-a.versements).map((m,i)=>(
              <div key={m.id} style={{ padding:"9px 0", borderBottom:`1px solid ${G.grayL}` }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <span style={{ fontSize:11, fontWeight:"bold", color:i<3?G.gold:G.gray, width:18 }}>#{i+1}</span>
                    <div>
                      <div style={{ fontSize:13, fontWeight:600 }}>{m.prenom} {m.nom}</div>
                      <div style={{ fontSize:10, color:G.gray }}>{m.numero}</div>
                    </div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div style={{ fontSize:13, fontWeight:"bold", color:G.g1 }}>{fmt(m.versements)} {cfg.devise}</div>
                    <span style={S.chip(m.statut==="actif"?G.g1:G.orange,m.statut==="actif"?`${G.g1}18`:`${G.orange}18`)}>{m.statut==="actif"?"✓":"⚠"}</span>
                  </div>
                </div>
                <div style={{ height:5, borderRadius:3, background:G.grayL, overflow:"hidden", marginTop:6 }}>
                  <div style={S.pbar(Math.min((m.versements/(cfg.cotisationMensuelle*12))*100,100),G.g1,G.gold)}/>
                </div>
              </div>
            ))}
          </div>
          <button style={S.btn("gold")} onClick={() => setModal("versement")}>💳 Enregistrer un versement</button>
        </>}

        {/* PROJETS */}
        {page === "projets" && <>
          <div style={S.card}>
            <div style={S.secTitle}>📊 Projets d'investissement</div>
            {projets.map(p=>(
              <div key={p.id} style={{ background:"#f8faf9", borderRadius:12, padding:14, marginBottom:10, border:`1px solid ${G.grayL}` }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:14, fontWeight:"bold" }}>{p.nom}</div>
                    <div style={{ fontSize:10, color:G.gray, marginTop:2 }}>📍 {p.lieu} • 🏷️ {p.categorie}</div>
                    <div style={{ fontSize:12, marginTop:5, lineHeight:1.5 }}>{p.desc}</div>
                  </div>
                  <span style={S.chip(p.statut.includes("✓")?G.g1:p.statut==="En cours"?G.gold:G.gray,p.statut.includes("✓")?`${G.g1}18`:p.statut==="En cours"?`${G.gold}18`:`${G.gray}18`)}>{p.statut}</span>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginTop:10 }}>
                  <span style={{ color:G.g1, fontWeight:700 }}>{fmt(p.collecte)} {cfg.devise}</span>
                  <span style={{ color:G.gray }}>/ {fmt(p.budget)} {cfg.devise}</span>
                </div>
                <div style={{ height:7, borderRadius:4, background:G.grayL, overflow:"hidden", marginTop:5 }}>
                  <div style={S.pbar(Math.min((p.collecte/p.budget)*100,100),G.g1,G.gold)}/>
                </div>
                <div style={{ fontSize:9.5, color:G.gray, marginTop:3, textAlign:"right" }}>{Math.round((p.collecte/p.budget)*100)}% financé</div>
              </div>
            ))}
          </div>
          {isAdmin
            ? <button style={S.btn("primary")} onClick={() => setModal("projet")}>➕ Ajouter un projet</button>
            : <div style={{ textAlign:"center", fontSize:11, color:G.gray, padding:"8px 0" }}>🔒 Accès admin requis pour ajouter un projet</div>
          }
        </>}

        {/* VOTES */}
        {page === "votes" && <>
          <div style={S.card}>
            <div style={S.secTitle}>🗳️ Votes en cours</div>
            {votes.map(v=>(
              <div key={v.id} style={{ background:"#f8faf9", borderRadius:13, padding:14, marginBottom:12, border:`1px solid ${G.grayL}` }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:14, fontWeight:"bold" }}>{v.sujet}</div>
                    {v.description && <div style={{ fontSize:11.5, color:G.gray, marginTop:3, lineHeight:1.5 }}>{v.description}</div>}
                    <div style={{ fontSize:10, color:G.gold, marginTop:4 }}>⏰ Deadline : {v.deadline}</div>
                  </div>
                  <span style={S.chip(v.statut==="ouvert"?G.g1:G.gray,v.statut==="ouvert"?`${G.g1}18`:`${G.gray}18`)}>{v.statut}</span>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:7, margin:"12px 0 8px" }}>
                  {[["✓","pour",G.g1,"#dcfce7"],["✗","contre",G.red,"#fee2e2"],["—","abstention",G.gray,"#f3f4f6"]].map(([sym,key,color,bg])=>(
                    <div key={key} style={{ background:bg, borderRadius:9, padding:"9px 4px", textAlign:"center" }}>
                      <div style={{ fontSize:16, fontWeight:"bold", color }}>{sym} {v[key]}</div>
                      <div style={{ fontSize:9, color:G.gray, textTransform:"capitalize" }}>{key}</div>
                    </div>
                  ))}
                </div>
                {userVotes[v.id]
                  ? <div style={{ textAlign:"center", padding:"9px", background:`${G.g1}14`, borderRadius:10, fontSize:12, color:G.g1, fontWeight:"bold" }}>✅ Votre vote : {userVotes[v.id].toUpperCase()}</div>
                  : <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:7 }}>
                      {[["✓ Pour","pour",G.g1],["✗ Contre","contre",G.red],["— Abs.","abstention",G.gray]].map(([lbl,key,color])=>(
                        <button key={key} onClick={() => doVote(v.id,key)} style={{ padding:"9px 4px", borderRadius:9, border:"none", background:key==="abstention"?"#e5e7eb":color, color:key==="abstention"?G.dark:G.white, fontSize:11.5, fontWeight:700, cursor:"pointer" }}>{lbl}</button>
                      ))}
                    </div>
                }
              </div>
            ))}
          </div>
          <button style={S.btn("primary")} onClick={() => setModal("vote")}>➕ Proposer un vote</button>
        </>}

        {/* RÈGLEMENT */}
        {page === "regles" && <>
          {[
            { titre:"📋 Conditions d'Adhésion", items:["Engagement moral : adhérer aux valeurs d'honnêteté (Al-Amāna).","Capacité financière confirmée pour cotiser régulièrement.","Acceptation formelle du règlement intérieur.","Parrainage optionnel par un membre fondateur."] },
            { titre:"⚖️ Gestion des Cotisations", items:[`Date limite : le ${cfg.jourLimitePaiement} de chaque mois.`,`Retard : amende de ${fmt(cfg.amendeRetard)} ${cfg.devise}.`,`${cfg.pourcentageReserve}% conservés en fonds de réserve.`,"Transparence totale : registre accessible à tous."] },
            { titre:"🏦 Compte & Dépôt",         items:[`Compte : ${cfg.compteDepot}`,`Banque : ${cfg.banque}`,`RIB : ${cfg.rib}`,`Responsable : ${cfg.responsableNom} (${cfg.responsableTel})`] },
            { titre:"🚪 Sortie du Groupe",       items:[`Préavis de ${cfg.preavisRetrait} mois pour retrait.`,"Ce délai protège les investissements en cours.","Exclusion possible en cas de manquement grave."] },
            { titre:"🗳️ Prise de Décision",      items:["Vote à la majorité simple ou aux deux tiers.","Chaque membre dispose d'une voix égale.","Vote numérique depuis l'application."] },
            { titre:"❤️ Solidarité Qard Hassan", items:["Prêt sans intérêt pour membres en difficulté.","Décision collective et transparente.","Remboursement selon accord du groupe."] },
          ].map(sec=>(
            <div key={sec.titre} style={S.card}>
              <div style={S.secTitle}>{sec.titre}</div>
              {sec.items.map((item,i)=>(
                <div key={i} style={{ display:"flex", gap:9, marginBottom:8 }}>
                  <div style={S.dot}/><div style={{ fontSize:13, lineHeight:1.65 }}>{item}</div>
                </div>
              ))}
            </div>
          ))}
        </>}

        {/* PARAMÈTRES */}
        {page === "params" && <>
          {!isAdmin
            ? <div style={{ ...S.card, textAlign:"center", padding:"40px 20px" }}>
                <div style={{ fontSize:48, marginBottom:14 }}>🔒</div>
                <div style={{ fontSize:17, fontWeight:"bold", color:G.g1, marginBottom:8 }}>Accès Administrateur requis</div>
                <div style={{ fontSize:13, color:G.gray, marginBottom:20, lineHeight:1.7 }}>Les paramètres sont réservés à l'administrateur du groupe pour garantir la sécurité des données.</div>
                <button style={S.btn("primary")} onClick={() => setModal("adminLogin")}>🔐 Se connecter en Admin</button>
              </div>
            : <>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", background:`${G.gold}1a`, borderRadius:12, padding:"10px 14px", marginBottom:14 }}>
                  <span style={{ fontSize:12.5, fontWeight:"bold", color:G.gold }}>🛡️ Mode Administrateur actif</span>
                  <button onClick={() => { setIsAdmin(false); toast$("Déconnexion admin") }} style={{ background:"none", border:"none", fontSize:11, color:G.gray, cursor:"pointer" }}>Déconnexion ✕</button>
                </div>

                <div style={S.card}>
                  <div style={S.secTitle}>⚙️ Informations générales</div>
                  {[["nomGroupe","Nom du groupe","text"],["slogan","Slogan","text"],["pays","Pays","text"],["devise","Devise (ex: FCFA)","text"],["indicatifPays","Indicatif téléphonique","text"],["dateCreation","Date de création","date"],["dateExpiration","Date d'expiration","date"]].map(([key,lbl,type])=>(
                    <div key={key}><label style={S.lbl}>{lbl}</label><input style={S.inp} type={type} value={cfgEdit[key]||""} onChange={e=>inputCfg(key,e.target.value)}/></div>
                  ))}
                </div>

                <div style={S.card}>
                  <div style={S.secTitle}>💰 Paramètres financiers</div>
                  {[["cotisationMensuelle",`Cotisation mensuelle (${cfg.devise})`],["objectifCapital",`Objectif de capital (${cfg.devise})`],["amendeRetard",`Amende retard (${cfg.devise})`],["jourLimitePaiement","Jour limite paiement (1-28)"],["pourcentageReserve","Pourcentage réserve (%)"],["preavisRetrait","Préavis retrait (mois)"],["membresMinimum","Nombre minimum de membres"]].map(([key,lbl])=>(
                    <div key={key}><label style={S.lbl}>{lbl}</label><input style={S.inp} type="number" value={cfgEdit[key]||""} onChange={e=>inputCfg(key,parseInt(e.target.value))}/></div>
                  ))}
                </div>

                <div style={S.card}>
                  <div style={S.secTitle}>🏦 Responsable & Compte dépôt</div>
                  {[["responsableNom","Nom du responsable"],["responsableNumero","Numéro membre responsable"],["responsableTel","Téléphone responsable"],["compteDepot","Numéro de compte dépôt"],["banque","Nom de la banque"],["rib","RIB / IBAN"]].map(([key,lbl])=>(
                    <div key={key}><label style={S.lbl}>{lbl}</label><input style={S.inp} value={cfgEdit[key]||""} onChange={e=>inputCfg(key,e.target.value)}/></div>
                  ))}
                </div>

                {cfgDirty && (
                  <button style={{ ...S.btn("primary"), position:"sticky", bottom:88 }} onClick={saveCfg}>
                    💾 Sauvegarder les paramètres
                  </button>
                )}
              </>
          }
        </>}
      </div>

      {/* BOTTOM NAV */}
      <div style={{ position:"fixed", bottom:0, left:0, right:0, background:G.white, borderTop:`1px solid ${G.grayL}`, display:"flex", boxShadow:"0 -3px 18px rgba(10,36,22,.09)", zIndex:100 }}>
        {NAV.map(n=>(
          <button key={n.key} onClick={() => setPage(n.key)} style={{ flex:1, padding:"9px 2px 11px", border:"none", background:"transparent", display:"flex", flexDirection:"column", alignItems:"center", gap:3, borderTop:page===n.key?`2.5px solid ${G.g1}`:"2.5px solid transparent", cursor:"pointer" }}>
            <span style={{ fontSize:17 }}>{n.emoji}</span>
            <span style={{ fontSize:8, fontWeight:700, color:page===n.key?G.g1:G.gray }}>{n.label}</span>
          </button>
        ))}
      </div>

      {/* ═══ MODALS ═══ */}
      {modal && (
        <div onClick={() => setModal(null)} style={{ position:"fixed", inset:0, background:"rgba(10,36,22,.72)", display:"flex", alignItems:"flex-end", justifyContent:"center", zIndex:200, animation:"fdi .2s ease" }}>
          <div onClick={e=>e.stopPropagation()} style={{ background:G.white, borderRadius:"22px 22px 0 0", padding:"0 18px 34px", width:"100%", maxWidth:540, maxHeight:"93vh", overflowY:"auto", animation:"sld .28s ease" }}>
            <div style={{ display:"flex", justifyContent:"center", padding:"12px 0 8px" }}>
              <div style={{ width:38, height:4, borderRadius:2, background:G.grayL }}/>
            </div>

            {modal==="inscription" && <>
              <div style={{ display:"flex", justifyContent:"center", margin:"4px 0 6px" }}><Logo size={50}/></div>
              <div style={{ fontSize:17, fontWeight:"bold", color:G.g1, textAlign:"center", marginBottom:14 }}>📝 Demande d'inscription</div>
              {[["nom","Nom *","text","Votre nom de famille"],["prenom","Prénom *","text","Votre prénom"],["habitation","Lieu d'habitation","text","Ouagadougou, Burkina Faso"],["telephone","Téléphone *","tel",`${cfg.indicatifPays} XX XX XX XX`],["urgence","Contact d'urgence","tel",`${cfg.indicatifPays} XX XX XX XX`]].map(([key,lbl,type,ph])=>(
                <div key={key}><label style={S.lbl}>{lbl}</label><input style={S.inp} type={type} placeholder={ph} value={fIns[key]||""} onChange={e=>setFIns(p=>({...p,[key]:e.target.value}))}/></div>
              ))}
              <label style={S.lbl}>Parrain (optionnel)</label>
              <select style={{ ...S.inp }} value={fIns.parrain||""} onChange={e=>setFIns(p=>({...p,parrain:e.target.value}))}>
                <option value="">Aucun parrain</option>
                {members.map(m=><option key={m.id} value={m.numero}>{m.numero} — {m.prenom} {m.nom}</option>)}
              </select>
              <div style={{ background:"#f0fdf4", borderRadius:12, padding:13, margin:"12px 0" }}>
                <div style={{ fontSize:12, fontWeight:"bold", color:G.g1, marginBottom:9 }}>✅ Conditions obligatoires</div>
                {[["e1","J'adhère aux valeurs d'honnêteté et de confiance (Al-Amāna)."],["e2","Je confirme ma capacité à cotiser régulièrement."],["e3","J'accepte le règlement intérieur du groupe Al-Amāna Invest."]].map(([key,lbl])=>(
                  <label key={key} style={{ display:"flex", gap:10, alignItems:"flex-start", marginBottom:8, cursor:"pointer" }}>
                    <input type="checkbox" checked={fIns[key]||false} onChange={e=>setFIns(p=>({...p,[key]:e.target.checked}))} style={{ marginTop:2, accentColor:G.g1 }}/>
                    <span style={{ fontSize:12, lineHeight:1.55 }}>{lbl}</span>
                  </label>
                ))}
              </div>
              <button style={S.btn("primary")} onClick={doInscription}>✅ Confirmer l'inscription</button>
              <button style={S.btn("outline")} onClick={() => setModal(null)}>Annuler</button>
            </>}

            {modal==="versement" && <>
              <div style={{ fontSize:17, fontWeight:"bold", color:G.g1, textAlign:"center", margin:"4px 0 14px" }}>💳 Enregistrer un versement</div>
              <div style={{ background:`${G.dark}f2`, borderRadius:12, padding:"12px 14px", marginBottom:14 }}>
                <div style={{ fontSize:9, color:"rgba(255,255,255,.4)", letterSpacing:1 }}>RESPONSABLE FINANCIER</div>
                <div style={{ color:G.white, fontWeight:"bold", fontSize:14, marginTop:4 }}>{cfg.responsableNom}</div>
                <div style={{ color:G.goldL, fontSize:11 }}>{cfg.responsableTel}</div>
                <div style={{ color:"rgba(255,255,255,.45)", fontSize:10, marginTop:5 }}>Compte : {cfg.compteDepot} • {cfg.banque}</div>
              </div>
              <label style={S.lbl}>Membre *</label>
              <select style={{ ...S.inp }} value={fVer.membreId} onChange={e=>setFVer(p=>({...p,membreId:e.target.value}))}>
                <option value="">Sélectionner un membre...</option>
                {members.map(m=><option key={m.id} value={m.id}>{m.numero} — {m.prenom} {m.nom}</option>)}
              </select>
              <label style={S.lbl}>Montant ({cfg.devise}) *</label>
              <input style={S.inp} type="number" placeholder={`${cfg.cotisationMensuelle}`} value={fVer.montant} onChange={e=>setFVer(p=>({...p,montant:e.target.value}))}/>
              <label style={S.lbl}>Mois concerné</label>
              <input style={S.inp} type="month" value={fVer.mois} onChange={e=>setFVer(p=>({...p,mois:e.target.value}))}/>
              <label style={S.lbl}>Note</label>
              <input style={S.inp} value={fVer.note} onChange={e=>setFVer(p=>({...p,note:e.target.value}))}/>
              <button style={S.btn("gold")} onClick={doVersement}>💳 Confirmer le versement</button>
              <button style={S.btn("outline")} onClick={() => setModal(null)}>Annuler</button>
            </>}

            {modal==="notif" && <>
              <div style={{ fontSize:17, fontWeight:"bold", color:G.g1, textAlign:"center", margin:"4px 0 14px" }}>🔔 Notifications ({unread} non lue{unread>1?"s":""})</div>
              {notifs.slice(0,15).map(n=>(
                <div key={n.id} style={{ display:"flex", gap:10, padding:"10px 0", borderBottom:`1px solid ${G.grayL}` }}>
                  <div style={{ width:8, height:8, borderRadius:"50%", background:n.read?G.grayL:G.gold, marginTop:5, flexShrink:0 }}/>
                  <div><div style={{ fontSize:13 }}>{n.msg}</div><div style={{ fontSize:10, color:G.gray, marginTop:2 }}>{n.time}</div></div>
                </div>
              ))}
              <button style={S.btn("primary")} onClick={() => { setNotifs(p=>{ const next=p.map(n=>({...n,read:true})); save({notifs:next}); return next }); setModal(null) }}>Tout marquer comme lu</button>
            </>}

            {modal==="appel" && <>
              <div style={{ fontSize:17, fontWeight:"bold", color:G.g1, textAlign:"center", margin:"4px 0 14px" }}>📞 Contacter les membres</div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
                {[["📞","Appel Vocal",G.g1,G.g2],["📹","Appel Vidéo",G.gold,G.goldL]].map(([ic,lbl,c1,c2])=>(
                  <button key={lbl} onClick={() => { toast$(`${ic} ${lbl} lancé vers tous !`); setModal(null) }} style={{ background:`linear-gradient(135deg,${c1},${c2})`, border:"none", borderRadius:14, padding:"16px 10px", textAlign:"center", color:"white", cursor:"pointer" }}>
                    <div style={{ fontSize:26 }}>{ic}</div>
                    <div style={{ fontSize:12, fontWeight:"bold", marginTop:6 }}>{lbl}</div>
                    <div style={{ fontSize:9.5, opacity:.8 }}>Tous les membres</div>
                  </button>
                ))}
              </div>
              <div style={{ fontSize:11, color:G.gray, marginBottom:10, textAlign:"center" }}>Ou contacter individuellement :</div>
              {members.slice(0,6).map(m=>(
                <div key={m.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"7px 0", borderBottom:`1px solid ${G.grayL}` }}>
                  <div><div style={{ fontSize:13, fontWeight:600 }}>{m.prenom} {m.nom}</div><div style={{ fontSize:10, color:G.gray }}>{m.telephone}</div></div>
                  <div style={{ display:"flex", gap:6 }}>
                    {[["📞",G.g1],["📹",G.gold]].map(([ic,c])=>(
                      <button key={ic} onClick={() => { toast$(`${ic} Appel vers ${m.prenom}...`); setModal(null) }} style={{ background:c, border:"none", borderRadius:8, padding:"6px 11px", color:"white", fontSize:13, fontWeight:700, cursor:"pointer" }}>{ic}</button>
                    ))}
                  </div>
                </div>
              ))}
            </>}

            {modal==="vote" && <>
              <div style={{ fontSize:17, fontWeight:"bold", color:G.g1, textAlign:"center", margin:"4px 0 14px" }}>🗳️ Proposer un vote</div>
              <label style={S.lbl}>Sujet du vote *</label>
              <input style={S.inp} placeholder="Ex: Achat d'un terrain à Koudougou" value={fVote.sujet} onChange={e=>setFVote(p=>({...p,sujet:e.target.value}))}/>
              <label style={S.lbl}>Description</label>
              <textarea style={{ ...S.inp, resize:"vertical" }} placeholder="Détails de la proposition..." rows={3} value={fVote.description} onChange={e=>setFVote(p=>({...p,description:e.target.value}))}/>
              <label style={S.lbl}>Date limite</label>
              <input style={S.inp} type="date" value={fVote.deadline} onChange={e=>setFVote(p=>({...p,deadline:e.target.value}))}/>
              <button style={S.btn("primary")} onClick={doNewVote}>🗳️ Ouvrir le vote à tous</button>
              <button style={S.btn("outline")} onClick={() => setModal(null)}>Annuler</button>
            </>}

            {modal==="adminLogin" && <>
              <div style={{ textAlign:"center", margin:"4px 0 16px" }}>
                <div style={{ fontSize:44, marginBottom:8 }}>🔐</div>
                <div style={{ fontSize:17, fontWeight:"bold", color:G.g1 }}>Accès Administrateur</div>
                <div style={{ fontSize:12, color:G.gray, marginTop:4, lineHeight:1.6 }}>Seul l'administrateur peut modifier les paramètres du groupe.</div>
              </div>
              <label style={S.lbl}>Code administrateur</label>
              <input style={S.inp} type="password" placeholder="••••••••" value={fAdmin} onChange={e=>setFAdmin(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doAdminLogin()}/>
              <button style={S.btn("primary")} onClick={doAdminLogin}>🔓 Accéder</button>
              <button style={S.btn("outline")} onClick={() => setModal(null)}>Annuler</button>
              <div style={{ fontSize:10.5, color:G.gray, textAlign:"center", marginTop:10 }}>💡 Contactez le responsable pour obtenir le code</div>
            </>}

            {modal==="projet" && <>
              <div style={{ fontSize:17, fontWeight:"bold", color:G.g1, textAlign:"center", margin:"4px 0 14px" }}>📊 Nouveau projet</div>
              {[["nom","Nom du projet *","text","Ex: Ferme avicole Ouagadougou"],["lieu","Lieu","text","Ex: Ouagadougou"],["budget",`Budget (${cfg.devise}) *`,"number","5000000"]].map(([key,lbl,type,ph])=>(
                <div key={key}><label style={S.lbl}>{lbl}</label><input style={S.inp} type={type} placeholder={ph} value={fProjet[key]||""} onChange={e=>setFProjet(p=>({...p,[key]:e.target.value}))}/></div>
              ))}
              <label style={S.lbl}>Catégorie</label>
              <select style={{ ...S.inp }} value={fProjet.categorie} onChange={e=>setFProjet(p=>({...p,categorie:e.target.value}))}>
                {["Agriculture","Élevage","Immobilier","Construction","Commerce","Artisanat","Autre"].map(c=><option key={c}>{c}</option>)}
              </select>
              <label style={S.lbl}>Description</label>
              <textarea style={{ ...S.inp, resize:"vertical" }} rows={3} placeholder="Décrivez le projet..." value={fProjet.desc} onChange={e=>setFProjet(p=>({...p,desc:e.target.value}))}/>
              <label style={S.lbl}>Date de début</label>
              <input style={S.inp} type="date" value={fProjet.dateDebut} onChange={e=>setFProjet(p=>({...p,dateDebut:e.target.value}))}/>
              <button style={S.btn("primary")} onClick={doNewProjet}>✅ Ajouter le projet</button>
              <button style={S.btn("outline")} onClick={() => setModal(null)}>Annuler</button>
            </>}

            {modal==="fiche" && selectedM && <>
              <div style={{ textAlign:"center", margin:"4px 0 14px" }}>
                <div style={{ width:62, height:62, borderRadius:"50%", background:`linear-gradient(135deg,${G.g1},${G.g2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, fontWeight:"bold", color:G.white, margin:"0 auto 10px" }}>
                  {selectedM.prenom?.[0]}{selectedM.nom?.[0]}
                </div>
                <div style={{ fontSize:18, fontWeight:"bold" }}>{selectedM.prenom} {selectedM.nom}</div>
                <span style={S.chip(G.g1,`${G.g1}18`)}>{selectedM.numero} • {selectedM.role}</span>
              </div>
              {[["📍 Habitation",selectedM.habitation],["📞 Téléphone",selectedM.telephone],["🆘 Urgence",selectedM.urgence||"Non renseigné"],["📅 Adhésion",new Date(selectedM.dateAdhesion).toLocaleDateString("fr-FR")],["👤 Parrain",selectedM.parrain||"Aucun"]].map(([lbl,val])=>(
                <div key={lbl} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"9px 0", borderBottom:`1px solid ${G.grayL}` }}>
                  <span style={{ fontSize:12, color:G.gray }}>{lbl}</span>
                  <span style={{ fontSize:13, fontWeight:600 }}>{val}</span>
                </div>
              ))}
              <div style={{ background:`${G.g1}0e`, borderRadius:12, padding:14, margin:"12px 0", textAlign:"center" }}>
                <div style={{ fontSize:10.5, color:G.gray }}>Total versé</div>
                <div style={{ fontSize:30, fontWeight:"bold", color:G.g1 }}>{fmt(selectedM.versements)}</div>
                <div style={{ fontSize:13, color:G.gold }}>{cfg.devise}</div>
                <span style={S.chip(selectedM.statut==="actif"?G.g1:G.orange,selectedM.statut==="actif"?`${G.g1}18`:`${G.orange}18`)}>{selectedM.statut==="actif"?"✓ À jour":"⚠ Retard de paiement"}</span>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                <button onClick={() => { toast$(`📞 Appel vers ${selectedM.prenom}...`); setModal(null) }} style={{ padding:"11px 8px", borderRadius:10, border:"none", background:`linear-gradient(135deg,${G.g1},${G.g2})`, color:"white", fontSize:13, fontWeight:700, cursor:"pointer" }}>📞 Appeler</button>
                <button onClick={() => { toast$(`📹 Vidéo vers ${selectedM.prenom}...`); setModal(null) }} style={{ padding:"11px 8px", borderRadius:10, border:"none", background:`linear-gradient(135deg,${G.gold},${G.goldL})`, color:"white", fontSize:13, fontWeight:700, cursor:"pointer" }}>📹 Vidéo</button>
              </div>
            </>}

          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div style={{ position:"fixed", bottom:86, left:"50%", transform:"translateX(-50%)", background:toast.err?G.red:G.dark, color:G.white, padding:"11px 20px", borderRadius:30, fontSize:13, zIndex:300, boxShadow:"0 4px 24px rgba(0,0,0,.35)", borderLeft:`4px solid ${toast.err?"#ff6b6b":G.gold}`, whiteSpace:"nowrap", animation:"sld .3s ease", maxWidth:"90vw", textAlign:"center" }}>
          {toast.msg}
        </div>
      )}
    </div>
  )
}
