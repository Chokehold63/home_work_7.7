import selectors from '../fixtures/selectors.json';

it('booking', () => {
    cy.visit('/');
    cy.login('valid');
    cy.contains(selectors.booking.adminHallTitle, /Зал 10/i)
        .should('be.visible')
        .invoke('text')
        .then((hallName) => {
            cy.log(hallName.trim());
            cy.visit('http://qamid.tmweb.ru/client/index.php');
            cy.contains(selectors.booking.clientHallTitle, hallName.trim()).should('be.visible');
            cy.contains(selectors.booking.movieCard, 'Need for Speed: Жажда скорости (2014)')
                .contains(selectors.booking.clientHallTitle, hallName.trim())
                .closest(selectors.booking.clientHall)
                .contains(selectors.booking.showtimeLink, '15:30')
                .click();
            cy.contains(selectors.booking.seatMapHallTitle, hallName.trim()).should('be.visible');
            cy.get(selectors.booking.standardSeats)
                .not(selectors.booking.takenSeat)
                .first()
                .click();
            cy.get(selectors.booking.selectedSeats).should('have.length', 1); 
            cy.contains(selectors.booking.reserveButton, 'Забронировать').click();
            cy.contains(/вы выбрали билеты/i).should('be.visible');
            cy.contains(`В зале: ${hallName.trim()}`).should('be.visible');
    });
})