import { useDispatch, useSelector } from 'react-redux'
import { RootReducer } from '../../store'
import { alterarTermo } from '../../store/reducers/filtro'
import { LayoutImg } from '../../globalStyles'
import iconePesquisa from '../../assets/icons/search.svg'
import iconeUsers from '../../assets/icons/users.svg'
import * as S from './styles'

const CabecalhoLista = () => {
  const dispatch = useDispatch()
  const { termo } = useSelector((state: RootReducer) => state.filtro)
  const quantidadeContatos = useSelector(
    (state: RootReducer) => state.contatos.itens
  )

  return (
    <>
      <S.CabecalhoLista>
        <S.LayoutContent>
          <LayoutImg>
            <img src={iconeUsers} />
          </LayoutImg>
          <div>
            <h4>Contatos cadastrados</h4>
            <span>{quantidadeContatos.length}</span>
          </div>
        </S.LayoutContent>
        <div>
          <S.CampoLabel htmlFor="pesquisa">
            <S.Icone src={iconePesquisa} />
            <S.CampoInput
              type="text"
              id="pesquisa"
              placeholder="Pesquisar"
              value={termo}
              onChange={(evento) => dispatch(alterarTermo(evento.target.value))}
            />
          </S.CampoLabel>
        </div>
      </S.CabecalhoLista>
      <S.ContainerTitulos>
        <S.TitulosLista>Nome</S.TitulosLista>
        <S.TitulosLista>Email</S.TitulosLista>
        <S.TitulosLista>Telefone</S.TitulosLista>
      </S.ContainerTitulos>
    </>
  )
}

export default CabecalhoLista
