export function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
}

export function validateContactForm({
  name,
  email,
  message,
}: {
  name: string;
  email: string;
  message: string;
}) {
  if (!name.trim()) return { valid: false, error: "Name is required" };
  if (!validateEmail(email))
    return { valid: false, error: "Invalid email address" };
  if (message.trim().length < 10)
    return { valid: false, error: "Message must be at least 10 characters" };
  return { valid: true, error: "" };
}
