// Part 2
const csv = "ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26";


const rows = csv.split('\n')

console.log(rows);

const columns = rows[0].split(',').length;

console.log(columns)

// Array inside array
let table = [];

for (let i = 0; i < rows.length; i++){
    let row = rows[i].split(',');
    table.push(row)
}

console.log(table)







//Part 3
const arr = [
  ["ID", "Name", "Occupation", "Age"],
  ["42", "Bruce", "Knight", "41"],
  ["57", "Bob", "Fry Cook", "19"],
  ["63", "Blaine", "Quiz Master", "58"],
  ["98", "Bill", "Doctor’s Assistant", "26"],
];

let arr2 = []

//loop over array to access each nested array (rows)
for (let i = 1; i < arr.length; i++){
    let row = arr[i];


    let obj = {
        id: row[0],
        name: row[1],
        occupation: row[2],
        age: row[3]
    }

    // add objects to arr2 in global scope to save it
    arr2.push(obj);
}

console.log(arr2)

//Part 4

//remove last element
arr2.pop()
console.log(arr2);

// insert Barry at index 1

arr2.splice(1, 0, 
{ id: "48", name: "Barry", occupation: "Runner", age: "25" });

console.log(arr2)

// adding Bilbo to the end
arr2.push(
{ id: "7", name: "Bilbo", occupation: "None", age: "111" });

console.log(arr2)

// calculating total age
let totalAge = 0

for (let i = 0; i < arr2.length; i++) {
    totalAge = totalAge + parseInt(arr2[i].age);
}

// calculating average age
let averageAge = totalAge / arr2.length;

// console.log(averageAge);

// Part 5

let headers = Object.keys(arr2[0]);

console.log(headers);

let csv2 = headers.join(',') + '\n'

for (let i = 0; i < arr2.length; i++){
    let row = [];
    for (let j = 0; j < headers.length; j++) {
        row.push(arr2[i][headers[j]]);
        // console.log(arr2[i][headers[j]])
    }

    csv2 = csv2 + row.join(',') + '\n';
}

console.log(csv);