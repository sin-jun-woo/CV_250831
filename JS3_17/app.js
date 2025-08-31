// 'showMessage'라는 이름의 화살표 함수를 선언합니다.
const showMessage = () => {
  // document.getElementById("message")를 사용하여 HTML에서 id가 "message"인 <p> 요소를 찾고,
  // .innerText 속성을 사용하여 해당 요소의 텍스트 내용을 "1초가 지났습니다."로 변경합니다.
  document.getElementById("message").innerText = "1초가 지났습니다.";
};

// 'delayMessage'라는 이름의 화살표 함수를 선언합니다. 이 함수는 HTML의 버튼 클릭 시 호출됩니다.
const delayMessage = () => {
  // setTimeout 함수는 지정된 시간(밀리초 단위)이 지난 후에 특정 함수를 한 번 실행합니다.
  // 여기서는 1000ms (1초) 후에 showMessage 함수를 실행하도록 예약합니다.
  setTimeout(showMessage, 1000);
};
