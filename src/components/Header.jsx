function Header({ title = "Homepage" }) {
  return (
    <header className="bg-cyan-500 h-10 flex items-center justify-center border-b-2 border-dashed border-white">
      <h1 className="font-bold text-black text-lg md:text-xl">{title}</h1>
    </header>
  );
}

export default Header;
