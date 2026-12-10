// Цикл-лічильник -- відтворюється задану кількість разів 
//   циклова змінна - та, що змінюється з кожним повторенням
//      |  початкове значення циклової змінної
//      |   |   циклова умова, доки вона істинна, цикол повторюється
//      |   |    |    правило зміни перерахунку після кожного  повторення:     
//      |   |    |      |             і++       - збільшення на 1 
//      |   |    |      |             і--       - зменшення на 1 
//      |   |    |      |             і += 2    - збільшення на 2
//      |   |    |      |             і /= 2    - удвічі менше з кожним повтором
//      |   |    ^      ^
for(let i = 0; i < 10; i++) { // тіло циклу - блок, що повторюється             
    div1.innerHTML +=         //     одне повторення - ітерація    
    "<span>" +                //    += - оператор доповнення, з кожним 
    i +                       //    повтором величина div1.innerHTML
    "</span>";                //    збільшується на відповідний вираз
}                             //    <span>0</span> <span>1</span>...

var n= Math.floor (Math.random() * 10);
console.log(n);
// помістити у блоці div2 10 кнопок з відповідними номерами
for(let i = 0; i < 10; i++) {        
    div2.innerHTML += // "<button>" + i + "</button>";   
    `<button onclick="if(${i}==${n})alert('+');else alert('-')">${i}</button>`;
}
n= Math.floor (Math.random() * 10);
console.log(n);
for(let i = 0; i < 10; i++) {        
    div3.innerHTML +=`<button onclick="if(${i}==${n})alert('+')">${i}</button>`;
}

function create() {
    var cnt = Number (input1.value);
    div4.innerHTML = "";
    for(let i = 0; i < cnt; i++) {
        div4.innerHTML += '<img src="golden-apple.png" width="40">';
    }
}
      function createTable() {

            let n = Number(document.getElementById("number").value);

            let table = "<table border='1' cellpadding='10'>";

            for (let i = 1; i <= n; i++) {

                table += "<tr>";

                for (let j = 1; j <= n; j++) {

                    table += "<td>" + (i * j) + "</td>";

                }

                table += "</tr>";
            }

            table += "</table>";

            document.getElementById("result").innerHTML = table;
        }
document.getElementById("result").innerHTML = table;
