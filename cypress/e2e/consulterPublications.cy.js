describe('consulter publications', () => {
  it('checks if all publications from the api are displayed on index.html', () => {
    cy.request('http://localhost:3000/publications').then(response => {
      const publications = response.body

      cy.visit('http://localhost:5500/index.html')

      publications.forEach(p => {
        cy.get('.conteneur-publications').should('contain', p.titre)
      })
    })
  })
})