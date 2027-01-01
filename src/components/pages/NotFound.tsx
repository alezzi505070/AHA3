import { href } from '@/lib/routes';

export const NotFound = () => (
  <div className="pt-48 pb-32 bg-background text-center px-6">
    <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary mb-6">الصفحة غير موجودة</h1>
    <p className="text-textMuted text-lg font-light mb-10">ربما تغيّر عنوان الصفحة أو كُتب بشكل غير صحيح.</p>
    <a
      href={href('/')}
      className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-accent text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-opacity shadow-md"
    >
      العودة إلى الرئيسية
    </a>
  </div>
);
