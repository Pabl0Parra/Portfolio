import { useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import WhatIDo from '../components/WhatIDo';
import Stack from '../components/Stack';
import Work from '../components/Work';
import Skills from '../components/Skills';
import Personal from '../components/Personal';
import Experience from '../components/Experience';
import Contact from '../components/Contact';
import Modal from '../components/Modal';

export default function Home() {
  const [media, setMedia] = useState(null); // { video, poster } or { image }
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <WhatIDo />
        <Stack />
        <Work onMedia={setMedia} />
        <Skills />
        <Personal onMedia={setMedia} />
        <Experience />
      </main>
      <Contact />
      <Modal item={media} onClose={() => setMedia(null)} />
    </>
  );
}
