import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, Share2 } from "lucide-react";
import HowItWorksModal from "./HowItWorksModal";
import { useLang } from "../lib/LanguageContext";
import { Cooked, navLink, TopBar } from "./Brand";

interface Props {
  onJoin: (nick: string, did: string) => void;
  nickTakenError?: boolean;
}

export default function LandingScreen({ onJoin, nickTakenError }: Props) {
  const { t } = useLang();
  const [nick, setNick] = useState("");
  const [error, setError] = useState(nickTakenError ? t("errorNickTaken") : "");
  const [showModal, setShowModal] = useState(false);
  const [shared, setShared] = useState(false);

  function handleJoin() {
    const n = nick.trim();
    if (!n) { setError(t("errorEmpty")); return; }
    if (n.length < 2) { setError(t("errorShort")); return; }
    if (n.length > 20) { setError(t("errorLong")); return; }
    if (!/^[a-zA-Z0-9_-]+$/.test(n)) { setError(t("errorChars")); return; }
    const did = localStorage.getItem("did") ?? crypto.randomUUID();
    localStorage.setItem("nick", n);
    localStorage.setItem("did", did);
    onJoin(n, did);
  }

  async function handleShare() {
    const url = "https://stranger.glasscube.uz";
    try {
      if (navigator.share) {
        await navigator.share({ title: t("title"), url });
      } else {
        await navigator.clipboard.writeText(url);
        setShared(true);
        setTimeout(() => setShared(false), 2200);
      }
    } catch {
      // user cancelled
    }
  }

  return (
    <div
      className="min-h-full flex flex-col relative overflow-hidden"
      style={{ background: "var(--bg)" }}
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute rounded-full" style={{ width: 640, height: 640, top: "50%", left: "50%", transform: "translate(-50%,-50%)", background: "radial-gradient(circle,rgba(109,40,217,0.09) 0%,transparent 70%)" }} />
        <div className="absolute rounded-full" style={{ width: 420, height: 420, top: "-12%", left: "-6%", background: "radial-gradient(circle,rgba(109,40,217,0.05) 0%,transparent 70%)" }} />
        <div className="absolute rounded-full" style={{ width: 380, height: 380, bottom: "-12%", right: "-6%", background: "radial-gradient(circle,rgba(139,92,246,0.04) 0%,transparent 70%)" }} />
      </div>

      <TopBar>
        <button onClick={handleShare} className={navLink}>
          <Share2 size={14} />
          <span className="hidden sm:inline">{shared ? t("copied") : t("shareNav")}</span>
        </button>
        <button onClick={() => setShowModal(true)} className={navLink}>
          <HelpCircle size={14} />
          <span className="hidden sm:inline">{t("howItWorksNav")}</span>
        </button>
      </TopBar>

      {/* ── Main content ──────────────────────────────────────── */}
      <main className="relative z-10 flex flex-1 items-center justify-center p-6">
      <div className="w-full max-w-sm flex flex-col items-center gap-8">
        {/* Heading */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <h1 className="font-bold tracking-tight text-(--fg)" style={{ fontSize: "clamp(2.4rem,6vw,3.2rem)", lineHeight: 1.15 }}>
            {t("title").split(",")[0]},
            <br />
            <span style={{ backgroundImage: "linear-gradient(135deg,#a78bfa 0%,#7c3aed 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {t("title").split(",")[1]?.trim() ?? ""}
            </span>
          </h1>
          <motion.p
            className="mt-3 leading-relaxed"
            style={{ color: "var(--muted)", fontSize: 15 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            {t("subtitleLine1")}
            <br />
            {t("subtitleLine2")}
          </motion.p>
        </motion.div>

        {/* Card */}
        <motion.div
          className="w-full rounded-2xl p-5 space-y-3"
          style={{ background: "var(--surface)", border: "1px solid rgb(var(--ink) / 0.07)" }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5, ease: "easeOut" }}
        >
          <div>
            <label className="font-semibold uppercase tracking-widest" style={{ color: "var(--muted-2)", fontSize: 11 }}>
              {t("nicknameLabel")}
            </label>
            <input
              className="w-full mt-2 rounded-xl px-4 py-3 text-(--fg) placeholder:text-(--muted-2) outline-none transition-all duration-150"
              style={{ background: "var(--bg-2)", border: "1px solid rgb(var(--ink) / 0.07)", fontSize: 15 }}
              placeholder={t("nicknamePlaceholder")}
              value={nick}
              maxLength={20}
              autoFocus
              onChange={e => { setNick(e.target.value); setError(""); }}
              onKeyDown={e => e.key === "Enter" && handleJoin()}
              onFocus={e => (e.currentTarget.style.borderColor = "rgba(124,58,237,0.5)")}
              onBlur={e => (e.currentTarget.style.borderColor = "rgb(var(--ink) / 0.07)")}
            />
            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="mt-1.5"
                  style={{ color: "#f87171", fontSize: 13 }}
                >
                  {error}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={handleJoin}
            className="w-full rounded-xl font-semibold text-white transition-all duration-200"
            style={{ padding: "11px 0", background: "linear-gradient(135deg,#7c3aed 0%,#6d28d9 100%)", boxShadow: "0 4px 24px rgba(109,40,217,0.25)", fontSize: 15 }}
            onMouseEnter={e => { e.currentTarget.style.background = "linear-gradient(135deg,#8b5cf6 0%,#7c3aed 100%)"; e.currentTarget.style.boxShadow = "0 6px 28px rgba(109,40,217,0.35)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "linear-gradient(135deg,#7c3aed 0%,#6d28d9 100%)"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(109,40,217,0.25)"; }}
          >
            {t("startBtn")}
          </button>
        </motion.div>

        <motion.p
          className="text-center"
          style={{ color: "var(--muted-2)", fontSize: 13 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {t("cameraNote")}
        </motion.p>
      </div>
      </main>

      <footer className="relative z-10 px-6 py-5 text-center text-xs" style={{ color: "var(--muted)" }}>
        <Cooked />
      </footer>

      <AnimatePresence>
        {showModal && <HowItWorksModal onClose={() => setShowModal(false)} />}
      </AnimatePresence>
    </div>
  );
}
