// --- 1. 인라인(Inline) 방식 ---
// 이 코드는 HTML의 <button onclick="handleCLick()"> 태그와 직접 연결됩니다.
// handleCLick 함수는 전역 스코프에 선언되어야 HTML에서 직접 호출할 수 있습니다.

// 'handleCLick'라는 이름의 화살표 함수를 선언합니다. 이 함수는 버튼이 클릭될 때 실행됩니다.
const handleCLick = () => {
  // document.querySelector("button")를 사용해 HTML 문서에서 첫 번째 <button> 요소를 찾습니다.
  const button = document.querySelector("button");

  // 찾은 버튼의 배경색(backgroundColor) 스타일을 'skyblue'로 변경합니다.
  button.style.backgroundColor = "skyblue";
  // 찾은 버튼의 내부 텍스트(innerText)를 'Clicked'로 변경합니다.
  button.innerText = "Clicked";
};

// --- 2. 프로퍼티(Property) 방식 (현재 주석 처리됨) ---
// 이 방식은 HTML과 JavaScript 코드를 분리하는 방법입니다.
// HTML에는 <button> 태그만 두고, JavaScript에서 해당 요소의 onclick 프로퍼티에 함수를 직접 할당합니다.

// // HTML 문서에서 첫 번째 <button> 요소를 찾아 'button' 상수에 저장합니다.
// const button = document.querySelector("button");

// // 클릭 시 실행될 함수를 정의합니다.
// const handleCLick = () => {
//   button.style.backgroundColor = "skyblue";
//   button.innerText = "Clicked";
// };

// // button 요소의 onclick 프로퍼티에 위에서 정의한 handleCLick 함수를 할당합니다.
// // 주의: 함수를 호출하는 것이 아니라(handleCLick()), 함수 자체를 할당해야 합니다.
// button.onclick = handleCLick;
// // 이 방식은 하나의 이벤트(예: click)에 하나의 함수만 등록할 수 있다는 단점이 있습니다.

// --- 3. addEventListener 방식 (현재 주석 처리됨) ---
// 가장 현대적이고 권장되는 방식입니다. HTML/CSS/JS를 완전히 분리할 수 있습니다.

// // HTML 문서에서 첫 번째 <button> 요소를 찾아 'button' 상수에 저장합니다.
// const button = document.querySelector("button");

// // 클릭 시 실행될 함수를 정의합니다.
// const handleCLick = () => {
//   button.style.backgroundColor = "skyblue";
//   button.innerText = "Clicked";
// };

// // button 요소에 'click' 이벤트가 발생했을 때 handleCLick 함수를 실행하도록 이벤트 리스너를 등록합니다.
// // .addEventListener('이벤트종류', 실행할함수);
// button.addEventListener("click", handleCLick);
// // 이 방식은 하나의 이벤트에 여러 개의 함수(리스너)를 등록할 수 있어 유연성이 높습니다.
