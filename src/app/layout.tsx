import { Noto_Sans } from 'next/font/google';
import { CartContextProvider } from '@/entities/cart';
import { TheHeader } from '@/widgets/header';
import './globals.css';

const notoSans = Noto_Sans({ subsets: ['latin'], variable: '--font-sans' });

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='ru' className={`${notoSans.variable} scrollbar-thin antialiased`}>
      <body className='bg-slate-100 text-slate-800'>
        <div className='pt-6 pb-24 sm:py-20'>
          <div className='mx-auto max-w-5xl overflow-hidden rounded-4xl border border-slate-200 bg-white'>
            <CartContextProvider>
              <TheHeader />
              <main className='p-4 sm:p-8'>{children}</main>
            </CartContextProvider>
          </div>
        </div>
      </body>
    </html>
  );
}
