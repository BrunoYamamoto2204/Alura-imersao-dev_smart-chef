lucide.createIcons();

let listaIngredientes = []
let listaReceitas = []
let listaReceitasOriginal  = []

exibirReceitas()

function exibirTags() {
    const listaTags = document.querySelector('.ingredientList');
    listaTags.innerHTML = "";

    listaIngredientes.forEach(i => {
        listaTags.innerHTML += `
            <span class="tag">
                ${i} <button onClick="excluirIngrediente('${i}')">×</button>
            </span>
        `
    })
}

function adicionarIngrdiente() {
    const inputValue = document.querySelector("#ingredientInput")
    const input = inputValue.value

    if (input) {
        const repetido = listaIngredientes.find(i => (
            i.toLocaleLowerCase() === input.toLocaleLowerCase()
        ))

        if (repetido) {
            alert("Ingrediente já adiocionado")
            return
        }

        listaIngredientes.push(input)
        exibirTags()
        inputValue.value = ""
    }
}

function excluirIngrediente(ingrediente) {
    listaIngredientes = listaIngredientes.filter(i => i !== ingrediente)
    exibirTags()
}

function fecharReceita(){
    document.querySelector(".completeRevenue").style.display = "none"
    document.querySelector(".overlay").style.display = "none";
}

function exibirReceita(nomeReceita) {
    const divReceita = document.querySelector(".completeRevenue")
    divReceita.innerHTML = ""

    const receita = listaReceitas.find(r => (
        r.titulo === nomeReceita
    ))

    const liIngredientes = receita.ingredientes.map(i => `<li>${i}</li>`).join("");
    const liPreparo = receita.modoPreparo.map(p => `<li>${p}</li>`).join("");


    divReceita.innerHTML += `
        <div class="revenueHeaderDiv">
            <h3>${receita.emoji} ${receita.titulo}</h3>
            <p onClick="fecharReceita()">✖</p>
        </div>
        <div class="completeRevenueInfo">   
            <p><span>⌛ Tempo: </span> ${receita.tempo} min</p>
            <p><span>👩‍🍳 Dificuldade: </span> ${receita.dificuldade} </p>
            <p><span>🍽️ Porções: </span> ${receita.porcoes} </p>
            <p><span>🔥 Calorias: </span>~ ${receita.calorias} kcal </p>
        </div>

        <h4>📝 Ingredientes</h4>
        <hr>
        <ul>${liIngredientes}</ul>

        <h4>👩‍🍳 Modo de Preparo</h4>
        <hr>
        <ol>${liPreparo}</ol>
        <p class="descricao">${receita.descricao}</p>
    `

    divReceita.style.display = "block"
    document.querySelector(".overlay").style.display = "block";
}

async function carregarReceitas() {
    const receitasData = await fetch("receitas.json")
    listaReceitasOriginal  = await receitasData.json()
    listaReceitas = listaReceitasOriginal

    listaReceitas = listaReceitas.sort((a, b) => 
        a.tempo - b.tempo
    )
    exibirReceitas()
}

async function exibirReceitas() {
    const divReceitas = document.querySelector(".cards")
    divReceitas.innerHTML = ""

    listaReceitas.forEach(r => {
        const ingredientes = r.ingredientes.slice(0,3)
        const ingredientesString = ingredientes.join(", ")
        const porcaoString = r.porcoes === 1 ? `1 porção` : `${r.porcoes} porções`

        divReceitas.innerHTML += `
            <div class="card" onClick="exibirReceita('${r.titulo}')">
                <div class="image">
                    <p>${r.emoji}</p>
                </div>
                <div class="info">
                    <h2>${r.titulo}</h2>
                    <p class="timeTag">⏳ ${r.tempo} minutos</p>
                    <p>🥘 ${ingredientesString}...</p>
                    <div class="cardTags">
                        <span>${r.dificuldade}</span>
                        <span>${r.tipo}</span>
                        <span>${porcaoString} </span>
                    </div>
                </div>
            </div>
        `
    })

    // listaReceitas = receitas
}

function handleClickBuscar() {
    const inputName = document.querySelector("#procurarReceita").value
    const inputMaxTime = document.querySelector("#max-time").value 
    const inputDificulty = document.querySelector("#dificulty").value 
    const inputType = document.querySelector("#type").value 

    listaReceitas = listaReceitasOriginal

    // Nome
    listaReceitas = listaReceitas.filter(receita => (
        receita.titulo.toLocaleLowerCase().includes(inputName)
    ))

    // Tempo
    if (inputMaxTime !== "Todos") {
        switch(inputMaxTime){
            case "15":
                listaReceitas = listaReceitas.filter(r => (r.tempo <= 15))
                break

            case "30":
                listaReceitas = listaReceitas.filter(r => (r.tempo <= 30))
                break

            case "45":
                listaReceitas = listaReceitas.filter(r => (r.tempo <= 45))
                break

            case "60":
                listaReceitas = listaReceitas.filter(r => (r.tempo <= 60))
                break
        }
    }

    // Dificuldade
    if (inputDificulty !== "Todos") {
        switch(inputDificulty){
            case "Fácil":
                listaReceitas = listaReceitas.filter(d => (d.dificuldade === "Fácil"))
                break

            case "Média":
                listaReceitas = listaReceitas.filter(d => (d.dificuldade === "Média"))
                break 

            case "Difícil":
                listaReceitas = listaReceitas.filter(d => (d.dificuldade === "Difícil"))
                break
        }
    }

    // Tipo 
    if (inputType !== "Todos") {
        switch(inputType){
            case "Café da manhã":
                listaReceitas = listaReceitas.filter(t => (t.tipo === "Café da manhã"))
                break

            case "Almoço":
                listaReceitas = listaReceitas.filter(t => (t.tipo === "Almoço"))
                break 

            case "Jantar":
                listaReceitas = listaReceitas.filter(t => (t.tipo === "Jantar"))
                break

            case "Lanche":
                listaReceitas = listaReceitas.filter(t => (t.tipo === "Lanche"))
                break

            case "Sobremesa":
                listaReceitas = listaReceitas.filter(t => (t.tipo === "Sobremesa"))
                break
        }
    }

    exibirReceitas()
}

carregarReceitas()
