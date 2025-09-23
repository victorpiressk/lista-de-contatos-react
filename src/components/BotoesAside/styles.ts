import { styled } from 'styled-components'
import userIconB from '../../icons/user.svg'
import userIconPlusB from '../../icons/user-plus.svg'
import setaIconB from '../../icons/chevron-right.svg'
import userIconC from '../../icons/userc.svg'
import userIconPlusC from '../../icons/user-plusc.svg'
import setaIconC from '../../icons/chevron-rightc.svg'

type Props = {
  ativo: boolean
}

export const LinksAside = styled.a<Props>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  border-radius: 8px;
  padding: 8px 12px;
  background-color: ${(props) => (props.ativo ? '#5932ea' : 'transparent')};
  color: ${(props) => (props.ativo ? '#fff' : '#9197b3')};
  font-size: 14px;
  text-decoration: none;
`

export const ContentLink = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`

export const userIcone = styled.img<Props>`
  content: url(${(props) => (props.ativo ? userIconB : userIconC)});
  width: 18px;
  height: 18px;
`
export const userIconePlus = styled.img<Props>`
  content: url(${(props) => (props.ativo ? userIconPlusB : userIconPlusC)});
  width: 18px;
  height: 18px;
`

export const chevronIcon = styled.img<Props>`
  content: url(${(props) => (props.ativo ? setaIconB : setaIconC)});
  width: 18px;
  height: 18px;
`
