
import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const sendNewsletterEmail = (email) => {
  return emailjs.send(
    SERVICE_ID,
    import.meta.env.VITE_EMAILJS_NEWSLETTER_TEMPLATE_ID,
    {
      to_email: email,
    },
    { publicKey: PUBLIC_KEY }
  );
};

export const sendContactEmail = (formData) => {
  return emailjs.send(
    SERVICE_ID,
    import.meta.env.VITE_EMAILJS_CONTACT_TEMPLATE_ID,
    {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
    },
    { publicKey: PUBLIC_KEY }
  );
};
