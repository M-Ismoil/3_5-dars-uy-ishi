async function executeSequentially(promises) {
    const results = [];
    for (let p of promises){
        const result = await p();
        results.push(result);
    }
    return results;
}


const p1 = () => new Promise((resolve,reject) => resolve('Natija 1'));
const p2 = () => new Promise((resolve,reject) => resolve('Natija 2'));
const p3 = () => new Promise((resolve,reject) => resolve('Natija 3'));

const promises = [p1, p2, p3];

executeSequentially(promises)
    .then(console.log);