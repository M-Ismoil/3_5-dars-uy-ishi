function loadUserData(userId) {
    return new Promise(function(resolve,reject){
        if (userId%2===0){
            resolve("Success");
        }else{
            reject("Error");
        }
    })
}

loadUserData(2)
    .then(response => console.log(response))
    .catch(error => console.log(error))
    
loadUserData(3)
    .then(response => console.log(response))
    .catch(error => console.log(error))