async function fetchData(url=""){
    try{
        if (url == ""){
            throw new Error("Xatolik: Url berilmagan!")
        }
        
        let data = `Ma'lumot ${url} dan olindi!`;
        return data;
    }catch (error){
        return error.message;
    }
}

fetchData("https://a")
    .then(response => console.log(response))
    
fetchData("")
    .then(response => console.log(response))