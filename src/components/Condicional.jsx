import {useState} from 'react';
function Condicional(){

    const [email, setEmail] = useState()
    const [userEmail, setUserEmail] = useState()

    function enviarEmail(event){
            event.preventDefault()
            setUserEmail(email)
            console.log(userEmail) // Exemplo de teste
    }
    function limparEmail(){
           setUserEmail('')
    }      
    return(
        <div>
            <h2>Cadastre seu e-mail:</h2>
            <form>
                <input 
                    type="email" 
                    placeholder="Digite seu e-mail"
                    onChange={(event) => setEmail(event.target.value)}
                />
                <button type="submit" onClick={enviarEmail}>Enviar-email</button>
           {userEmail && (
            <div>
                <p> O e-mail do usuario é: {userEmail} </p>
                <button onClick={limparEmail}>Limpar e-mail </button>
            </div>
           )}
            </form>
           
        </div>
    )
}
export default Condicional;