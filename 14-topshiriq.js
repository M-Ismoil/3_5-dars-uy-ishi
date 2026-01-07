function processNumber(num){
    return new Promise((resolve)=>resolve(num));
}

processNumber(1)
    .then(response =>{
        console.log(response);
        return response*10;
    })
    .then(response =>{
        console.log(response);
        return response-5;
    })
    .then(response =>{
        console.log(response);
        return response/2;
    })
    .then(response => console.log(response))