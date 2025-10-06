function Lista({ itens }) {

    return (
    <>
        <h3>Lista de Coisas Minhas:</h3>
            {itens.length > 0 ? ( // verifica os itens if
            itens.map((item, index) => ( // mapeia o array
                <p key={index}>{item}</p>
        ))) : (
            <p>Não Existem Itens na lista!!!</p>
        ) }
    </>
    )
}
export default Lista
