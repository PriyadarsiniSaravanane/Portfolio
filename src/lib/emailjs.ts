import emailjs from '@emailjs/browser';

interface ContactEmailParams {
  name: string;
  email: string;
  message: string;
  inquiryType?: string;
}

export async function sendContactEmail({
  name,
  email,
  message,
  inquiryType = 'General Inquiry',
}: ContactEmailParams): Promise<void> {
  const { VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY } =
    import.meta.env;
  const missingConfig = [
    !VITE_EMAILJS_SERVICE_ID && 'VITE_EMAILJS_SERVICE_ID',
    !VITE_EMAILJS_TEMPLATE_ID && 'VITE_EMAILJS_TEMPLATE_ID',
    !VITE_EMAILJS_PUBLIC_KEY && 'VITE_EMAILJS_PUBLIC_KEY',
  ].filter(Boolean);

  if (missingConfig.length > 0) {
    throw new Error(`Configure ${missingConfig.join(', ')} in your .env file to send messages.`);
  }

  await emailjs.send(
    VITE_EMAILJS_SERVICE_ID,
    VITE_EMAILJS_TEMPLATE_ID,
    {
      from_name: name,
      from_email: email,
      reply_to: email,
      inquiry_type: inquiryType,
      message,
    },
    VITE_EMAILJS_PUBLIC_KEY,
  );
}
