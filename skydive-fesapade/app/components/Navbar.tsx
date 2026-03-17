import { Menu, Search, ShoppingCart } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-6 text-white bg-gradient-to-b from-black/60 to-transparent">
      <div className="text-2xl font-black tracking-tighter">SKYDIVE <span className="text-yellow-500">CLONE</span></div>
      
      <div className="hidden md:flex gap-8 font-bold text-sm uppercase">
        <a href="#" className="hover:text-yellow-500 transition">Locations</a>
        <a href="#" className="hover:text-yellow-500 transition">Experiences</a>
        <a href="#" className="hover:text-yellow-500 transition">Media</a>
        <a href="#" className="hover:text-yellow-500 transition">Contact</a>
      </div>

      <div className="flex gap-4 items-center">
        <Search size={20} className="cursor-pointer" />
        <ShoppingCart size={20} className="cursor-pointer" />
        <Menu size={24} className="md:hidden cursor-pointer" />
        <button className="bg-yellow-500 text-black px-6 py-2 font-bold rounded-full text-xs uppercase hover:bg-white transition">
          Book Now
        </button>
      </div>
    </nav>
  );
};

export default Navbar;