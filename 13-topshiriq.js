function waitAndReturn(value, seconds){
    return new Promise((resolve)=>{
        setTimeout(()=>resolve(value),seconds*1000)
    })
}

waitAndReturn(1,2)
    .then(response => console.log(response))