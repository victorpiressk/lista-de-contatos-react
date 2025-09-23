import BotoesAside from '../../components/BotoesAside'
import { Aside, TituloAside } from './styles'

const BarraLateral = () => {
  return (
    <>
      <Aside>
        <TituloAside>Lista de contatos</TituloAside>
        <BotoesAside />
      </Aside>
    </>
  )
}
export default BarraLateral
