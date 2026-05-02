/*
Instructions
    You are managing a library system where books and movies are stored in a 2D array, 
    with each row representingf a shelf, and each column representing an item on that shelf.

Tasks
    Make sure to write the code for each task using only bracket notation.

Task 1: Create a multi-dimensional array with nine books and/or/ movies of your choice.

Task 2: Access and log all the elements in the array using bracket notation with numbers.

Task 3: Access and log all the elements in the array using bracket notation with variables 
        as indices. Use variables row and item.

Task 4: Write a loop that prints all the items to a second shelf.

*/

// Task 1 - Create a multi-dimensional array with nine movies

const shelf1 = [
    ["Nausicca of the Valley of the Wind", "My Neighbor Totoro", "Kiki's Delivery Service"],
    ["Whisper of the Heart", "Princess Mononoke", "Spirited Away"],
    ["Howl's Moving Castle", "Arrietty", "The Boy and the Heron"]
];

// Task 2 - Access and log all the elements in the array using bracket notation with numbers.
console.log("\nContents of entire main shelf using only hard-coded bracket notation (numbers).\n");
console.log(
    shelf1[0][0],"," ,shelf1[0][1],"," , shelf1[0][2],"\n",
    shelf1[1][0],"," , shelf1[1][1],"," , shelf1[1][2], "\n",
    shelf1[2][0],"," , shelf1[2][1],"," , shelf1[2][2],"\n"
)

// Task 3 - Access and log all the elements in the array using bracket notation with variables as indices.

let row = 0;
let item = 0;
console.log("Contents of entire main shelf using bracket notation with variables.\n");
console.log(
    shelf1[row][item],"," , shelf1[row][item+1],"," , shelf1[row][item+2],"\n",
    shelf1[row+1][item],"," , shelf1[row+1][item+1],"," , shelf1[row+1][item+2], "\n",
    shelf1[row+2][item],"," , shelf1[row+2][item+1],"," , shelf1[row+2][item+2],"\n"
)

// Task 4 - Write a loop that prints all the items on the second shelf.

console.log("Contents of the second shelf on the main shelf, using a loop.\n");
for (i = 1; i < shelf1.length - 1; i++){
    for (j = 0; j < shelf1[i].length; j++){
        console.log(shelf1[i][j]);
    }
}