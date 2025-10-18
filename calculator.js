var read = require('readline');
var rl = read.createInterface({
    input: process.stdin,
    output: process.stdout
});
function choosing() {
    var x = '';
    rl.question('What do you want to calculate? [+, -, *, /, %]', function (choice) {
        x = choice;
        if (x == "+") {
            var a_1 = 0;
            var b_1 = 0;
            rl.question('>', function (choice) {
                a_1 = Number(choice);
                rl.question('>', function (choice) {
                    b_1 = Number(choice);
                    console.log(add(a_1, b_1));
                    choosing();
                });
            });
        }
        else if (x == "-") { // copy all over later!!!
            var a_2 = 0;
            var b_2 = 0;
            rl.question('>', function (choice) {
                a_2 = choice;
                rl.question('>', function (choice) {
                    b_2 = choice;
                    console.log(substract(a_2, b_2));
                    choosing();
                });
            });
        }
        else if (x == "*") {
            var a_3 = 0;
            var b_3 = 0;
            rl.question('>', function (choice) {
                a_3 = choice;
                rl.question('>', function (choice) {
                    b_3 = choice;
                    console.log(multiply(a_3, b_3));
                    choosing();
                });
            });
        }
        else if (x == "/") {
            var a_4 = 0;
            var b_4 = 0;
            rl.question('>', function (choice) {
                a_4 = choice;
                rl.question('>', function (choice) {
                    b_4 = choice;
                    console.log(divide(a_4, b_4));
                    choosing();
                });
            });
        }
        else if (x == "%") {
            var a_5 = 0;
            var b_5 = 0;
            rl.question('>', function (choice) {
                a_5 = choice;
                rl.question('>', function (choice) {
                    b_5 = choice;
                    console.log(modulo(a_5, b_5));
                    choosing();
                });
            });
        }
    });
}
function add(a, b) {
    return a + b;
}
function substract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {
    return a / b;
}
function modulo(a, b) {
    return a % b;
}
choosing();
