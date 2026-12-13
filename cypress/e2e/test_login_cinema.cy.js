import selectors from '../fixtures/selectors.json';

it('happy path', () => {
    cy.visit('/');
    cy.login('valid');
    cy.contains(selectors.login.successTitle, /управление залами/i).should('be.visible');
})

it('sad path', () => {
    cy.visit('/');
    cy.login('invalid');
    cy.contains('Ошибка авторизации!').should('be.visible');
})