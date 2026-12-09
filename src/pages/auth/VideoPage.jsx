import { Link, Navigate } from "react-router-dom";
import { Play, LogOut, Cpu } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { asset } from "../../utils/asset";

export default function VideoPage() {
  const { t } = useLanguage();
  const session = JSON.parse(localStorage.getItem("computer-core-session") || "null");
  if (!session) return <Navigate to="/login" replace />;
  const logout = () => { localStorage.removeItem("computer-core-session"); window.location.href = import.meta.env.BASE_URL; };
  return (
    <main className="video-page">
      <header className="video-header"><Link to="/" className="logo"><Cpu size={28} /><span>Computer <b>Core</b></span></Link><button className="logout-button" onClick={logout}><LogOut size={17} /> {t("signOut")}</button></header>
      <section className="video-content"><span className="eyebrow">{t("journeyStarts")}</span><h1>{t("welcomeTo")} <span>Computer Core</span></h1><p>{session.name}, {t("videoIntroText")}</p>
        <div className="video-placeholder"><video controls preload="metadata" poster=""><source src={asset("/videos/welcome.mp4")} type="video/mp4" />{t("browserVideoFallback")}</video><div className="video-overlay"><div className="video-play-icon"><Play size={35} /></div><h2>{t("introVideo")}</h2><span>{t("videoPlaceholder")}</span></div></div>
        <Link to="/" className="primary-button">{t("exploreStore")}</Link>
      </section>
    </main>
  );
}
