// Arrow Function and Array Methods in JavaScript
const numbers = [1, 2, 3, 4, 5];
// 1. .mao() method and Arrow Function
const numbersMultiplied = numbers.map(num => num * num)
console.log(numbersMultiplied)

// 2. .filter() method and arrow Functions
const filternumbers = numbers.filter(num => num > 2)
console.log(filternumbers)

// 3. .forEach() method and Arrow Functions
numbers.forEach(numbers => console.log(numbers))

// 4. .find() method and Arrow Function
const number = [1, 2, 3, 4, 5, 6];
const found = numbers.find(num => num % 3 == 0)
console.log(found)

// 5. Chaining Methods
const result = numbers
    .filter(num => num > 2)
    .map(num => num * num);
console.log(result)

// Advanced array Methods and Arrow Function in JavaScript
const books = [
  { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', ratings: 5 },
  { title: 'To Kill a Mockingbird', author: 'Harper Lee', ratings: 4.5 },
  { title: '1984', author: 'George Orwell', ratings: 4.7 },
  { title: 'The Catcher in the Rye', author: 'J.D. Salinger', ratings: 4 },
  { title: 'Moby-Dick', author: 'Herman Melville', ratings: 3.5 },
];

// 1. .filter() and Arrow Functions
const highRatedBooks = books.filter(book => book.ratings > 4);
console.log(highRatedBooks)

// 2. .map() method and Arrow Functions
const bookTitles = books.map(book => book.title);
console.log(bookTitles)

// 3. .find() methodand Arrow Functions
const findBook = books.find(book => book.title === '1984');
console.log(findBook)

// 4. .sort() method and Arrow Functions
const sortedBooks = [...books].sort((a, b) => b.ratings - a.ratings);
console.log(sortedBooks)

//5. Chaining Methods
const highestRatedBook = books
    .sort((a, b) => b.ratings - a.ratings)
    .map(book => book.title)[0];
console.log(highestRatedBook)

// Destructuring Assignment and Spread Operator 1
// 1. Destructuring Assignment
const student = {
    id: 101,
    name: "John Doe",
    courses: ["JavaScript", "HTML", "CSS"],
    parents: {
        father: "Mr. Doe",
        mother: "Mrs. Doe"
    }
};

// Destructuring student object
const { id, name, courses } = student;

// Destructuring parents object
const { father, mother } = student.parents;
console.log(id);      
console.log(name);    
console.log(father);  

// 2. Spread Operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Combine two arrays
const arr3 = [...arr1, ...arr2];

// Copy arr1
const arr4 = [...arr1];
console.log(arr3);
console.log(arr4);

// 3. DEstructuring and Spread Together
const num = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// Destructuring and spread operator
const [a, b, c, d, e, ...rest] = num;
const firstHalf = [a, b, c, d, e];
const secondHalf = [...rest];
console.log(firstHalf);
console.log(secondHalf);

// 4. Spread Operator with Functions
const sum = (a, b, c) => {
    return a + b + c;
};

const numnum = [1, 2, 3];
console.log(sum(...numnum));

// Destructuring Assignment and Spread Operator 2
// 1. Destructuring Assignment
const book = {
    title: "Harry Potter",
    author: "J.K. Rowling",
    characters: ["Harry", "Hermione", "Ron"],
    publication: {
        year: 1997,
        publisher: "Bloomsbury"
    }
};

// Destructuring book object
const { title, author, characters } = book;

// Destructuring publication object
const { year, publisher } = book.publication;

console.log(title);
console.log(author);
console.log(characters);
console.log(year);
console.log(publisher);

// 2. Spread Operator
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };

// Combine two objects
const obj3 = { ...obj1, ...obj2 };

// Copy obj1
const obj4 = { ...obj1 };

console.log(obj3);
console.log(obj4);

// 3. Destructuring and Spread Together
const data = {
    numbers: [
        [1, 2, 3, 4],
        [5, 6, 7, 8]
    ]
};

// Destructuring
const [array1, array2] = data.numbers;

// Spread operator
const array3 = [...array1, ...array2];

console.log(array1);
console.log(array2);
console.log(array3);