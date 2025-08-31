// 'handleSubmit'이라는 이름의 화살표 함수를 선언합니다. 폼 제출 이벤트가 발생하면 이 함수가 호출됩니다.
// 'event' 객체는 발생한 이벤트(여기서는 'submit' 이벤트)에 대한 정보를 담고 있습니다.
const handleSubmit = (event) => {
  // event.preventDefault()는 폼 제출 시 발생하는 기본 동작(페이지 새로고침)을 막습니다.
  // 이 코드가 없으면, 결과가 잠깐 표시된 후 페이지가 리로드되어 사라지게 됩니다.
  event.preventDefault();

  // document.getElementById()를 사용하여 id가 'name'과 'email'인 input 요소를 각각 찾습니다.
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");

  // id가 'output'인 div 요소를 찾아, 여기에 결과를 표시할 것입니다.
  const output = document.getElementById("output");
  // output 요소의 내부 HTML을 설정합니다.
  // 템플릿 리터럴(``)을 사용하여 문자열을 만들고, 각 input 요소의 값(.value)을 삽입합니다.
  // <br /> 태그를 사용하여 줄바꿈을 합니다.
  output.innerHTML = `이름: ${nameInput.value} <br /> Email: ${emailInput.value}`;
};
