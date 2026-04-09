//JSON--> JavaScript Object Notation

// object literal
let person = {
    name: "John",
    age: 30,
    grades: [10, 9, 6],
    lastname: "Murillo"
};

// JSON
let personJSON = `{
    "name": "David",
    "age": 35,
    "grades": [10, 9, 6],
    "lastname": "Murillo"
}`;

console.log("This is a JS object: ", person);
console.log("This is a JSON", personJSON);

// Acces to the name of the JS object
console.log("person.name");

// Acces to the name of the JSON object
console.log(personJSON.name); 

// Conver JSON to JS object
let newPerson = JSON.parse(personJSON);
console.log(newPerson.name);

// Convert JS object --> JSON  --> stringfy
let pet = {
    name: "Fido",
    age: 4,
    breed : "Labrador"
    gender : "Male"
};

let pet
