const promise = new Promise(function(resolve,reject){
    setTimeout(()=>reject("Xato yuz berdi!"),1000);
})

promise
    .catch(error => console.log(error))