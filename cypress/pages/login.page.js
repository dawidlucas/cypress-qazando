class LoginPage {

    preencherEmail(email) {

        cy.get('#user')
            .type(email)

    }

    preencherPassword(Password) {

        cy.get('#password')
            .type(Password)

    }

    clicarBotaoLogin() {

        cy.get('#btnLogin')
            .click()

    }

    validarLoginRealizado() {

        cy.get('#swal2-title')
            .should('be.visible')
            .and('have.text', 'Login realizado')
    }

    validarMensagemBoasVindas(email) {

        cy.contains('div', `Olá, ${email}`)
            .should('be.visible')
            .and('contain.text', `Olá, ${email}`)
    }

    validarMensagemEmailObrigatorio() {

        cy.get('.invalid_input')
            .should('be.visible')
            .and('contain.text', 'E-mail inválido.')

    }

    validarMensagemEmailInvalido() {

        cy.get('.invalid_input')
            .should('be.visible')
            .and('contain.text', 'E-mail inválido.')

    }

    validarMensagemSenhaObrigatoria() {

        cy.get('.invalid_input')
            .should('be.visible')
            .and('contain.text', 'Senha inválida.')
    }

    validarMensagemSenhaMinima() {

        cy.get('.invalid_input')
            .should('be.visible')
            .and('contain.text', 'Senha inválida.')

    }
}


export default new LoginPage()