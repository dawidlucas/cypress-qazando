/// <reference types="cypress" />

class HomePage {

    acessarSite() {
        cy.visit('/')
    }

    acessarTelaCadastro() {
        cy.get('.fa-lock').click()
    }

    acessarTelaLogin() {
        cy.get('.fa-user')
            .click()
    }

    validarPaginaCadastro() {
        cy.contains('h3', 'Cadastro de usuário')
            .should('be.visible')
    }

    validarPaginaLogin() {
        cy.contains('h3', 'Login')
            .should('be.visible')
    }
}

export default new HomePage()