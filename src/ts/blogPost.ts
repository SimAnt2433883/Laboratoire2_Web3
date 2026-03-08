async function GetPublication(id: string) {
    await fetch(`http://localhost:3000/publications/${id}`)
        .then(response => response.json())
        .then(json => FillPublications(json))
}

function FillPublications(publication: Publication) {
    for (let i = 0; i < publication.contenu.length; ++i)
        $(`.contenu-${i + 1}`).text(publication.contenu[i])
    $(".titre").text(publication.titre)
}

function GetId() {
    const params = new URLSearchParams(window.location.search)
    return params.get("id") as string
}

async function GetComments(id: string) {
    await fetch(`http://localhost:3000/commentaires`)
        .then(response => response.json())
        .then(json => FillComments(json, id))
}

function FillComments(commentaires: Commentaire[], id: string) {
    commentaires.forEach(c => {
        if (c.publication == id) {
            let text: string = `
                <div class="container-fluid my-4">
                    <div class="row align-items-start">
                        <div class="col-3 col-md-2 col-lg-1">
                            <img src="https://i.pinimg.com/1200x/83/bc/8b/83bc8b88cf6bc4b4e04d153a418cde62.jpg"
                                class="img-fluid">
                        </div>
                        <div class="col-9 col-md-10 col-lg-11">
                            <p class="fs-6 mb-0">
                                ${c.contenu}
                            </p>
                        </div>
                    </div>
                </div>`
            $(`.commentaires`).append(text)
        }
    })
}


const id: string = GetId()

GetPublication(id)
GetComments(id)

$(".comment-submit").on("click", async function () {

    // jai trouvé aucun moyen de faire ca avec jquery
    const text = document.querySelector(".comment-text") as HTMLInputElement

    const commentaire: Commentaire = {
        publication: id,
        date: new Date(),
        contenu: text.value
    }

    await fetch('http://localhost:3000/commentaires', {
        method: 'POST',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(commentaire),
    })
})
