describe('Test de redirection a la page de blog', () => {
  it('redirects to the blog page and checks if the redirection was successful', () => {
    cy.visit('index.html')
    cy.get('.row > :nth-child(3) > a')
    .click()
    cy.url().should('include', '/blogPost.html');
  })
})