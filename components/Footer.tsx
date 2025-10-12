import React from 'react';
import { Link } from 'react-router-dom';

interface FooterProps {
  creatorName: string;
}

const Footer: React.FC<FooterProps> = ({ creatorName }) => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-gray-800 border-t border-gray-700">
      <div className="container mx-auto px-4 md:px-8 lg:px-16 py-6 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400">
        <p>&copy; {currentYear} {creatorName}. Wszelkie Prawa Zastrzeżone.</p>
        <Link to="/admin" className="mt-2 sm:mt-0 hover:text-red-500 transition-colors">Panel Admina</Link>
      </div>
    </footer>
  );
};

export default Footer;
