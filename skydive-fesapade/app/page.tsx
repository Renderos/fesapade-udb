import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import { ChevronDown } from 'lucide-react';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        {/* Aquí iría tu video. Por ahora usamos un placeholder oscuro */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1520443240718-fce21901db79?q=80&w=2000')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-6xl md:text-9xl font-black uppercase italic tracking-tighter leading-none">
            Vive la <br /> <span className="text-blue-800">Adrenalina</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl font-medium max-w-2xl mx-auto opacity-90">
            Siente la libertad de caer desde 10,000 pies de altura
          </p>
          
          <div className="mt-10 animate-bounce cursor-pointer flex flex-col items-center">
            <span className="text-xs uppercase font-bold tracking-widest mb-2">Ver más</span>
            <ChevronDown />
          </div>
        </div>
      </section>
      
      <Hero />

      {/* Sección de información rápida */}
      <section className="bg-white py-20 px-10 grid md:grid-cols-3 gap-8">
        <div className="text-center p-6 border-b md:border-b-0 md:border-r border-gray-100">
          <h3 className="text-4xl font-black italic">120+</h3>
          <p className="text-gray-500 uppercase text-sm font-bold mt-2">Atletas certificados</p>
        </div>
        <div className="text-center p-6 border-b md:border-b-0 md:border-r border-gray-100">
          <h3 className="text-4xl font-black italic">100%</h3>
          <p className="text-gray-500 uppercase text-sm font-bold mt-2">Seguridad Certificada</p>
        </div>
        <div className="text-center p-6">
          <h3 className="text-4xl font-black italic">10,000 ft</h3>
          <p className="text-gray-500 uppercase text-sm font-bold mt-2">Altura de Salto</p>
        </div>
      </section>
    </main>
  );
}