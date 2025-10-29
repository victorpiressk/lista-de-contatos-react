import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { removeContact, editContact } from '../../store/reducers/contacts'
import Contact from '../../models/Contact'
import iconEdit from '../../assets/icons/edit.svg'
import iconDelete from '../../assets/icons/user-x.svg'
import iconSave from '../../assets/icons/save.svg'
import iconCancel from '../../assets/icons/x-square.svg'
import * as S from './styles'

const ContactItem = ({
  name: originalName,
  email: originalEmail,
  phone: originalPhone,
  id
}: Contact) => {
  const dispatch = useDispatch()
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  useEffect(() => {
    if (originalName.length > 0) setName(originalName)
    if (originalEmail.length > 0) setEmail(originalEmail)
    if (originalPhone.length > 0) setPhone(originalPhone)
  }, [originalName, originalEmail, originalPhone])

  const cancelEdit = () => {
    setIsEditing(false)
    setName(originalName)
    setEmail(originalEmail)
    setPhone(originalPhone)
  }

  return (
    <>
      <S.DataField
        disabled={!isEditing}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <S.DataField
        disabled={!isEditing}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <S.DataField
        disabled={!isEditing}
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      {isEditing ? (
        <S.ActionBar>
          <S.ListButton
            type="button"
            onClick={() => {
              dispatch(
                editContact({
                  name,
                  email,
                  phone,
                  id
                })
              )
              setIsEditing(false)
            }}
          >
            <S.Icon src={iconSave} />
          </S.ListButton>
          <S.ListButton type="button" onClick={cancelEdit}>
            <S.Icon src={iconCancel} />
          </S.ListButton>
        </S.ActionBar>
      ) : (
        <S.ActionBar>
          <S.ListButton type="button" onClick={() => setIsEditing(true)}>
            <S.Icon src={iconEdit} />
          </S.ListButton>
          <S.ListButton
            type="button"
            onClick={() => dispatch(removeContact(id))}
          >
            <S.Icon src={iconDelete} />
          </S.ListButton>
        </S.ActionBar>
      )}
    </>
  )
}

export default ContactItem
