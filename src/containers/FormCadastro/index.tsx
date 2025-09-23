import { FormEvent, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import * as S from './styles'
import { LayoutImg, MainContainer, MainLayout } from '../../globalStyles'
import userIconeCheck from '../../icons/user-check.svg'
import { cadastrar } from '../../store/reducers/contatos'

const FormCadastro = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  const cadastrarContato = (evento: FormEvent) => {
    evento.preventDefault()

    dispatch(
      cadastrar({
        nome,
        email,
        telefone
      })
    )
    navigate('/')
  }

  return (
    <>
      <MainContainer>
        <MainLayout>
          <S.HeaderLayout>
            <LayoutImg>
              <img src={userIconeCheck} />
            </LayoutImg>
            <S.TituloForm>Novo Contato</S.TituloForm>
          </S.HeaderLayout>
          <S.Formulario onSubmit={cadastrarContato}>
            <S.Campo
              type="text"
              placeholder="Digite o nome completo:"
              required
              value={nome}
              onChange={({ target }) => setNome(target.value)}
            />
            <S.Campo
              type="text"
              placeholder="Digite o e-mail:"
              required
              value={email}
              onChange={({ target }) => setEmail(target.value)}
            />
            <S.Campo
              type="text"
              placeholder="Digite o telefone: "
              required
              value={telefone}
              onChange={({ target }) => setTelefone(target.value)}
            />
            <S.BotaoCadastrar type="submit">Cadastrar</S.BotaoCadastrar>
          </S.Formulario>
        </MainLayout>
      </MainContainer>
    </>
  )
}

export default FormCadastro
