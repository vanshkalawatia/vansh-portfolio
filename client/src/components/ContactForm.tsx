import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { PixelMail } from "@/components/PixelIcons";
import { sfxClick, sfxConfirm } from "@/lib/sfx";

interface ContactFormProps {
  email: string;
}

export function ContactForm({ email }: ContactFormProps) {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !senderEmail || !message) {
      setStatus("error");
      setErrorMessage("Fill in your name, email, and message.");
      return;
    }

    sfxClick();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: senderEmail, subject, message }),
      });

      if (res.ok) {
        sfxConfirm();
        setStatus("success");
        setName("");
        setSenderEmail("");
        setSubject("");
        setMessage("");
        return;
      }
    } catch {
      // Backend unavailable on static host, fall through to mailto
    }

    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(
      subject || `Portfolio Message from ${name}`
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    )}`;
    window.location.href = mailtoUrl;
    sfxConfirm();
    setStatus("success");
  };

  return (
    <div className="pixel-box-accent p-6 sm:p-8 mt-8 max-w-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b-2 border-dashed border-border">
        <span className="inline-flex items-center gap-2 font-pixel text-xs text-primary">
          <PixelMail className="w-4 h-4" />
          MESSAGE BOARD
        </span>
        <span className="px-2.5 py-1 bg-primary/15 border-2 border-primary font-hud text-[10px] text-primary uppercase">
          ONLINE
        </span>
      </div>

      {status === "success" ? (
        <div className="py-8 text-center space-y-4">
          <CheckCircle2 className="w-10 h-10 text-primary mx-auto" />
          <h5 className="font-pixel text-sm text-foreground">MESSAGE DELIVERED!</h5>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto">
            Thanks for reaching out. I will reply as soon as I check my inbox.
          </p>
          <button
            type="button"
            onClick={() => {
              sfxClick();
              setStatus("idle");
            }}
            className="pixel-btn mt-2"
          >
            SEND ANOTHER
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block mono-label text-[10px] text-muted-foreground mb-1.5">
                PLAYER NAME *
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full px-3.5 py-2.5 bg-background border-2 border-border text-foreground placeholder:text-muted-foreground/60 text-sm focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="block mono-label text-[10px] text-muted-foreground mb-1.5">
                EMAIL *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="alex@example.com"
                className="w-full px-3.5 py-2.5 bg-background border-2 border-border text-foreground placeholder:text-muted-foreground/60 text-sm focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block mono-label text-[10px] text-muted-foreground mb-1.5">
              SUBJECT
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Project feedback / Collaboration"
              className="w-full px-3.5 py-2.5 bg-background border-2 border-border text-foreground placeholder:text-muted-foreground/60 text-sm focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="block mono-label text-[10px] text-muted-foreground mb-1.5">
              MESSAGE *
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hi Vansh, saw your GitHub repos and wanted to connect..."
              className="w-full px-3.5 py-2.5 bg-background border-2 border-border text-foreground placeholder:text-muted-foreground/60 text-sm focus:outline-none focus:border-primary resize-none"
            />
          </div>

          {status === "error" && (
            <div className="flex items-center gap-2 text-hp text-xs py-1">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <button
              type="submit"
              disabled={status === "loading"}
              className="pixel-btn pixel-btn-primary disabled:opacity-50"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  SENDING...
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  SEND MESSAGE
                </>
              )}
            </button>
            <a
              href={`mailto:${email}`}
              onClick={sfxClick}
              className="mono-label text-[10px] text-muted-foreground hover:text-primary"
            >
              OR EMAIL DIRECTLY &rarr;
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
