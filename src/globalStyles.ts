import styled, { createGlobalStyle } from 'styled-components'

const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: "Poppins", sans-serif;
    list-style: none;
  }
`

export const Container = styled.div`
  display: grid;
  grid-template-columns: 304px auto;
`

export const MainContainer = styled.main`
  padding: 0 40px;
  height: 100vh;
  background-color: #fafbff;
`

export const MainLayout = styled.div`
  display: block;
  margin: 40px 72px;
  padding: 32px 48px;
  background-color: #fff;
  border-radius: 32px;
  border-bottom: 1px solid #e7e7e7;
`

export const LayoutImg = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #d3ffe7;
  height: 64px;
  width: 64px;
  margin-right: 8px;
  border-radius: 50%;
`

export default EstiloGlobal
