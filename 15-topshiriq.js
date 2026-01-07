function checkAge(age){
    if (age>=18){
        return Promise.resolve("Ruxsat berildi!");
    }else{
        return Promise.reject("Yosh yetarli emas!");
    }
}

checkAge(20)
    .then(response => console.log(response))
    .catch(error => console.log(error))
    
    
checkAge(10)
    .then(response => console.log(response))
    .catch(error => console.log(error))