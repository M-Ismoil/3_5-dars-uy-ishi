async function getUsers(){
    const userJ = await fetch(`https://jsonplaceholder.typicode.com/users`);
    const user = await userJ.json();
    return user;
}

async function getPosts(){
    const postJ = await fetch(`https://jsonplaceholder.typicode.com/posts`);
    const post = await postJ.json();
    return post;
}

async function getComments(){
    const commentJ = await fetch(`https://jsonplaceholder.typicode.com/comments`);
    const comment = await commentJ.json();
    return comment;
}

function getAllData(){
    return Promise.all([getUsers(),getPosts(),getComments()])
}

getAllData()
    .then(response => console.log(response))
    .catch(error => console.log(error))
