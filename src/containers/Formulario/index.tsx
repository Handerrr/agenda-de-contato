import { FormEvent, useState } from 'react'
import { BotaoSalvar, MainContainer, Titulo } from '../../styles'
import { Campo } from '../../styles'
import { Form, Opcoes, Opcao } from './styles'
import { useDispatch } from 'react-redux'
import * as enums from '../../utils/enums/Tarefa'
import { cadastrar } from '../../store/reducers/tarefas'
import { useNavigate } from 'react-router-dom'

const Formulario = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [categoria, setCategoria] = useState(enums.Prioridade.NORMAL)

  const formatarTelefone = (valor: string) => {
    if (!valor) return ''

    let apenasNumeros = valor.replace(/\D/g, '')
    apenasNumeros = apenasNumeros.slice(0, 11)

    if (apenasNumeros.length <= 2) {
      return apenasNumeros ? `(${apenasNumeros}` : ''
    } else if (apenasNumeros.length <= 6) {
      return `(${apenasNumeros.slice(0, 2)}) ${apenasNumeros.slice(2)}`
    } else {
      return `(${apenasNumeros.slice(0, 2)}) ${apenasNumeros.slice(
        2,
        7
      )}-${apenasNumeros.slice(7)}`
    }
  }

  const cadastrarTarefa = (evento: FormEvent) => {
    evento.preventDefault()

    const apenasNumeros = telefone.replace(/\D/g, '')
    if (apenasNumeros.length < 10) {
      alert('Telefone inválido! Digite no mínimo 10 números.')
      return
    }

    dispatch(
      cadastrar({
        nome,
        telefone,
        categoria,
        status: enums.Status.ATIVO
      })
    )
    navigate('/')
  }

  return (
    <MainContainer>
      <Titulo>Nova Tarefa</Titulo>
      <Form onSubmit={cadastrarTarefa}>
        <Campo
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
          type="text"
          placeholder="Nome completo"
        />
        <Campo
          value={telefone}
          onChange={({ target }) => setTelefone(formatarTelefone(target.value))}
          type="tel"
          placeholder="Telefone"
        />
        <Opcoes>
          <p>Categoria</p>
          {Object.values(enums.Prioridade).map((cat) => (
            <Opcao key={cat}>
              <input
                value={cat}
                name="categoria"
                type="radio"
                onChange={(evento) =>
                  setCategoria(evento.target.value as enums.Prioridade)
                }
                id={cat}
                defaultChecked={cat === enums.Prioridade.NORMAL}
              />{' '}
              <label htmlFor={cat}>{cat}</label>
            </Opcao>
          ))}
        </Opcoes>
        <BotaoSalvar type="submit">Cadastrar</BotaoSalvar>
      </Form>
    </MainContainer>
  )
}

export default Formulario
