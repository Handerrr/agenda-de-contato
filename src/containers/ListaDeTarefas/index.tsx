import Tarefa from '../../components/Tarefa'
import { MainContainer, Titulo } from '../../styles'
import { useSelector } from 'react-redux'
import { RootReducer } from '../../store'

const ListaDeTarefas = () => {
  const { itens } = useSelector((state: RootReducer) => state.tarefas)
  const { termo, criterio, valor } = useSelector(
    (state: RootReducer) => state.filtro
  )

  const filtraContatos = () => {
    let contatosFiltrados = itens

    if (termo) {
      const termoMinusculo = termo.toLowerCase()
      contatosFiltrados = contatosFiltrados.filter(
        (item) =>
          item.nome.toLowerCase().includes(termoMinusculo) ||
          item.status.toLowerCase().includes(termoMinusculo) ||
          item.categoria.toLowerCase().includes(termoMinusculo)
      )
    }

    if (criterio === 'categoria' && valor) {
      contatosFiltrados = contatosFiltrados.filter(
        (item) => item.categoria === valor
      )
    } else if (criterio === 'status' && valor) {
      contatosFiltrados = contatosFiltrados.filter(
        (item) => item.status === valor
      )
    }

    return contatosFiltrados
  }

  const exibeResultadoFiltragem = (quantidade: number) => {
    if (quantidade === 0) return 'Nenhum contato encontrado.'

    let filtroMensagem = ''
    if (criterio !== 'todos' && valor) {
      filtroMensagem = `"${criterio}=${valor}"`
    } else {
      filtroMensagem = 'todos'
    }

    const complemento = termo ? ` e "${termo}"` : ''

    return `${quantidade} contato(s) encontrado(s) como: ${filtroMensagem}${complemento}`
  }

  const contatos = filtraContatos()
  const mensagem = exibeResultadoFiltragem(contatos.length)

  return (
    <MainContainer>
      <Titulo as="p">{mensagem}</Titulo>
      <ul>
        {contatos.map((contato) => (
          <li key={contato.id}>
            <Tarefa
              id={contato.id}
              nome={contato.nome}
              telefone={contato.telefone}
              categoria={contato.categoria}
              status={contato.status}
            />
          </li>
        ))}
      </ul>
    </MainContainer>
  )
}

export default ListaDeTarefas
