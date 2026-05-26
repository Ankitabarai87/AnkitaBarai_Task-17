// Arrow function returning a Promise

const divideNumbers = (a, b) => {
    return new Promise((resolve, reject) => {
        if(b===0){
            reject("Error: Division by zero is not allowed.");
        }else{
           const result = a/b;
           resolve(result); 
        }
    })
}

// 5 Test cases

divideNumbers(10, 2)
.then(res => console.log("Result: ", res))
.catch(err => console.log(err));

divideNumbers(10, 0)   // Error: division by 0
.then(res => console.log("Result: ", res))
.catch(err => console.log(err));

divideNumbers(18, 3)
.then(res => console.log("Result: ", res))
.catch(err => console.log(err));

divideNumbers(25, 5)
.then(res => console.log("Result: ", res))
.catch(err => console.log(err));

divideNumbers(28, 4)
.then(res => console.log("Result: ", res))
.catch(err => console.log(err));
