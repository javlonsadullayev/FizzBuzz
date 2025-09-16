// document.getElementById('generate').addEventListener('click', function() {
//     const n = parseInt(document.getElementById('n').value);
//     const resultDiv = document.getElementById('result');
//     resultDiv.innerHTML = ''; 

//     if (isNaN(n) || n <= 0) {
//         resultDiv.innerHTML = 'Iltimos, musbat butun son kiriting.';
//         return;
//     }

//     for (let i = 1; i <= n; i++) {
//         let output = '';

//         if (i % 3 === 0 && i % 5 === 0) {
//             output = 'FizBuzz';
//         } else if (i % 3 === 0) {
//             output = 'Fizz';
//         } else if (i % 5 === 0) {
//             output = 'Buzz';
//         } else {
//             output = i; 
//         }

//         const p = document.createElement('p');
//         p.textContent = output;
//         resultDiv.appendChild(p);
//     }
// });








//harorat o'lchagich.
document.getElementById('convert').addEventListener('click', function() {
    const celsius = parseFloat(document.getElementById('celsius').value);
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = ''; 

    if (isNaN(celsius)) {
        resultDiv.innerHTML = 'Iltimos, Selsiy darajasini kiriting.';
        return;
    }

    const fahrenheit = (celsius * 9/5) + 32;
    resultDiv.innerHTML = `${celsius} °C = ${fahrenheit.toFixed(2)} °F`;
});