$(".btn-primary").on("click", function () {
    $("#dialog").dialog({
        modal: true,
        buttons: {
            "Confirmer": function () {
                $(this).dialog("close")
                const titre = document.querySelector("#titre") as HTMLInputElement
                const auteur = document.querySelector("#auteur") as HTMLInputElement
                const contenu = Array.from(document.querySelectorAll("input[name='contenu[]']")) as HTMLInputElement[]
                const publication: Publication = {
                    titre: titre.value,
                    auteur: auteur.value,
                    date: new Date(),
                    contenu: contenu.map(e => e.value)
                }
                fetch('http://localhost:3000/publications', {
                    method: 'POST',
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(publication),
                })
                .then(() => window.location.href = "../index.html")
            },
            "Annuler": function () {
                $(this).dialog("close")
            }
        }
    })
})