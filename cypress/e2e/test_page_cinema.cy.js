import selectors from '../fixtures/selectors.json';


it('login', () => {
  cy.visit('/')
  cy.contains('Администраторррская').should('be.visible')
  cy.contains(selectors.login.formTitle, 'Авторизация').should('be.visible')
  cy.get(selectors.login.email).should('be.visible')
})
