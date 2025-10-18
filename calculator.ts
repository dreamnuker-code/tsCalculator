const read = require('readline');

const rl = read.createInterface({
    input: process.stdin,
    output: process.stdout
});

function choosing(): void {
    let x: string = '';
    rl.question('What do you want to calculate? [+, -, *, /, %]', (choice: string) => {
        x = choice;
        if(x == "+") { 
            let a: number = 0;
            let b: number = 0;
            rl.question('>', (choice: number) => {
                a = Number(choice);
                rl.question('>', (choice: number) => {
                    b = Number(choice);
                    console.log(add(a, b));
                    choosing();
                });   
            });   
        }
        else if(x == "-") { // copy all over later!!!
            let a: number = 0;
            let b: number = 0;
            rl.question('>', (choice: number) => {
                a = choice;
                rl.question('>', (choice: number) => {
                    b = choice;
                    console.log(substract(a, b));
                    choosing();
                });   
            });   
        }
        else if(x == "*") { 
            let a: number = 0;
            let b: number = 0;
            rl.question('>', (choice: number) => {
                a = choice;
                rl.question('>', (choice: number) => {
                    b = choice;
                    console.log(multiply(a, b));
                    choosing();
                });   
            });   
        }
        else if(x == "/") { 
            let a: number = 0;
            let b: number = 0;
            rl.question('>', (choice: number) => {
                a = choice;
                rl.question('>', (choice: number) => {
                    b = choice;
                    console.log(divide(a, b));
                    choosing();
                });   
            });   
        }
        else if(x == "%") { 
            let a: number = 0;
            let b: number = 0;
            rl.question('>', (choice: number) => {
                a = choice;
                rl.question('>', (choice: number) => {
                    b = choice;
                    console.log(modulo(a, b));
                    choosing();
                });   
            });   
        }
    });   
   
}

function add(a: number, b: number) {
    return a + b;
}

function substract(a: number, b: number) {
    return a - b;
}

function multiply(a: number, b: number) {
    return a * b;
}

function divide(a: number, b: number) {
    return a / b;
}

function modulo(a: number, b: number) {
    return a % b;
}

choosing()
