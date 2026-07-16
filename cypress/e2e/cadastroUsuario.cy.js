/// <reference types="cypress" />

import homePage from '../pages/home.page'
import { faker } from '@faker-js/faker';
import userData from '../fixtures/cadastroValidoDados.json'
import cadastroUsuarioPage from '../pages/cadastroUsuario.page';

describe('Cadastro de Usuario', () => {

    beforeEach(() => {
        homePage.acessarSite()
        homePage.acessarTelaCadastro()
        homePage.validarPaginaCadastro()

    })

    it('Deve realizar cadastro com sucesso', () => {

        const nome = faker.person.fullName()
        const email = faker.internet.email()

        cadastroUsuarioPage.preencherNome(nome)
        cadastroUsuarioPage.preencherEmail(email)
        cadastroUsuarioPage.preencherPassword(userData.password)
        cadastroUsuarioPage.clicarBotaoCadastrar()


        cadastroUsuarioPage.validarMensagemSucesso()
        cadastroUsuarioPage.validarMensagemBoasVindas(`Bem-vindo ${nome}`)

    })

    it('Deve validar campo nome obrigatório', () => {

        const email = faker.internet.email()

        cadastroUsuarioPage.preencherEmail(email)
        cadastroUsuarioPage.preencherPassword(userData.password)
        cadastroUsuarioPage.clicarBotaoCadastrar()

        cadastroUsuarioPage.validarMensagemNome()

    })

    it('Deve validar campo e-mail obrigatório', () => {

        const nome = faker.person.fullName()

        cadastroUsuarioPage.preencherNome(nome)
        cadastroUsuarioPage.preencherPassword(userData.password)
        cadastroUsuarioPage.clicarBotaoCadastrar()

        cadastroUsuarioPage.validarMensagemObrigatorioEmail()

    })

    it('Deve validar formato do e-mail', () => {

        const nome = faker.person.fullName()

        cadastroUsuarioPage.preencherNome(nome)
        cadastroUsuarioPage.preencherEmail('dawidlucasgmail.com')
        cadastroUsuarioPage.preencherPassword(userData.password)
        cadastroUsuarioPage.clicarBotaoCadastrar()

        cadastroUsuarioPage.validarMensagemFormatoEmail()

    })

    it('Deve validar campo senha obrigatório', () => {

        const nome = faker.person.fullName()
        const email = faker.internet.email()

        cadastroUsuarioPage.preencherNome(nome)
        cadastroUsuarioPage.preencherEmail(email)
        cadastroUsuarioPage.clicarBotaoCadastrar()

        cadastroUsuarioPage.validarMensagemObrigatorioSenha()

    })

    it('Deve validar tamanho mínimo da senha', () => {

        const nome = faker.person.fullName()
        const email = faker.internet.email()

        cadastroUsuarioPage.preencherNome(nome)
        cadastroUsuarioPage.preencherEmail(email)
        cadastroUsuarioPage.preencherPassword('12346')
        cadastroUsuarioPage.clicarBotaoCadastrar()

        cadastroUsuarioPage.validarMensagemSenhaMinima()

    })
})

