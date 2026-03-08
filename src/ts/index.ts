interface Publication {
    id?: string
    titre: string
    auteur: string
    date: Date
    contenu: string[]
}

interface Commentaire {
    publication: string
    date: Date
    contenu: string
}

async function GetPublications(){
    await fetch('http://localhost:3000/publications')
        .then(response => response.json())
        .then(json => json.forEach((e: Publication) => CreerCard(e)))
}

function CreerCard(publication: Publication){
    const conteneur : Element = document.querySelector(".conteneur-publications")
    conteneur.innerHTML += `<div class="col-12 col-md-4">` +
                               `<a href="blogPost.html?id=${publication.id}">` +
                                   `<div class="card border-dark rounded">` +
                                       `<img src="https://www.citypng.com/public/uploads/preview/hd-starbucks-blue-circle-woman-logo-png-70175169477861207dgea2d6k.png"` +
                                           `class="card-img-top" alt="${publication.titre}">` +
                                       `<div class="card-body">` +
                                           `<h3 class="card-title bg-dark text-white p-3 lora">${publication.titre}</h3>` +
                                           `<p class="card-text fs-5">${publication.contenu[0]}</p>` +
                                       `</div>` +
                                   `</div>` +
                               `</a>` +
                           `</div>`
}

GetPublications()