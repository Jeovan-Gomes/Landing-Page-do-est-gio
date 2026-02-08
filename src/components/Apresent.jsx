import  {useState, useEffect} from 'react';
import screen1 from "../assets/mobile-2/cell.png"
import screen2 from "../assets/mobile-2/cell-right.png"
import screen3 from "../assets/mobile-2/cell-left.png"

function Apresent(){
    const images = [screen1, screen2, screen3];
    const [index, setIndex] = useState(0);
    const [pausado, setPausado] = useState(false);

    useEffect(() => {
        if (!pausado) return;
            const interval = setInterval(() => {
                setIndex((prevIndex) => (prevIndex + 1) % images.length);
            }, 3000);
            return () => clearInterval(interval);
        }, [pausado, images.length]
    )       
    
    const proximo = () => {
        setIndex((index + 1) % images.length)
    }

    const anterior = () => {
        setIndex((index - 1 + images.length) % images.length)
    }

    return(

    <div  id="fundoApre"className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
    
        {/* TEXTO */}
        <div className="flex items-center justify-center px-6 py-10">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-5">
            
            <h1 className="text-[clamp(1.5rem, 4vw, 3rem)]font-bold" id="tituloApre">
                O app perfeito para<br />chamar seu táxi
            </h1>

            <p className="text-base sm:text-lg max-w-md Sobre-paragrafo">
                Com o TÔdeTAXI você terá total controle da sua corrida.  
                Baixe já e solicite seu táxi de maneira prática e rápida.
            </p>

            <button className="bg-black text-white tam-but px-6">
                Instalar agora
            </button>

            </div>
        </div>

        <div>
            {/* IMAGEM */}
            <div 
                className="flex items-center justify-center relative py-10 fundo-img"
                onMouseEnter={() => setPausado(true)}
                onMouseLeave={() => setPausado(false)} >
                <img 
                src={images[index]} 
                alt="slide" 
                className="w-40 sm:w-52 md:w-60 lg:w-64 detar-img"
                />
                <div className="Efect-fundo"></div>
            </div>
        </div>
        

    </div>

    )
}

export default Apresent