import { Link } from 'react-router-dom'
import { styled } from 'styled-components'
import { colors } from '../../globalStyles'

export const ButtonContainer = styled.button<ButtonProps>`
  border: none;
  border-radius: 8px;
  padding: 8px;
  background-color: ${(props) =>
    props.active ? `${colors.purple}` : 'transparent'};
  color: ${(props) => (props.active ? `${colors.white}` : `${colors.gray}`)};
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

export const ButtonLink = styled(Link)<ButtonProps>`
  border: none;
  border-radius: 8px;
  padding: 8px;
  background-color: ${(props) =>
    props.active ? `${colors.purple}` : 'transparent'};
  color: ${(props) => (props.active ? `${colors.white}` : `${colors.gray}`)};
  font-size: 16px;
  font-weight: bold;
  display: flex;
  justify-content: space-between;
  align-items: center;
`
