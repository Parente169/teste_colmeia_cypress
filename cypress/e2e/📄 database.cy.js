describe('Funcionalidade: Gerenciar Bancos de Dados', () => {

  beforeEach(() => {
    cy.visit('https://teste-colmeia-qa.colmeia-corp.com/');
    cy.get('input[type="email"]').type('qa@test.com');
    cy.get('input[type="password"]').type('123456');
    cy.get('button[type="submit"]').click();
    
    cy.contains('Bancos de dados', { timeout: 10000 }).should('be.visible').click();
  });

  it('Deve criar um banco de dados para teste', () => {
    cy.contains('button', 'Criar').click();
    cy.get('input').first().type('Banco de Teste Gemini'); 
    cy.contains('button', 'Salvar').click();
    cy.contains('Banco de Teste Gemini').should('be.visible');
  });

  it('Não deve permitir criar banco sem preencher o nome', () => {
    cy.contains('button', 'Criar').click();
    cy.contains('button', 'Salvar').click();
    

    cy.contains('Campo obrigatório').should('be.visible'); 
  });

  it('Deve cancelar a criação ao clicar em cancelar', () => {
    cy.contains('button', 'Criar').click();
    cy.get('input').first().type('Banco Cancelado');
    cy.contains('button', 'Cancelar').click();
    cy.contains('Banco Cancelado').should('not.exist');
  });

  it('Deve criar 5 bancos de dados com nomes aleatórios', () => {
    const nomesBase = ['Producao', 'Teste', 'Homolog', 'Backup', 'Dev'];

    for (let i = 0; i < 5; i++) {
      const nomeAleatorio = `${nomesBase[i]}_${Math.floor(Math.random() * 1000)}`;
      cy.contains('button', 'Criar').click();
      cy.get('input').first().clear().type(nomeAleatorio);
      cy.contains('button', 'Salvar').click();
      cy.contains(nomeAleatorio).should('be.visible');
      cy.log(`Banco criado: ${nomeAleatorio}`);
    }
  });

  it('Deve deletar um banco de dados existente', () => {
    const bancoParaDeletar = 'Banco de Teste Gemini';
    
   
    cy.contains('td', bancoParaDeletar)
      .closest('tr') 
      .find('button') 
      .click();

    cy.contains('button', 'Confirmar').click();
    cy.contains(bancoParaDeletar).should('not.exist');
  });

});