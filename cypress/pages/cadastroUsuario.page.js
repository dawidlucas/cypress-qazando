/// <reference types="cypress" />


class CadastroUsuario {

    preencherNome(nome) {
        cy.get('#user').type(nome)
    }

    preencherEmail(email) {
        cy.get('#email').type(email)
    }

    preencherPassword(password) {
        cy.get('#password').type(password)
    }

    clicarBotaoCadastrar() {
        cy.get('#btnRegister').click()
    }

    validarMensagemSucesso() {
        cy.get('#swal2-title')
            .should('be.visible')
            .should('have.text', 'Cadastro realizado!')
    }

    validarMensagemBoasVindas(mensagem) {
        cy.get('#swal2-html-container')
            .should('be.visible')
            .should('have.text', mensagem)

    }

    validarMensagemNome() {
        cy.contains('span', 'O campo nome deve ser prenchido')
            .should('be.visible')

    }

    validarMensagemObrigatorioEmail() {
        cy.contains('span', 'O campo e-mail deve ser prenchido corretamente')
            .should('be.visible')

    }

    validarMensagemFormatoEmail() {
        cy.contains('span', 'O campo e-mail deve ser prenchido corretamente')
            .should('be.visible')

    }

    validarMensagemObrigatorioSenha() {
        cy.contains('span', 'O campo senha deve ter pelo menos 6 dígitos')
            .should('be.visible')

    }

    validarMensagemSenhaMinima() {
        cy.contains('span', 'O campo senha deve ter pelo menos 6 dígitos')
            .should('be.visible')
    }
}

export default new CadastroUsuario()