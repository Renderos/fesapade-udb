import { Menu, Search, ShoppingCart } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-6 text-white bg-gradient-to-b from-black/60 to-transparent">
      <div className="text-2xl font-black tracking-tighter">FESAPADE <span className="text-blue-800">SKYDIVE</span></div>
      
      <div className="hidden md:flex gap-8 font-bold text-sm uppercase">
        <a href="#" className="hover:text-blue-800 transition">Cursos</a>
        <a href="#" className="hover:text-blue-800 transition">Experiencias</a>
        <a href="#" className="hover:text-blue-800 transition">Galería</a>
        <a href="#" className="hover:text-blue-800 transition">Contacto</a>
      </div>

      <div className="flex gap-4 items-center">
        <Search size={20} className="cursor-pointer" />
        <ShoppingCart size={20} className="cursor-pointer" />
        <Menu size={24} className="md:hidden cursor-pointer" />
        <button className="bg-blue-800 text-white px-6 py-2 font-bold rounded-full text-xs uppercase hover:bg-white transition">
          Agenda hoy
        </button>
      </div>
    </nav>
  );
};

export default Navbar;