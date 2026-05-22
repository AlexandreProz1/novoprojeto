let nomes = []

let editando = null

function renderizar(){

            let lista =
            document.querySelector("#lista")

            lista.innerHTML = ""

            // READ

            for(let i = 0; i < nomes.length; i++){

                lista.innerHTML += `
                
                <li>

                    ${nomes[i]}

                    <div class="acoes">

                        <button onclick="editar(${i})">
                            Editar
                        </button>

                        <button onclick="remover(${i})">
                            Excluir
                        </button>

                    </div>

                </li>

                `
            }

        }
function salvar(){

            let input =
            document.querySelector("#nome")

            let nome =
            input.value.trim()

            if(nome == ""){

                alert("Digite um nome!")

                return
            }

            // CREATE

            if(editando == null){

                nomes.push(nome)
                
            }else{

            //     // UPDATE

                nomes[editando] = nome

                editando = null

            }

            // Limpando input

            input.value = ""

            // Atualizando lista

            renderizar()

        }
         function editar(indice){

            document.querySelector("#nome").value =
            nomes[indice]

            editando = indice

        }