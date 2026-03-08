describe('creer une publication', () => {
  it('creates a publication and checks if the publication was added to the api by looking at index.html', () => {
    cy.visit('http://localhost:5500/creationPublication.html')

    cy.get('#titre').type('Test titre')
    cy.get('#auteur').type('Test auteur')
    cy.get('input[name="contenu[]"]').eq(0).type('Ligne 1')
    cy.get('input[name="contenu[]"]').eq(1).type('Ligne 2')
    cy.get('input[name="contenu[]"]').eq(2).type('Ligne 3')
    cy.get('input[name="contenu[]"]').eq(3).type('Ligne 4')

    cy.get('.btn-primary').click()

    cy.get('.ui-dialog-buttonset button').first().click()

    cy.url().should('include', 'index.html')

    cy.get('.conteneur-publications').should('contain', 'Test titre')

    cy.request('http://localhost:3000/publications')
      .then(response => {
        const publications = response.body
        const id = publications[publications.length - 1].id
        cy.request('DELETE', `http://localhost:3000/publications/${id}`)
      })
  })
})