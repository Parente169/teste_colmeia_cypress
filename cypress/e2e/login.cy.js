describe('Teste de Login - Colmeia QA', () => {
  it('Deve realizar login com sucesso', () => {
    
    cy.visit('https://teste-colmeia-qa.colmeia-corp.com/');

    cy.get('input[type="email"]').type('qa@test.com');

    
    cy.get('input[type="password"]').type('123456');

    cy.get('button[type="submit"]').click();

    cy.url().should('not.include', '/login'); 
  });
});