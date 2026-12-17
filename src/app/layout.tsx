import { Noto_Sans } from 'next/font/google';
import './globals.css';

const notoSans = Noto_Sans({ subsets: ['latin'], variable: '--font-sans' });

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='en' className={`${notoSans.variable} scrollbar-thin antialiased`}>
      <body>{children}</body>
    </html>
  );
}
