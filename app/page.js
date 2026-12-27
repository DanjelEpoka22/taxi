import fs from 'node:fs';
import path from 'node:path';
import ScrollProgress from '../components/ScrollProgress';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Booking from '../components/Booking';
import Routes from '../components/Routes';
import CarSection from '../components/CarSection';
import Gallery from '../components/Gallery';
import Trips from '../components/Trips';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

// Fotot lexohen gjatë ndërtimit: mjafton t'i shtosh në dosje dhe të bësh push.
const images = path.join(process.cwd(), 'public', 'images');
const gallery = path.join(images, 'galeria');

export default function Home() {
  const photo = fs.existsSync(path.join(images, 'makina.jpg'));
  const photos = fs.existsSync(gallery) ? fs.readdirSync(gallery).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort() : [];
  return (
    <>
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Booking />
        <Routes />
        <CarSection photo={photo} />
        <Gallery photos={photos} />
        <Trips />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
