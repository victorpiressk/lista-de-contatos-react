import { useSelector } from 'react-redux'
import Lista from '../../components/Lista'
import CabecalhoLista from '../../components/CabecalhoLista'
import { RootReducer } from '../../store'
import * as S from './styles'
import { MainContainer, MainLayout } from '../../globalStyles'

const ListaDeContatos = () => {
  const { itens } = useSelector((state: RootReducer) => state.contatos)
  const { termo } = useSelector((state: RootReducer) => state.filtro)

  const filtraContatos = () => {
    if (!termo || termo.trim() === '') {
      return itens
    }

    return itens.filter((item) => {
      const termoMinusculo = termo.toLowerCase()

      return (
        item.nome.toLowerCase().includes(termoMinusculo) ||
        item.email.toLowerCase().includes(termoMinusculo) ||
        item.telefone.toLowerCase().includes(termoMinusculo)
      )
    })
  }

  const contatos = filtraContatos()

  return (
    <MainContainer>
      <MainLayout>
        <CabecalhoLista />
        <S.ContainerListas>
          {contatos.map((c) => (
            <S.itensListas key={c.email}>
              <Lista
                nome={c.nome}
                email={c.email}
                telefone={c.telefone}
                id={c.id}
              />
            </S.itensListas>
          ))}
        </S.ContainerListas>
      </MainLayout>
    </MainContainer>
  )
}

export default ListaDeContatos
