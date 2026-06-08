var button = document.querySelector('.button');
var inputvalue = document.querySelector('.inputvalue');
var name = document.querySelector('.name');
var desc = document.querySelector('.desc');
var temp = document.querySelector('.temp');

button.addEventListener('click', function () {

    fetch('https://api.openweathermap.org/data/2.5/weather?q=' +
        inputvalue.value +
        '&units=metric&appid=608e40d88cb2754b3bdcf7166345b819')

        .then(response => response.json())

        .then(data => {

            console.log(data);

            if (data.cod != 200) {
                alert(data.message);
                return;
            }

            name.innerHTML = data.name;
            temp.innerHTML = data.main.temp + '°C';
            desc.innerHTML = data.weather[0].description;
        })

        .catch(error => {
            console.log(error);
            alert('Something went wrong');
        });

});