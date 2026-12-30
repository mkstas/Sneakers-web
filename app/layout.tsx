import '@/app/main.css';
import { Noto_Sans } from 'next/font/google';

const notoSans = Noto_Sans({ subsets: ['latin'], variable: '--font-sans' });

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='ru' className={`${notoSans.variable} scrollbar-thin antialiased`}>
      <body className='bg-slate-100 text-slate-800'>{children}</body>
    </html>
  );
}
