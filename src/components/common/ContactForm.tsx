"use client";

import { useContactForm } from "@/hooks/useContactForm";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

export default function ContactForm() {
  const { form, handleChange, handleSubmit, loading, success, error } =
    useContactForm();

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        type="text"
        name="name"
        placeholder="Your Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <Input
        type="email"
        name="email"
        placeholder="Your Email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <Textarea
        name="message"
        placeholder="Your Message"
        value={form.message}
        onChange={handleChange}
        rows={5}
        required
      />
      <Button type="submit" disabled={loading}>
        {loading ? <LoadingSpinner /> : "Send Message"}
      </Button>
      {success && <p className="text-green-600">Message sent successfully!</p>}
      {error && (
        <p className="text-red-600">Something went wrong. Please try again.</p>
      )}
    </form>
  );
}
