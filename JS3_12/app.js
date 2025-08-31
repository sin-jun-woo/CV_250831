// document.getElementById("link")를 사용하여 HTML 문서에서 id가 "link"인 요소를 찾습니다.
// 이 요소는 index.html 파일의 <a> 태그입니다.
const link = document.getElementById("link");

// 찾은 'link' 요소에 'click' 이벤트가 발생했을 때 실행될 함수를 등록합니다.
// 'event' 객체는 발생한 이벤트에 대한 정보를 담고 있습니다.
link.addEventListener("click", (event) => {
  // event.preventDefault()는 <a> 태그의 기본 동작(href 속성에 지정된 주소로 페이지를 이동하는 것)을 막습니다.
  // 이 코드가 없으면, 메시지가 잠깐 보였다가 example.com으로 이동하게 됩니다.
  event.preventDefault();

  // document.createElement("div")를 사용하여 새로운 <div> 요소를 메모리에 생성합니다.
  const message = document.createElement("div");

  // 생성된 <div> 요소의 텍스트 내용을 "아직 예매 시간이 아닙니다!"로 설정합니다.
  message.innerText = "아직 예매 시간이 아닙니다!";

  // document.querySelector("main")를 사용해 <main> 요소를 찾고,
  // .appendChild(message)를 통해 위에서 만든 message(<div>) 요소를 <main>의 자식으로 추가합니다.
  // 이로써 메시지가 화면에 보이게 됩니다.
  document.querySelector("main").appendChild(message);
});
