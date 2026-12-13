"use client";

import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import { motion } from "framer-motion";
import PageHeading from "./PageHeading";
import { FiMail, FiLinkedin, FiGithub, FiSend } from "react-icons/fi";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<null | "success" | "error">(
    null,
  );

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitStatus(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to send message");

      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      console.error("Error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="page-shell">
      <div>
        <PageHeading
          eyebrow="Start a conversation"
          title="Get in touch"
          description="Have a question or a project in mind? Send a message or connect directly."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6">Let&apos;s Connect</h3>
            <p className="text-text-secondary mb-8 leading-relaxed">
              Feel free to reach out! Whether you have a question, project
              inquiry, or just want to say hello, I&apos;d love to hear from
              you.
            </p>

            <div className="space-y-6">
              <a
                href="mailto:darshp717@gmail.com"
                className="flex items-center group"
              >
                <div className="bg-primary/10 p-4 rounded-xl mr-4 group-hover:bg-primary/20 transition-all">
                  <FiMail className="text-primary text-xl" />
                </div>
                <div>
                  <h4 className="font-medium">Email</h4>
                  <p className="text-text-secondary">darshp717@gmail.com</p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/darshp623/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center group"
              >
                <div className="bg-primary/10 p-4 rounded-xl mr-4 group-hover:bg-primary/20 transition-all">
                  <FiLinkedin className="text-primary text-xl" />
                </div>
                <div>
                  <h4 className="font-medium">LinkedIn</h4>
                  <p className="text-text-secondary">
                    linkedin.com/in/darshp623
                  </p>
                </div>
              </a>

              <a
                href="https://github.com/darshp623/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center group"
              >
                <div className="bg-primary/10 p-4 rounded-xl mr-4 group-hover:bg-primary/20 transition-all">
                  <FiGithub className="text-primary text-xl" />
                </div>
                <div>
                  <h4 className="font-medium">GitHub</h4>
                  <p className="text-text-secondary">github.com/darshp623</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* contact form */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            viewport={{ once: true }}
            className="contact-panel"
          >
            <h3 className="text-2xl font-bold mb-2">Send a message</h3>
            <p className="text-text-secondary text-sm mb-6">
              All fields are required.
            </p>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
              aria-busy={isSubmitting}
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-text-secondary mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  maxLength={120}
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-background-dark/60 rounded-lg border border-primary/10 py-3 px-4"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-text-secondary mb-2"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  maxLength={254}
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-background-dark/60 rounded-lg border border-primary/10 py-3 px-4"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-text-secondary mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  maxLength={200}
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-background-dark/60 rounded-lg border border-primary/10 py-3 px-4"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-text-secondary mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  maxLength={5000}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-background-dark/60 rounded-lg border border-primary/10 py-3 px-4"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="send-button"
              >
                {!isSubmitting && <FiSend aria-hidden="true" />}
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>

              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  role="status"
                  className="form-feedback"
                >
                  Your message has been sent successfully!
                </motion.div>
              )}

              {submitStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  role="alert"
                  className="form-feedback"
                >
                  Your message could not be sent. Please try again or email
                  darshp717@gmail.com.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
