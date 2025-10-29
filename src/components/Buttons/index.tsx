import * as S from './styles'

const Buttons = ({
  type,
  title,
  to,
  onClick,
  children,
  active
}: ButtonProps) => {
  if (type === 'button' || type === 'submit') {
    return (
      <S.ButtonContainer
        type={type}
        onClick={onClick}
        title={title}
        active={active}
      >
        {children}
      </S.ButtonContainer>
    )
  }
  return (
    <S.ButtonLink type={type} to={to as string} title={title} active={active}>
      {children}
    </S.ButtonLink>
  )
}

export default Buttons
