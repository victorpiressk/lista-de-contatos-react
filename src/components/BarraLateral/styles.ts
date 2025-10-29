import styled from 'styled-components'
import { breakpoints, colors } from '../../globalStyles'
import userIconB from '../../assets/icons/user.svg'
import userIconPlusB from '../../assets/icons/user-plus.svg'
import setaIconB from '../../assets/icons/chevron-right.svg'
import userIconC from '../../assets/icons/userc.svg'
import userIconPlusC from '../../assets/icons/user-plusc.svg'
import setaIconC from '../../assets/icons/chevron-rightc.svg'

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

export const TituloAside = styled.h1`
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

export const ContentLink = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`

export const userIcone = styled.img<
  Omit<ButtonProps, 'type' | 'title' | 'children'>
>`
  content: url(${(props) => (props.active ? userIconB : userIconC)});
  width: 18px;
  height: 18px;
`
export const userIconePlus = styled.img<
  Omit<ButtonProps, 'type' | 'title' | 'children'>
>`
  content: url(${(props) => (props.active ? userIconPlusB : userIconPlusC)});
  width: 18px;
  height: 18px;
`

export const chevronIcon = styled.img<
  Omit<ButtonProps, 'type' | 'title' | 'children'>
>`
  content: url(${(props) => (props.active ? setaIconB : setaIconC)});
  width: 18px;
  height: 18px;
`
