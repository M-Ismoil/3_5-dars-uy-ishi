const promise1 = new Promise(function(resolve,reject){
    setTimeout(()=>resolve(5),1000);
})

const promise2 = (num) => {
    return new Promise(function(resolve,reject){
        resolve(num*2);
    })
}

const promise3 = (result) => {
    return new Promise(function(resolve,reject){
        console.log(result);
        resolve();
    })
}

promise1
    .then(response => promise2(response))
    .then(response => promise3(response))