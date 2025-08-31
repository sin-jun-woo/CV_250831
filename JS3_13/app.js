// document.getElementById("output")를 사용하여 HTML에서 id가 "output"인 <div> 요소를 찾아 'output' 상수에 저장합니다.
// 이 요소는 결과를 표시하는 데 사용됩니다.
const output = document.getElementById("output");

// 'handleClick'라는 이름의 함수를 선언합니다. 이 함수는 이벤트 리스너에 의해 호출될 때 'event' 객체를 매개변수로 받습니다.
function handleClick(event) {
  // 'output' 요소의 내부 텍스트(innerText)를 변경합니다.
  // event.target은 이벤트가 발생한 바로 그 요소(여기서는 클릭된 <button>)를 가리킵니다.
  // event.target.id를 통해 해당 요소의 id 속성 값('strawberry' 또는 'banana')을 가져옵니다.
  output.innerText = "클릭된 요소의 id는 " + event.target.id;
}

// id가 "strawberry"인 버튼 요소를 찾아 'strawberryButton' 상수에 저장합니다.
const strawberryButton = document.getElementById("strawberry");
// id가 "banana"인 버튼 요소를 찾아 'bananaButton' 상수에 저장합니다.
const bananaButton = document.getElementById("banana");

// 'strawberryButton'에 'click' 이벤트 리스너를 추가합니다. 버튼을 클릭하면 handleClick 함수가 실행됩니다.
strawberryButton.addEventListener("click", handleClick);
// 'bananaButton'에도 동일하게 'click' 이벤트 리스너를 추가하여 handleClick 함수를 실행하도록 합니다.
bananaButton.addEventListener("click", handleClick);
