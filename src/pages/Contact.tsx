import { useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import SEO from "@/components/SEO";
import Stretchy from "@/components/Stretchy";
import { EMAIL } from "@/lib/social";

const empty = { name: "", email: "", company: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [copied, setCopied] = useState(false);

  const change = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [event.target.name]: event.target.value });

  const send = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_SERVICE,
        import.meta.env.VITE_TEMPLATE,
        { ...form, to_email: EMAIL, from_name: form.name, reply_to: form.email, subject: `Portfolio Contact - ${form.name}` },
        { publicKey: import.meta.env.VITE_PUBLIC_KEY },
      );
      setForm(empty);
      setStatus("sent");
    } catch (error) {
      console.error("EmailJS:", error);
      setStatus("failed");
    }
  };

  const copy = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="contact">
      <SEO
        title="Contact | Joshua Onyeka - Software Engineer"
        description="Get in touch with Joshua Onyeka about a remote role or a web or mobile project."
        keywords={["contact", "hire software engineer", "freelance developer", "remote developer", "joshua onyeka contact"]}
        url="https://joshwebfolio.vercel.app/contact"
      />

      <div className="contact-intro">
        <h1 className="stretch-load">
          <Stretchy>Say hello</Stretchy>
        </h1>
        <p>Tell me about the role or the project. I work remotely, with people anywhere in the world.</p>
        <p className="contact-mail">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button type="button" onClick={copy}>
            {copied ? "Copied" : "Copy"}
          </button>
        </p>
      </div>

      <form onSubmit={send} data-reveal>
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" autoComplete="name" required value={form.name} onChange={change} />
        </div>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={change} />
        </div>
        <div className="field">
          <label htmlFor="company">Company (optional)</label>
          <input id="company" name="company" autoComplete="organization" value={form.company} onChange={change} />
        </div>
        <div className="field">
          <label htmlFor="message">What do you need?</label>
          <textarea id="message" name="message" rows={6} required value={form.message} onChange={change} />
        </div>
        <button type="submit" className="button" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Send message"}
        </button>
        <p role="status" className="form-status">
          {status === "sent" && "Your message is on its way. I'll reply by email."}
          {status === "failed" && (
            <>
              That didn't send. Your message is still here, so try again, or email me at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default Contact;
