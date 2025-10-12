import React, { useState, useEffect } from 'react';

interface HeaderProps {
  creatorName: string;
}

const Header: React.FC<HeaderProps> = ({ creatorName }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/80 backdrop-blur-sm shadow-md shadow-black/20' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="flex justify-between items-center h-20">
          <a href="#" className="text-2xl font-bold text-white transition hover:text-red-500">
            {creatorName}
          </a>
          <nav>
            <ul className="flex space-x-6 md:space-x-8 text-lg font-medium text-gray-300">
              <li><a href="#about" className="hover:text-red-500 transition-colors">O mnie</a></li>
              <li><a href="#projects" className="hover:text-red-500 transition-colors">Historie</a></li>
              <li><a href="#blog" className="hover:text-red-500 transition-colors">Zapiski</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
