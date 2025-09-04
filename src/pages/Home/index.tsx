import BotaoAdicionar from '../../components/BotaoAdicionar'
import Barralateral from '../../containers/Barralateral'
import ListaDeTarefas from '../../containers/ListaDeTarefas'

const Home = () => (
  <>
    <Barralateral mostrarFiltros />
    <ListaDeTarefas />
    <BotaoAdicionar />
  </>
)

export default Home
