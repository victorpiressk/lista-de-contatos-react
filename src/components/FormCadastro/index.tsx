import { FormEvent, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { IMaskInput } from 'react-imask'
import Buttons from '../Buttons'
import { cadastrar } from '../../store/reducers/contatos'
import userIconeCheck from '../../assets/icons/user-check.svg'
import { LayoutImg, MainContainer, MainLayout } from '../../globalStyles'
import * as S from './styles'

const FormCadastro = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  const validaNome = () => {
    const nomeComoArray = nome.trim().includes(' ')
    return nomeComoArray
  }

  const cadastrarContato = (evento: FormEvent) => {
    evento.preventDefault()

    const formValido = validaNome()
    if (formValido !== true) {
      alert('Por favor, insira um nome composto (ex: Victor Pires).')
    } else {
      dispatch(
        cadastrar({
          nome,
          email,
          telefone
        })
      )
      navigate('/')
    }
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
            <input
              type="text"
              value={nome}
              placeholder="Nome completo:"
              required
              onChange={({ target }) => setNome(target.value)}
            />
            <input
              type="email"
              value={email}
              placeholder="E-mail:"
              required
              onChange={({ target }) => setEmail(target.value)}
            />
            <IMaskInput
              type="tel"
              value={telefone}
              placeholder="Telefone: (12) 34567-8910"
              required
              onAccept={(value) => setTelefone(value)}
              mask="(00) 00000-0000"
            />
            <Buttons
              type="submit"
              title="Clique para cadastrar o contato"
              active={true}
            >
              Cadastrar
            </Buttons>
          </S.Formulario>
        </MainLayout>
      </MainContainer>
    </>
  )
}

export default FormCadastro
