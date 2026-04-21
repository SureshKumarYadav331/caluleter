const form = document.querySelector('form');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const boy = document.getElementById('boy').value.length;
    const girl = document.getElementById('Girl').value.length;

    const result = Math.pow(boy + girl, 3) / 100;

    document.querySelector('h2').textContent = `Result: ${result}`;

    console.log(result);

});