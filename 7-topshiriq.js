function promiseFn(){
    return new Promise(function(resolve,reject){
        const random1 = Math.floor(Math.random()*10);
        const random2 = Math.floor(Math.random()*10);
        
        if (random1 === random2){
            resolve(`Success!\n1-son: ${random1},  2-son: ${random2}`) 
        }else{
            reject(`\nUrinishalar soni: 0,  Error!\n1-son: ${random1},  2-son: ${random2}`)
        }
    })
}

function retryPromise(promiseFn, retries = 3) {
    return promiseFn()
        .then(resolve => `${4-retries}-urinish: ${resolve}`)
        .catch(error => {
            if (retries<=1){
                return Promise.reject(error);
            }
            console.log(`${4-retries}-urinish: Xatolik!`)
            return retryPromise(promiseFn,retries-1);
        })
}


console.log("3 ta urinishda tasodifiy 2 ta sonni bir xil tanlash!\n")
retryPromise(promiseFn, 3)
    .then(response => console.log(response))
    .catch(reject => console.log(reject))