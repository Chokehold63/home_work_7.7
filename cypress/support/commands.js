// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) 
import selectors from '../fixtures/selectors.json';

Cypress.Commands.add('login', (scenario) => {
    cy.fixture('example').then((users) => {
        const user = users[scenario];
        cy.get(selectors.login.email).type(user.email);
        if (scenario === 'valid') {
            cy.env(['adminPassword'], { log: false }).then(({ adminPassword }) => {
                cy.get(selectors.login.password).type(adminPassword, { log: false });
            });
        } else {
            cy.get(selectors.login.password).type(user.password, { log: false });
        }
        });
    cy.get(selectors.login.submit).click();
});
