import styled from 'styled-components'
import { breakpoints, colors } from '../../globalStyles'
import userIconActive from '../../assets/icons/user.svg'
import userIconPlusActive from '../../assets/icons/user-plus.svg'
import chevronIconActive from '../../assets/icons/chevron-right.svg'
import userIconInactive from '../../assets/icons/userc.svg'
import userIconPlusInactive from '../../assets/icons/user-plusc.svg'
import chevronIconInactive from '../../assets/icons/chevron-rightc.svg'

export const Aside = styled.aside`
  padding: 16px;
  background-color: ${colors.white};
  height: 100vh;
  display: block;

  @media (max-width: ${breakpoints.tablet}) {
    height: auto;
    text-align: center;
  }
`

export const AsideTitle = styled.h1`
  font-size: 26px;
  margin-bottom: 16px;

  @media (max-width: ${breakpoints.tablet}) {
    margin-bottom: 0;
  }
`

export const ButtonContainer = styled.div`
  display: flex;
  flex-direction: column;
`

export const LinkContent = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`

export const UserIcon = styled.img<
  Omit<ButtonProps, 'type' | 'title' | 'children'>
>`
  content: url(${(props) =>
    props.active ? userIconActive : userIconInactive});
  width: 18px;
  height: 18px;
`

export const UserIconPlus = styled.img<
  Omit<ButtonProps, 'type' | 'title' | 'children'>
>`
  content: url(${(props) =>
    props.active ? userIconPlusActive : userIconPlusInactive});
  width: 18px;
  height: 18px;
`

export const ChevronIcon = styled.img<
  Omit<ButtonProps, 'type' | 'title' | 'children'>
>`
  content: url(${(props) =>
    props.active ? chevronIconActive : chevronIconInactive});
  width: 18px;
  height: 18px;
`
