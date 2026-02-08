import playS from "../assets/icon/img-lojas/icons8-playstore-48.png"
import appleS from "../assets/icon/img-lojas/icons8-apple-store-app-50.png"
import cell from "../assets/mobile-2/cell-left.png"

function instalacao(){
    return (
        <div className="grid grid-cols-2 gap-9 fundo-install">

            <div className="grid grid-cols-2 gap-9 install-left"> 
                <div className="button-loja grid grid-cols-2">
                    <a href="">
                        <img src={playS} alt="" />
                    </a>

                    <h3>Play Store</h3>
                    
                </div>

                <div className="text-install">
                    <h2>Baixe o App! </h2>
                    <h3>Disponível na PlayStore e Apple Store</h3>
                </div>
                <div className="button-loja grid grid-cols-2">
                    <a href="">
                        <img src={appleS} alt="" />
                    </a>
                        
                    <h3>Apple Store</h3>
                </div>

            </div>
            
            <div className="img-div-cell">
                <img src={cell} alt="" className="w-50 img-cell-install"/>
            </div>
            
        </div>
    )
}

export default instalacao