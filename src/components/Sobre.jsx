import about from '../assets/mobile/about-m-screen.png'
function Sobre(){
    const imagen = about
    return(
        <div className="fundo-sobre py-10">

  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center Efect-sobre max-w-6xl mx-auto px-6">


    {/* IMAGEM */}
    <div className="relative flex items-center justify-center">

  <img 
    src={imagen} 
    alt="Imagem Sobre" 
    className="
      w-44 
      sm:w-56 
      md:w-64 
      lg:w-72 
      xl:w-80 
      z-10
    "
  />

  <div className="Efect-fundo-Left"></div>

</div>


    {/* TEXTO */}
    <div className="flex flex-col gap-6 text-center lg:text-left items-center lg:items-start">

      <div>
        <h2 className="text-xl sm:text-2xl">Conheça o</h2>
        <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold">TÔdeTAXI</h3>
      </div>

      <p className="text-base sm:text-lg max-w-xl leading-relaxed Sobre-paragrafo">
        Descubra uma nova forma de simplificar o seu dia a dia.
        Nosso aplicativo foi criado para oferecer praticidade, rapidez e segurança na palma da sua mão.
        Com uma interface moderna e intuitiva, você tem tudo o que precisa em poucos toques, onde e quando quiser.
        Baixe agora e experimente uma maneira mais inteligente de se conectar com o que realmente importa.
      </p>

    </div>

  </div>

</div>

       
    )
}

export default Sobre