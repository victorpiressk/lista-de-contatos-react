import { FormEvent, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { IMaskInput } from 'react-imask'
import Buttons from '../Buttons'
import { addContact } from '../../store/reducers/contacts'
import userIconCheck from '../../assets/icons/user-check.svg'
import { LayoutImg, MainContainer, MainLayout } from '../../globalStyles'
import * as S from './styles'

const ContactForm = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  const validateName = () => {
    return name.trim().includes(' ')
  }

  const handleSubmitContact = (event: FormEvent) => {
    event.preventDefault()

    if (!validateName()) {
      alert('Por favor, insira um nome composto (ex: Victor Pires).')
      return
    }

    dispatch(
      addContact({
        name,
        email,
        phone
      })
    )
    navigate('/')
  }

  return (
    <MainContainer>
      <MainLayout>
        <S.HeaderLayout>
          <LayoutImg>
            <img src={userIconCheck} alt="User Icon" />
          </LayoutImg>
          <S.FormTitle>Novo Contato</S.FormTitle>
        </S.HeaderLayout>

        <S.Form onSubmit={handleSubmitContact}>
          <input
            type="text"
            value={name}
            placeholder="Nome completo:"
            required
            onChange={({ target }) => setName(target.value)}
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
            value={phone}
            placeholder="Telefone: (12) 34567-8910"
            required
            onAccept={(value) => setPhone(value)}
            mask="(00) 00000-0000"
          />
          <Buttons
            type="submit"
            title="Clique para cadastrar o contato"
            active={true}
          >
            Cadastrar
          </Buttons>
        </S.Form>
      </MainLayout>
    </MainContainer>
  )
}

export default ContactForm
