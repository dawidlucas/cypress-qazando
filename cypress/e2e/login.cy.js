/// <reference types="cypress" />

import homePage from '../pages/home.page'
import userData from '../fixtures/cadastroValidoDados.json'
import loginPage from '../pages/login.page'

describe('Login', () => {

    beforeEach(() => {

        homePage.acessarSite()
        homePage.acessarTelaLogin()
        homePage.validarPaginaLogin()
    })

    it('Deve logar com sucesso', () => {

        loginPage.preencherEmail(userData.email)
        loginPage.preencherPassword(userData.password)
        loginPage.clicarBotaoLogin()

        loginPage.validarLoginRealizado()
        loginPage.validarMensagemBoasVindas(userData.email)

    })

    it('Deve validar campo email obrigatorio', () => {

        loginPage.preencherPassword(userData.password)
        loginPage.clicarBotaoLogin()

        loginPage.validarMensagemEmailObrigatorio()

    })

    it('Deve validar formato do email', () => {

        loginPage.preencherEmail('gabidiane@.com')
        loginPage.preencherPassword(userData.password)
        loginPage.clicarBotaoLogin()

        loginPage.validarMensagemEmailInvalido()
    })

    it('Deve validar campo senha obrigatorio', () => {

        loginPage.preencherEmail(userData.email)
        loginPage.clicarBotaoLogin()

        loginPage.validarMensagemSenhaObrigatoria()
    })

    it('Deve validar tamanho mínimo da senha', () => {

        loginPage.preencherEmail(userData.email)
        loginPage.preencherPassword('12345')
        loginPage.clicarBotaoLogin()

        loginPage.validarMensagemSenhaObrigatoria()
    })
})

