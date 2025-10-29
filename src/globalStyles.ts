import styled, { createGlobalStyle } from 'styled-components'

export const colors = {
  white: '#fff',
  white2: '#fafbff',
  gray: '#9197b3',
  purple: '#5932ea',
  green: '#d3ffe7'
}

export const breakpoints = {
  desktop: '1024px',
  tablet: '768px',
  mobile: '640px'
}

const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: "Poppins", sans-serif;
    list-style: none;
    text-decoration: none;
  }
`

export const Container = styled.div`
  display: grid;
  grid-template-columns: 260px auto;

  @media (max-width: ${breakpoints.tablet}) {
    display: block;
  }
`

export const MainContainer = styled.main`
  padding: 0 40px;
  height: 100vh;
  background-color: ${colors.white2};

  @media (max-width: ${breakpoints.tablet}) {
    padding: 16px;
  }
`

export const MainLayout = styled.div`
  display: block;
  margin: 40px 72px;
  padding: 32px 48px;
  background-color: ${colors.white};
  border-radius: 32px;
  border-bottom: 1px solid ${colors.gray};

  @media (max-width: ${breakpoints.tablet}) {
    margin: 0;
    padding: 24px;
  }
`

export const LayoutImg = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: ${colors.green};
  height: 64px;
  width: 64px;
  margin-right: 8px;
  border-radius: 50%;
`

export default EstiloGlobal
