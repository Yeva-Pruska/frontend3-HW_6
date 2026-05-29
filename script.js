//Вивести в консоль всі числа від 1 до 10 за допомогою циклу while.
console.log("%c Завдання 1", "font-size: 20px")
let startNumber = 0;
while(startNumber < 10){
    startNumber +=1;
    console.log(startNumber)
}


//Вивести в консоль всі парні числа від 2 до 20 за допомогою циклу for. 
//Якщо число парне, пропустити його за допомогою continue.
console.log("%c Завдання 2", "font-size: 20px")
let startNumber2 = 1;
for(let i = 1; i <= 20; i++){
    if( i % 2 != 0){
        continue;
    }
console.log(`${i}`)
}

//Вивести в консоль таблицю множення числа 7 за допомогою циклу for.
console.log("%c Завдання 3", "font-size: 20px")
const number = 7;
for(let j = 1; j <= 10; j++){
    console.log(`7 * ${j} = ${number*j}`)
}


//Створити скрипт, який виводить в консоль всі числа , які менші за n. 
// Якщо зустрічається число, що більше або дорівнює n,
//  цикл повинен бути закінчений за допомогою break.
console.log("%c Завдання 4", "font-size: 20px");
let n = 8;
for(let i = 0; i < n; i++){
    if(i >= n){
        break;
    } else{ console.log(i)};
    
};

//За допомогою циклу while вивести в консоль всі числа від 1 до 20,
//  крім чисел, кратних 3. Якщо зустрінете число, кратне 3, 
// цикл повинен продовжити виконання за допомогою оператора continue.
console.log("%c Завдання 5", "font-size: 20px");
let num = 1;
while(num < 20){
    num+=1;
    if(num % 3 === 0){
        continue;
    }
console.log(num)
}

