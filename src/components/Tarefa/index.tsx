import { useState, useEffect, ChangeEvent } from 'react'
import { useDispatch } from 'react-redux'
import * as S from './styles'
import { remover, editar, alteraStatus } from '../../store/reducers/tarefas'
import TarefaClass from '../../models/Tarefa'
import { Botao, BotaoSalvar } from '../../styles'
import * as enums from '../../utils/enums/Tarefa'

type Props = TarefaClass

const Tarefa = ({
  telefone: telefoneOriginal,
  categoria,
  status,
  nome: nomeOriginal,
  id
}: Props) => {
  const dispatch = useDispatch()
  const [estaEditando, setEstaEditando] = useState(false)
  const [telefone, setTelefone] = useState('')
  const [nome, setNome] = useState(nomeOriginal)

  useEffect(() => {
    if (telefoneOriginal.length > 0) {
      setTelefone(telefoneOriginal)
    }
  }, [telefoneOriginal])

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

  function cancelarEdicao() {
    setEstaEditando(false)
    setTelefone(telefoneOriginal)
    setNome(nomeOriginal)
  }

  function alteraStatusContato(evento: ChangeEvent<HTMLInputElement>) {
    dispatch(
      alteraStatus({
        id,
        ativo: evento.target.checked
      })
    )
  }

  function salvarEdicao() {
    const apenasNumeros = telefone.replace(/\D/g, '')
    if (apenasNumeros.length < 10) {
      alert('Telefone inválido! Digite no mínimo 10 números.')
      return
    }

    dispatch(
      editar({
        telefone,
        categoria,
        status,
        nome,
        id
      })
    )
    setEstaEditando(false)
  }

  return (
    <S.Card>
      <label htmlFor={`check-${id}`}>
        <input
          type="checkbox"
          id={`check-${id}`}
          checked={status === enums.Status.ATIVO}
          onChange={alteraStatusContato}
        />
        <S.Titulo>
          {estaEditando ? (
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              style={{
                fontSize: '18px',
                fontWeight: 'bold',
                width: '100%',
                border: '1px solid #ccc',
                borderRadius: '4px',
                padding: '4px'
              }}
            />
          ) : (
            <>{nome}</>
          )}
        </S.Titulo>
      </label>
      <S.Tag parametro="categoria" categoria={categoria}>
        {categoria}
      </S.Tag>
      <S.Tag parametro="status" status={status}>
        {status}
      </S.Tag>
      <S.Descricao
        disabled={!estaEditando}
        value={telefone}
        onChange={(evento) =>
          setTelefone(formatarTelefone(evento.target.value))
        }
      />
      <S.BarraAcoes>
        {estaEditando ? (
          <>
            <BotaoSalvar onClick={salvarEdicao}>Salvar</BotaoSalvar>
            <S.BotaoCancelarRemover onClick={cancelarEdicao}>
              Cancelar
            </S.BotaoCancelarRemover>
          </>
        ) : (
          <>
            <Botao onClick={() => setEstaEditando(true)}>Editar</Botao>
            <S.BotaoCancelarRemover onClick={() => dispatch(remover(id))}>
              Remover
            </S.BotaoCancelarRemover>
          </>
        )}
      </S.BarraAcoes>
    </S.Card>
  )
}

export default Tarefa
