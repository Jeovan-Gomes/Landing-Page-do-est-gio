import cell from '../assets/mobile-2/cell-left.png'

function Recursos(){

    return(
        <div>
            
            <div className="bg-black text-yellow-500 tam-Recursos">
                 <div>
                    <div className="text-install">
                        <h2>Baixe o App! </h2>
                        <h3>Disponível na PlayStore e Apple Store</h3>
                    </div>
                 </div>
                <div className="grid grid-cols-3 gap-15 place-items-center Bloco-central ">
                    <div className="Bloco-info"><h4>Chame o seu táxi onde estiver</h4>
                        <p>Solicite seu táxi de qualquer lugar com apenas um toque, de forma rápida e prática.</p>
                    </div>
                    <div className='grid grid-cols-2 Bloco-info-conju'>
                        <div className="Bloco-info1"><h4>Acompanhe em tempo real sua corrida</h4>
                            <p>Monitore em tempo real o trajeto e tempo estimado para chegar ao seu destino, garantindo maior segurança.</p>
                        </div>
                        <img src={cell} alt="" className='img-cell-bloco' />
                    </div>
                    
                </div>
            </div>
        </div>
        
        
    );

}
export default Recursos