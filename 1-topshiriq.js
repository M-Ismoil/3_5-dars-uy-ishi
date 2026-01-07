const promise = new Promise(function(resolve,reject){
    setTimeout(()=>resolve("Salom, dunyo!"),2000);
})

promise
    .then(response => console.log(response))