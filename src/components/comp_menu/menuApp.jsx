import React, { useState } from "react";
import icon from "../../assets/logo-test/img-1.png";

function MenuApp() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="sticky top-0 left-0 w-full p-4 z-50 bg-white shadow-md">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center dist">
          <a href="#home">
            <img src={icon} alt="Icon emblema" id="icon-logo" className="h-10" />
          </a>
        </div>

        {/* Botão hambúrguer (mobile) */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-8 h-8"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span
            className={`h-0.5 w-6 bg-gray-900 transition-transform duration-200 ${
              isOpen ? "translate-y-1.5 rotate-45" : ""
            }`}
          ></span>
          <span
            className={`h-0.5 w-6 bg-gray-900 my-1 transition-opacity duration-200 ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          ></span>
          <span
            className={`h-0.5 w-6 bg-gray-900 transition-transform duration-200 ${
              isOpen ? "-translate-y-1.5 -rotate-45" : ""
            }`}
          ></span>
        </button>

        {/* Menu de navegação */}
        <nav
          className={`absolute md:static top-16 left-0 right-0 bg-white md:bg-transparent transition-all duration-200 ${
            isOpen ? "block" : "hidden md:block"
          }`}
        >
          <ul className="flex flex-col md:flex-row md:gap-6 text-center font-medium">
            <li className="active">
              <a href="#home" className="block px-4 py-2 hover:text-blue-500">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="block px-4 py-2 hover:text-blue-500">
                Sobre
              </a>
            </li>
            <li>
              <a href="#features" className="block px-4 py-2 hover:text-blue-500">
                Recursos
              </a>
            </li>
            <li>
              <a href="#download" className="block px-4 py-2 hover:text-blue-500">
                Instalar
              </a>
            </li>
            <li>
              <a href="#contact" className="block px-4 py-2 hover:text-blue-500">
                Contato
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
}

export default MenuApp;
