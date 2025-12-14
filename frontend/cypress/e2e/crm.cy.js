describe('Mini-CRM – 100 clients', () => {
    beforeEach(() => {
        cy.visit('/');
        cy.get('input[placeholder="Nom d\'utilisateur"]').type('admin');
        cy.get('input[placeholder="Mot de passe"]').type('admin');
        cy.contains('button', 'Se connecter').click();
        cy.contains('Créer le client', { timeout: 8000 }).should('be.visible');
    });

    it('Crée 100 clients automatiquement', () => {
        Cypress._.times(100, (i) => {
            cy.get('input[placeholder="Nom complet"]').type(`Client ${i + 1}`);
            cy.get('input[type="email"]').type(`client${i + 1}@test.com`);
            cy.get('input[placeholder="Téléphone"]').type(`06${String(i + 1).padStart(8, '0')}`);
            cy.get('form select').select(i % 2 ? 'actif' : 'prospect');
            cy.contains('button', 'Créer le client').click();

            // attente légère pour que le DOM se mette à jour
            cy.contains(`client${i + 1}@test.com`, { timeout: 6000 }).should('be.visible');

            // optionnel : remettre le formulaire à zéro (déjà fait par ton onSuccess)
        });
    });
});