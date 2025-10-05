describe('template spec', () => {

   const SHORTS_BUTTON_SELECTOR = '#navigation-button-down > .ytd-shorts > yt-button-shape > .yt-spec-button-shape-next > .yt-spec-touch-feedback-shape > .yt-spec-touch-feedback-shape__fill';

  it('Test YT Shorts', () => {
    cy.visit('https://www.youtube.com')
    cy.get('[name="search_query"]').type('Videos de gatos')
    cy.get('.ytSearchboxComponentSearchButton').click()
    cy.get('[aria-label="Shorts"] > #endpoint').click()
    cy.wait(5000)
    cy.get('.ytd-shorts > yt-button-shape > .yt-spec-button-shape-next > .yt-spec-touch-feedback-shape > .yt-spec-touch-feedback-shape__fill').click()
    cy.wait(5000)

    cy.scrollShortsDown(SHORTS_BUTTON_SELECTOR);
    
    //next short
    //cy.get('#navigation-button-down > .ytd-shorts > yt-button-shape > .yt-spec-button-shape-next > .yt-spec-touch-feedback-shape > .yt-spec-touch-feedback-shape__fill').click()
    
    //like button
    //cy.get('#like-button > yt-button-shape > .yt-spec-button-shape-with-label > .yt-spec-button-shape-next > .yt-spec-touch-feedback-shape > .yt-spec-touch-feedback-shape__fill').click()
    
    

  })

/**
 * Clica repetidamente em um seletor específico (o botão de rolar do YouTube Shorts)
 * com uma pausa de 5 segundos entre os cliques. O loop para quando o botão desaparece.
 * * @param {string} selector - O seletor do botão que deve ser clicado.
 */
Cypress.Commands.add('scrollShortsDown', (selector) => {
  // Use cy.get('body') para inspecionar o DOM de forma segura
  cy.get('body').then(($body) => {
    
    // O seletor fornecido para o botão de rolagem
    const buttonSelector = selector; 

    // 1. Verifica se o botão AINDA existe no DOM
    if ($body.find(buttonSelector).length) {
      
      cy.log(`Botão de rolagem encontrado. Clicando e esperando 5 segundos...`);
      
      // 2. Clique no botão, forçando o clique (útil em elementos complexos como o do YouTube)
      cy.get(buttonSelector).click({ force: true }); 
      
      // 3. Adiciona a pausa de 5 segundos (5000 milissegundos)
      cy.wait(5000); 

      // 4. Chama a si mesmo novamente para a próxima repetição (recursão)
      cy.then(() => {
        // Passa o seletor novamente para a próxima chamada
        cy.scrollShortsDown(selector); 
      });
      
    } else {
      // Condição de parada: O botão não existe mais (fim da página, erro, etc.).
      cy.log(`Botão de rolagem não encontrado. O laço de repetição parou.`);
    }
  });
});
})
