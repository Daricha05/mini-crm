describe('Mini-CRM E2E', () => {
    it('Ajoute un client et vérifie son affichage', () => {
        cy.visit('/');
        cy.get('input[placeholder="Nom"]').type('Test Client');
        cy.get('input[type="email"]').type('test@example.com');
        cy.get('input[placeholder="Téléphone"]').type('0612345678');
        cy.get('select').select('actif');
        cy.contains('button', 'Ajouter').click();
        cy.contains('test@example.com').should('be.visible');
    });
});