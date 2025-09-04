import { useDispatch, useSelector } from 'react-redux'
import FiltroCard from '../../components/FiltroCard'
import * as S from './styles'
import { RootReducer } from '../../store'
import { alterarTermo } from '../../store/reducers/filtro'
import * as enums from '../../utils/enums/Tarefa'
import { Botao, Campo } from '../../styles'
import { useNavigate } from 'react-router-dom'

type Props = {
  mostrarFiltros: boolean
}

const Barralateral = ({ mostrarFiltros }: Props) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { termo, criterio, valor } = useSelector(
    (state: RootReducer) => state.filtro
  )

  return (
    <S.Aside>
      <div>
        {mostrarFiltros ? (
          <>
            <Campo
              type="text"
              placeholder="Buscar contato"
              value={termo}
              onChange={(evento) => dispatch(alterarTermo(evento.target.value))}
            />
            <S.Filtros>
              <FiltroCard
                valor={enums.Status.ATIVO}
                criterio="status"
                legenda="Ativo"
              />
              <FiltroCard
                valor={enums.Status.INATIVO}
                criterio="status"
                legenda="Inativo"
              />
              <FiltroCard
                valor={enums.Prioridade.URGENTE}
                criterio="categoria"
                legenda="Familia"
              />
              <FiltroCard
                valor={enums.Prioridade.IMPORTANTE}
                criterio="categoria"
                legenda="Trabalho"
              />
              <FiltroCard
                valor={enums.Prioridade.NORMAL}
                criterio="categoria"
                legenda="Amigos"
              />
              <FiltroCard criterio="todos" legenda="Todos os Contatos" />
            </S.Filtros>
          </>
        ) : (
          <Botao onClick={() => navigate('/')}>Voltar a lista de tarefas</Botao>
        )}
      </div>
    </S.Aside>
  )
}

export default Barralateral
