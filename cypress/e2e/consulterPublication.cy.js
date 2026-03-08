describe('afficher publication', () => {
  it('checks if the publication from the api is displayed on blogPost.html', () => {
    cy.request('http://localhost:3000/publications/4').then(response => {
      const publication = response.body

      cy.visit('http://localhost:5500/blogPost.html?id=4')

      cy.get('h2.lora').first().should('contain', publication.titre)

      publication.contenu.forEach((_, index) => {
        cy.get(`.contenu-${index + 1}`).should('contain', publication.contenu[index])
      })
    })
  })
})