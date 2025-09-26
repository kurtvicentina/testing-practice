const capitalize = (str) => str[0].toUpperCase() + str.slice(1);

const reversedWord = (str) => str.split('').reverse().join('');

function calculator(num1, num2) {
    const add = num1 + num2;
    const subtract = num1 - num2;
    const multiply = num1 * num2;
    const divide = num1 / num2;

    return {add, subtract, multiply, divide};
}

function caesarCipher(str, shifter){
    const arrToBeCiphered = [];

    const splittedString = str.split('');

    for(let char of splittedString){
        const wrappedShiftedChar = String.fromCharCode(char.charCodeAt(0) + shifter - 26);
        const shiftedChar = String.fromCharCode(char.charCodeAt(0) + shifter);

        if(/[A-Z]/.test(char)){
            if(char.charCodeAt(0) + shifter >= 91){
                arrToBeCiphered.push(wrappedShiftedChar)
            }
            else{
                arrToBeCiphered.push(shiftedChar);
            }
        }
        else if(/[a-z]/.test(char)){
            if(char.charCodeAt(0) + shifter >= 123){
                arrToBeCiphered.push(wrappedShiftedChar)
            }
            else{
                arrToBeCiphered.push(shiftedChar);
            }
            
        }
        else{
            arrToBeCiphered.push(char);
        }
    }

    return arrToBeCiphered.join('')
}


function analyzeArray(arr){
    const average = arr.reduce((a, b) => a + b, 0) / arr.length;

    const sortedArr = arr.sort((a, b) => a - b )
    const min = sortedArr[0];

    const max = sortedArr[arr.length - 1];

    const length = arr.length


    return {average, min, max, length}
}




export {sum, capitalize, reversedWord, calculator, caesarCipher, analyzeArray   }