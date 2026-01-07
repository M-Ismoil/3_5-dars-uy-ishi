const promise1 = new Promise(function(resolve,reject){
    setTimeout(()=>resolve(1),1000);
})

const promise2 = new Promise(function(resolve,reject){
    setTimeout(()=>resolve(2),2000);
})

const promise3 = new Promise(function(resolve,reject){
    setTimeout(()=>resolve(3),3000);
})

Promise.race([promise1,promise2,promise3])
    .then(response => console.log(response))
    .catch(error => console.log(error))