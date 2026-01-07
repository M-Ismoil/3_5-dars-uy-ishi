function divide(a, b){
    if (b === 0){
        return new Promise((resolve,reject)=>reject("0 ga bo'lib bo'lmaydi!"));
    }
    return new Promise((resolve,reject)=>resolve("Natija: "+a/b));
}

divide(2,0)
    .then(response => console.log(response))
    .catch(error => console.log(error))
    
divide(2,2)
    .then(response => console.log(response))
    .catch(error => console.log(error))