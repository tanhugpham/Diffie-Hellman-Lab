export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-black/70 backdrop-blur-xl border-b border-zinc-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="font-bold text-xl text-white">
          DH Visual Lab
        </div>

        <div className="hidden md:flex gap-6 text-sm text-zinc-300">
          <a href="#intro" className="hover:text-white">Giới thiệu</a>
          <a href="#animation" className="hover:text-white">Mô phỏng</a>
          <a href="#generator" className="hover:text-white">Phần tử sinh</a>
          <a href="#calculator" className="hover:text-white">Tính khóa</a>
          <a href="#encrypt" className="hover:text-white">Mã hóa</a>
          <a href="#eve" className="hover:text-white">Eve Attack</a>
        </div>
      </div>
    </nav>
  );
}