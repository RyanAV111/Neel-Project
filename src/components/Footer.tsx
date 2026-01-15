export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="font-bold text-lg">Ryan Lu</p>
            <p className="text-gray-400 text-sm">AI Operations Lead @ Pyg Labs</p>
          </div>

          <div className="flex gap-4">
            <a
              href="#about"
              className="text-gray-400 hover:text-white transition-colors"
            >
              About
            </a>
            <a
              href="#experience"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Experience
            </a>
            <a
              href="#skills"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Skills
            </a>
            <a
              href="#game"
              className="text-gray-400 hover:text-accent transition-colors"
            >
              Game
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-6 pt-6 text-center text-gray-500 text-sm">
          <p>&copy; {currentYear} Ryan Lu. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
