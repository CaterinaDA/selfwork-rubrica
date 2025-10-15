// Crea una rubrica contenente una lista di contatti e con le seguenti funzionalita':

//     Mostrare o nascondere la lista dei contatti
//     Popolare la tabella con i contatti presenti nell’array di partenza
//     Aggiungere un nuovo contatto
//     Eliminare un contatto in rubrica
//     Modificare un contatto presente in rubrica




// catturo gli elementi

// wrapper dei contatti
let contactsWrapper = document.querySelector('#contactsWrapper');

// input
let inputName = document.querySelector('#inputName');
let inputNumber = document.querySelector('#inputNumber');

// bottoni
let showBtn = document.querySelector('#showBtn');
let addBtn = document.querySelector('#addBtn');
let deleteBtn = document.querySelector('#deleteBtn');
let editBtn = document.querySelector('#editBtn');

// variabile d'appoggio
let check = false; // variabile di controllo per mostrare/nascondere i contatti


// dichiaro i dati 
const rubrica = {
    lista_contatti: [
        {nome: "Mario", numero: "11111111"},
        {nome: "Luigi", numero: "22222222"},
        {nome: "Peach", numero: "33333333"},
    ],
    
    // mostra o nascondi i contatti
    mostraContatti: function () {
        contactsWrapper.innerHTML = ''; 
        this.lista_contatti.forEach((contatto, i)=>{ 
            
            let div = document.createElement('div'); 
            div.classList.add('card-custom'); // aggiungo una classe per lo stile
            div.innerHTML = ` 
            <p>${contatto.nome}</p> 
            <p>${contatto.numero}</p>
            `;
            
            contactsWrapper.appendChild(div);
            
        });
    },

    // aggiungi un contatto
    aggiungiContatto: function (nuovoNome, nuovoNumero) {
        if (nuovoNome != '' && nuovoNumero != '') {
        this.lista_contatti.push({nome: nuovoNome, numero: nuovoNumero});
            this.mostraContatti();
            inputName.value = ''; 
            inputNumber.value = ''; 
            check = true; // imposto check a true per mantenere visibili i contatti
            showBtn.innerHTML = 'Nascondi contatti'; // cambio il testo del bottone

        }else{
            alert(`Scrivi sia il nome che il numero!`);
        }
        
    },

    // elimina un contatto
    eliminaContatto: function (nomeDaEliminare) {
        let indice = this.lista_contatti.findIndex(c => c.nome == nomeDaEliminare); // cerco l'indice del contatto da eliminare
        if(indice >= 0) { // se il contatto esiste
            this.lista_contatti.splice(indice, 1); // rimuovo il contatto
            this.mostraContatti();
            inputName.value = '';
            inputNumber.value = '';

        }else{
            alert(`Contatto non trovato!`);
        }
        
    },

    // modifica un contatto
    modificaContatto: function (nomeDaModificare, numeroDaModificare) {
        let contatto = this.lista_contatti.find(c => c.nome == nomeDaModificare); // cerco il contatto da modificare
        if (contatto) {
            contatto.numero = numeroDaModificare; 
            this.mostraContatti();
            inputName.value = '';
            inputNumber.value = '';
        }else{
            alert(`Contatto non trovato!`);
        };
            
    }
    
};


// bottone mostra/nascondi contatti
showBtn.addEventListener('click', ()=>{
    if (check == false) {
        rubrica.mostraContatti(); 
        check = true; 
        showBtn.innerHTML = 'Nascondi contatti'; 
    }else{ 
        contactsWrapper.innerHTML = ''; 
        check = false; 
        showBtn.innerHTML = 'Mostra contatti'; 
        
    };
});


// bottone aggiungi contatto
addBtn.addEventListener('click', ()=>{
    rubrica.aggiungiContatto(inputName.value, inputNumber.value);
});


// bottone elimina contatto
deleteBtn.addEventListener('click', ()=>{
    rubrica.eliminaContatto(inputName.value);
});


// bottone modifica contatto
editBtn.addEventListener('click', ()=>{
    rubrica.modificaContatto(inputName.value, inputNumber.value);
})







