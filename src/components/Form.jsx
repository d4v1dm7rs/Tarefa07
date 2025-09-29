import { useState } from "react";

function Form (){

    function cadastrarUsuario(event){ // adicionamos um evento. 
        event.preventDefault() // Lincamos este evento como padrão default.
        console.log (`usuário ${name} foi cadastrado com a senha: ${password}`) // interpolados.
        console.log("Cadastrou o Usuário!!!")
    }
        const [name, setName] = useState ()
        const [password, setPassword] = useState ()
    return (
        <>
            <h1>Meu Cadastro: </h1>
            <form onSubmit={cadastrarUsuario}>
                <div>
                    <label htmlFor="name">Nome: </label>
                    <input type="text" id="name" name="name" placeholder="Digite o seu nome"
                     onChange={(event) => setName(event.target.value)}
                    />
                </div>
                <div>
                     <label htmlFor="password">Senha: </label>
                    <input type="password" id="password" name="password" placeholder="Digite a sua Senha:"
                     onChange={(event) => setPassword(event.target.value)}
                    />
                </div>
                <div>
                    <input type="submit" value="Cadastrar"/>
                </div>
            </form>
        
        </>
    )
}
export default Form;