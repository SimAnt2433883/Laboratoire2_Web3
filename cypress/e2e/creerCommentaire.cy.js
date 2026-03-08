describe('creer commentaire', () => {
  it('creates a comment and checks if it was added to the page', () => {
    cy.visit('http://localhost:5500/blogPost.html?id=4')

    cy.get('.comment-text').type('Test commentaire')
    cy.get('.comment-submit').click()

    cy.get('.commentaires').should('contain', 'Test commentaire')

    cy.request('http://localhost:3000/commentaires')
      .then(response => {
        const commentaires = response.body
        const id = commentaires[commentaires.length - 1].id
        cy.request('DELETE', `http://localhost:3000/commentaires/${id}`)
      })
  })
})