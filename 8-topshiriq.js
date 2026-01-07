const promise = new Promise(function(resolve,reject){
    setTimeout(()=>resolve('Bajarildi!'),3000);
})

const timeout = new Promise(function(resolve,reject){
    setTimeout(()=>{
        reject('Bajarilishga ulgurmadi!')
    },2000);
})

function promiseWithTimeout(promise, timeout) {
    return Promise.race([promise,timeout])
}


promiseWithTimeout(promise,timeout)
    .then(resolve => console.log(resolve))
    .catch(error => console.log(error))