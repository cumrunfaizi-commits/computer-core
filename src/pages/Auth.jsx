import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff, Cpu, Mail, Lock, UserRound } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Auth({ mode = "login" }) {
  const isRegister = mode === "register";
  const navigate = useNavigate();
  const location = useLocation();
  const { t, language, setLanguage } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setError(""); };

  const handleSubmit = (e) => {
    e.preventDefault(); setError("");
    const email = form.email.trim().toLowerCase();
    if (!email || !form.password) { setError(t("authRequired")); return; }
    if (isRegister) {
      if (!form.name.trim()) { setError(t("enterName")); return; }
      if (form.password.length < 6) { setError(t("passwordLength")); return; }
      if (form.password !== form.confirmPassword) { setError(t("passwordMismatch")); return; }
      const users = JSON.parse(localStorage.getItem("computer-core-users") || "[]");
      if (users.some((user) => user.email === email)) { setError(t("emailExists")); return; }
      const newUser = { name: form.name.trim(), email, password: form.password };
      localStorage.setItem("computer-core-users", JSON.stringify([...users, newUser]));
      localStorage.setItem("computer-core-session", JSON.stringify({ name: newUser.name, email: newUser.email }));
      setLoading(true); setTimeout(() => navigate("/welcome-video"), 500); return;
    }
    const users = JSON.parse(localStorage.getItem("computer-core-users") || "[]");
    const user = users.find((item) => item.email === email && item.password === form.password);
    if (!user) { setError(t("invalidCredentials")); return; }
    localStorage.setItem("computer-core-session", JSON.stringify({ name: user.name, email: user.email }));
    setLoading(true); setTimeout(() => navigate(location.state?.from || "/welcome-video"), 500);
  };

  return (
    <main className="auth-page"><div className="auth-glow"></div><div className="auth-card">
      <div className="auth-language"><select value={language} onChange={(e) => setLanguage(e.target.value)} aria-label="Language"><option value="en">English</option><option value="fa">فارسی</option><option value="ja">日本語</option><option value="zh">中文</option></select></div>
      <Link to="/" className="auth-logo"><Cpu size={36} /><span>Computer <b>Core</b></span></Link>
      <span className="eyebrow">{t("welcomeFuture")}</span>
      <h1>{isRegister ? t("createAccount") : t("welcomeBack")}</h1>
      <p>{isRegister ? t("authRegisterText") : t("authLoginText")}</p>
      <form onSubmit={handleSubmit} className="auth-form">
        {isRegister && <label className="auth-input"><UserRound size={18} /><input type="text" name="name" placeholder={t("fullName")} value={form.name} onChange={handleChange} autoComplete="name" /></label>}
        <label className="auth-input"><Mail size={18} /><input type="email" name="email" placeholder={t("emailAddress")} value={form.email} onChange={handleChange} autoComplete="email" /></label>
        <label className="auth-input"><Lock size={18} /><input type={showPassword ? "text" : "password"} name="password" placeholder={t("password")} value={form.password} onChange={handleChange} autoComplete={isRegister ? "new-password" : "current-password"} /><button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></label>
        {isRegister && <label className="auth-input"><Lock size={18} /><input type={showPassword ? "text" : "password"} name="confirmPassword" placeholder={t("confirmPassword")} value={form.confirmPassword} onChange={handleChange} autoComplete="new-password" /></label>}
        {error && <div className="auth-error">{error}</div>}
        <button className="primary-button auth-submit" type="submit" disabled={loading}>{loading ? t("pleaseWait") : isRegister ? t("createAccount") : t("signIn")}</button>
      </form>
      <div className="auth-switch">{isRegister ? t("alreadyAccount") : t("noAccount")} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? t("signIn") : t("createAccount")}</Link></div>
      <Link to="/" className="back-home">← {t("backHome")}</Link>
    </div></main>
  );
}
