import Head from 'next/head';
import { MotionConfig } from 'framer-motion';
import { Fraunces, Instrument_Sans } from 'next/font/google';
import { seoData } from '../portfolio';
import '../styles/globals.css';

const display = Fraunces({ subsets: ['latin'], variable: '--font-display', axes: ['SOFT', 'opsz'] });
const sans = Instrument_Sans({ subsets: ['latin'], variable: '--font-sans' });

export default function App({ Component, pageProps }) {
  return (
    <MotionConfig reducedMotion="user">
      <Head>
        <title>{`${seoData.title} | Full-Stack Developer`}</title>
        <meta name="description" content={seoData.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.png" />
      </Head>
      <div className={`site ${display.variable} ${sans.variable}`}>
        <Component {...pageProps} />
      </div>
    </MotionConfig>
  );
}
