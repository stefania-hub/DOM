///trovare un elemento nel DOM


///get element by ID
const divOne = document.getElementById("div1");
console.log(divOne);

//
const pCollection = document.getElementsByClassName("pippo");
console.log(pCollection);
//
const divCollection = document.getElementById("div1");
console.log(divCollection);

//
const tagCollection = document.getElementsByClassName("pippo");
console.log(tagCollection);

//

const firstP = document.querySelector('p');
console.log(firstP);


////LEGGERE IL CONTENUTO DEGLI ELEMENTI
console.log(divOne.innerText);
console.log(divOne.textContent);
console.log(divOne.innerHTML);
console.log(divOne.outerHTML);
console.log(divOne.children);

///SCRIVERE IL CONTENUTO 
//CREO UN P
const newP = document.createElement('p');
divOne.appendChild(newP);
const node = document.createTextNode('quarto');
//INNER HTML

newP.innerHTML = "quarto paragrafo"
newP.innerHTML = "<strong>quarto paragrafo</strong>"




const student1 = { name: 'alexander', surname: 'macias', age: 26, gender: 'male' };
const student2 = { name: 'evelyn', surname: 'medyna', age: undefined, gender: 'female' };



//APPEND
const emptyDiv = document.getElementById('empty-div');
const cardDiv = document.createElement('div');
emptyDiv.appendChild(cardDiv);



const nameP = document.createElement('p');
const nameNode = document.createTextNode('nome: ' + student1.name);
cardDiv.id = 'first-card';
nameP.appendChild(nameNode);
cardDiv.appendChild(nameP);


const surnameP = document.createElement('p');
const surnameNode = document.createTextNode('nome: ' + student1.surname);
surnameP.appendChild(surnameNode);
cardDiv.appendChild(surnameP);


const ageP = document.createElement('p');
ageP.appendChild(document.createTextNode('età: ' + student1.age));
cardDiv.appendChild(ageP);


const genderP = document.createElement('p');
genderP.appendChild(document.createTextNode('gender: ' + student1.gender));
cardDiv.appendChild(genderP);


const htmlString = `
 <div class="card">
    <p>nome: ${student2.name}</p>
    <p>cognome ${student2.surname}</p>
    <p>età: ${student2.age}</p>
    <p>genere: ${student2.gender}</p>
 </div>`


console.log(htmlString);
console.log(emptyDiv.innerHTML);

//  emptyDiv.innerHTML = emptyDiv.innerHTML + htmlString;
emptyDiv.innerHTML += htmlString;




/// AGGIUNGERE CLASSI
const card = document.getElementById('first-card');
// card.className= 'card';
card.classList.add('card');


//////////////////////////////////////////////////////////


const fruits = [
    { name: "banana", origin: "ecuador", weight: 100 },
    { name: "mela", origin: "italia", weight: 200 },
    { name: "mango", origin: "venezuela", weight: 50 },
    { name: "avocado", origin: "perù", weight: 10 },
    { name: "papaya", origin: "guatemala", weight: 70 },
]

const container = document.getElementById('fruit-container');

// for (const fruit of fruits) {

//     const fruitHtml = `<div class="card">
//     <p>nome: ${fruit.name}</p>
//     <p>origin: ${fruit.origin}</p>
//     <p>peso: ${fruit.weight} kg</p>
// </div>`

// container.innerHTML += fruitHtml;

// }

for (const fruit of fruits) {


    const cardFruit = document.createElement('div');
    container.appendChild(cardFruit);

    const nameFruit = document.createElement('p');
    const nameNodeFruit = document.createTextNode('nome: ' + fruit.name);
    cardFruit.classList.add('card');
    nameFruit.appendChild(nameNodeFruit);
    cardFruit.appendChild(nameFruit);



    const originFruit = document.createElement('p');
    const originNodeFruit = document.createTextNode('origine: ' + fruit.origin);

    originFruit.appendChild(originNodeFruit);
    cardFruit.appendChild(originFruit);


    const weightFruit = document.createElement('p');
    const weightNodeFruit = document.createTextNode('peso: ' + fruit.weight);

    weightFruit.appendChild(weightNodeFruit);
    cardFruit.appendChild(weightFruit);



}




