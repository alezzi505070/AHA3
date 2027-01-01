import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { CONTACT } from '@/data/content';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Clock, Send, User, MessageSquare, AlertCircle } from 'lucide-react';
import { useState } from 'react';

const contactSchema = z.object({
  fullName: z.string().min(3, { message: 'يجب أن يكون الاسم 3 حروف على الأقل' }),
  email: z.string().email({ message: 'البريد الإلكتروني غير صحيح' }),
  phone: z.string().min(7, { message: 'رقم الهاتف غير صحيح' }),
  message: z.string().min(10, { message: 'يجب أن تكون الرسالة 10 حروف على الأقل' }),
});

type ContactFormInputs = z.infer<typeof contactSchema>;

export const Contact = () => {
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors } } = useForm<ContactFormInputs>({
    resolver: zodResolver(contactSchema),
  });

  // The site has no server, so the message goes through WhatsApp: it opens with
  // the text ready, and the visitor presses send there.
  const onSubmit = (data: ContactFormInputs) => {
    const text = [
      'السلام عليكم، أرسل لكم هذا الاستفسار من موقع المكتب:',
      '',
      `الاسم: ${data.fullName}`,
      `البريد الإلكتروني: ${data.email}`,
      `الهاتف: ${data.phone}`,
      '',
      data.message,
    ].join('\n');
    const url = `${CONTACT.whatsapp}&text=${encodeURIComponent(text)}`;

    const opened = window.open(url, '_blank');
    if (opened) {
      opened.opener = null;
    } else {
      // The browser blocked the new tab: use this one.
      window.location.assign(url);
    }
    setWhatsappUrl(url);
  };

  return (
    <div className="pt-32 pb-24 bg-background min-h-screen text-textPrimary">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-accent tracking-widest text-sm font-semibold uppercase mb-4 block">اتصل بنا</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary mb-6">يسعدنا تواصلكم معنا</h1>
          <div className="w-24 h-1 bg-accent mx-auto rounded"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Details Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl font-serif font-bold text-primary mb-4">معلومات الاتصال</h2>
              <p className="text-textMuted font-light">تواصل معنا للاستفسار عن خدماتنا أو لحجز موعد استشاري مهني.</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <MapPin className="text-accent mt-1" />
                <div>
                  <h4 className="font-semibold text-lg text-primary">العنوان</h4>
                  <p className="text-textMuted">{CONTACT.address}</p>
                  <p className="text-textMuted text-sm font-light mt-1">{CONTACT.poBox}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <Mail className="text-accent mt-1" />
                <div>
                  <h4 className="font-semibold text-lg text-primary">البريد الإلكتروني</h4>
                  <p className="text-textMuted" dir="ltr">{CONTACT.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <Phone className="text-accent mt-1" />
                <div>
                  <h4 className="font-semibold text-lg text-primary">الهاتف</h4>
                  <div className="text-textMuted flex flex-col items-start gap-1" dir="ltr">
                    {CONTACT.phones.map((phone, i) => (
                      <span key={i}>{phone}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 group">
                <Clock className="text-accent mt-1" />
                <div>
                  <h4 className="font-semibold text-lg text-primary">ساعات العمل</h4>
                  <p className="text-textMuted">{CONTACT.hours}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass-card bg-surface p-8 rounded-3xl border border-black/5 shadow-sm"
          >
            {whatsappUrl ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto text-accent"><MessageSquare size={28} /></div>
                <h3 className="text-2xl font-bold text-primary">رسالتك جاهزة في واتساب</h3>
                <p className="text-textMuted font-light">اضغط زر الإرسال داخل واتساب لتصل رسالتك إلى المكتب.</p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-semibold text-primary underline underline-offset-4 hover:opacity-80"
                >
                  لم يفتح واتساب؟ اضغط هنا
                </a>
                <button
                  onClick={() => setWhatsappUrl(null)}
                  className="mt-6 text-sm text-accent hover:underline focus:outline-none"
                >
                  العودة إلى النموذج
                </button>
              </div>
            ) : (
              <form className="space-y-6 flex flex-col" onSubmit={handleSubmit(onSubmit)}>
                <div>
                  <div className="relative">
                    <User className="absolute right-4 top-1/2 -translate-y-1/2 text-textMuted w-5 h-5" />
                    <input
                      type="text"
                      placeholder="الاسم الكامل"
                      {...register('fullName')}
                      className={`w-full bg-background border rounded-xl pr-12 pl-10 py-3 text-textPrimary placeholder-textMuted focus:outline-none focus:border-accent shadow-sm ${errors.fullName ? 'border-red-500' : 'border-black/10'}`}
                    />
                    {errors.fullName && (
                      <AlertCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-red-500 w-5 h-5" />
                    )}
                  </div>
                  {errors.fullName && <p className="text-red-500 text-xs mt-1 pr-2">{errors.fullName.message}</p>}
                </div>

                <div>
                  <div className="relative">
                    <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-textMuted w-5 h-5" />
                    <input
                      type="email"
                      placeholder="البريد الإلكتروني"
                      {...register('email')}
                      className={`w-full bg-background border rounded-xl pr-12 pl-10 py-3 text-textPrimary placeholder-textMuted focus:outline-none focus:border-accent shadow-sm ${errors.email ? 'border-red-500' : 'border-black/10'}`}
                    />
                    {errors.email && (
                      <AlertCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-red-500 w-5 h-5" />
                    )}
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-1 pr-2">{errors.email.message}</p>}
                </div>

                <div>
                  <div className="relative">
                    <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-textMuted w-5 h-5" />
                    <input
                      type="tel"
                      placeholder="رقم الهاتف"
                      {...register('phone')}
                      // Browsers start phone boxes on the left, even on an Arabic page.
                      className={`text-right w-full bg-background border rounded-xl pr-12 pl-10 py-3 text-textPrimary placeholder-textMuted focus:outline-none focus:border-accent shadow-sm ${errors.phone ? 'border-red-500' : 'border-black/10'}`}
                    />
                    {errors.phone && (
                      <AlertCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-red-500 w-5 h-5" />
                    )}
                  </div>
                  {errors.phone && <p className="text-red-500 text-xs mt-1 pr-2">{errors.phone.message}</p>}
                </div>

                <div>
                  <div className="relative">
                    <MessageSquare className="absolute right-4 top-6 text-textMuted w-5 h-5" />
                    <textarea
                      placeholder="رسالتك الاستفسارية"
                      rows={4}
                      {...register('message')}
                      className={`w-full bg-background border rounded-xl pr-12 pl-10 py-3 text-textPrimary placeholder-textMuted focus:outline-none focus:border-accent shadow-sm ${errors.message ? 'border-red-500' : 'border-black/10'}`}
                    />
                    {errors.message && (
                      <AlertCircle className="absolute left-4 top-6 text-red-500 w-5 h-5" />
                    )}
                  </div>
                  {errors.message && <p className="text-red-500 text-xs mt-1 pr-2">{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-accent py-4 rounded-xl font-bold flex items-center justify-center gap-2 text-white hover:opacity-90 shadow-md transition-opacity"
                >
                  إرسال عبر واتساب <Send size={18} className="rotate-180" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
