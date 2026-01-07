async function getUserDataFlow(userId) {
    try{
        const userJ = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        const user = await userJ.json();
        console.log("User:", user);
        
        const postJ = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        const post = await postJ.json();
        console.log("Posts:", post);
    
        const postId = post[0].id;
        const commentJ = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
        const comment = await commentJ.json();
        console.log("Comments for first post:", comment);
    }catch (error) {
        console.error("Xatolik yuz berdi:", error.message);
    }
}

getUserDataFlow(1)