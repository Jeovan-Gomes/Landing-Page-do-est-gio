import log from "../assets/logo/log4.jpg"


function footer(){
    return(
        <footer className="flex items-center  justify-between gap-4 ">
            <div >
                <img src={log} alt="" className="w-30 "/>
            </div>
            <div className="grid grid-cols-6 gap-3 footer-recurso">

                <p><a href="">Sobre</a></p>
                <p><a href="">Recursos</a></p>
                <p><a href="">Termos</a></p>
                <p><a href="">Privacidade</a></p>
                <p><a href="">Contatos</a></p>

            </div>
        </footer>
    )
}

export default footer