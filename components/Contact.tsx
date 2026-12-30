"use client";
import { useState } from "react";
import { Icon } from "./ui";
export default function Contact() {
  const [preview, setPreview] = useState("");
  return (
    <form
      id="message"
      onInput={() => setPreview("")}
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const message = String(data.get("message")).trim();
        setPreview(
          message
            ? `Preview only · Nothing sent.\nReply to ${data.get("email")}\n${message}`
            : "Write a message before previewing.",
        );
      }}
    >
      <h3>Write to us</h3>
      <p>Local demo only. Use sample details. Nothing is sent or saved.</p>
      <label>
        Reply email
        <input
          type="email"
          placeholder="guest@example.com"
          name="email"
          required
        />
      </label>
      <label>
        Message
        <textarea rows={4} name="message" required maxLength={1000} />
      </label>
      <button className="button">
        Preview message <Icon />
      </button>
      <p role="status">{preview}</p>
    </form>
  );
}
