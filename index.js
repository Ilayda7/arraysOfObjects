
const fruits = [{name: "apple", color: "red", calories: 95},
                {name: "orange", color: "orange", calories: 45},
                {name: "banana", color: "yellow", calories: 105},
                {name: "coconut", color: "white", calories: 159},
                {name: "pinapple", color: "yellow", calories: 37}];

console.log(fruits[0].name);
console.log(fruits[0].calories);

fruits.push({name: "grapes", color: "purple", calories: 67});
fruits.splice(1, 2);

console.log(fruits);


fruits.forEach(fruits => console.log(fruits.name));

const fruitNames = fruits.map(fruits => fruits.name);
const fruitColors = fruits.map(fruits => fruits.color);

console.log(fruitNames);
console.log(fruitColors);

const yellowFruits = fruits.filter(fruit => fruit.color === "yellow");
const lowCalFruits = fruits.filter(fruit => fruit.calories < 100);
const highCalFruits = fruits.filter(fruit => fruit.calories > 100);

console.log(yellowFruits);
console.log(lowCalFruits);
console.log(highCalFruits);


const maxFruit = fruits.reduce((max, fruit) => 
                                fruit.calories > max.calories ?
                                fruit : max);
const minFruit = fruits.reduce((min, fruit) => 
                                fruit.calories < min.calories ?
                                fruit : min);

console.log(maxFruit);
console.log(minFruit);