// 웹 페이지의 모든 HTML 콘텐츠가 로드된 후에 이 안의 코드를 실행합니다.
// 이렇게 하면 스크립트가 HTML 요소보다 먼저 실행되어 요소를 찾지 못하는 오류를 방지할 수 있습니다.
document.addEventListener("DOMContentLoaded", () => {
  // CSS 선택자를 사용하여 필요한 HTML 요소들을 찾아서 상수에 저장합니다.
  const menuIcon = document.querySelector("#menu-icon");
  // getElementsByTagName은 여러 요소를 담은 HTMLCollection을 반환하므로, [0]으로 첫 번째 요소를 지정해야 합니다.
  const sidebar = document.getElementsByTagName("nav")[0];
  const main = document.getElementsByTagName("main")[0];

  // 'clickSidebar'라는 이름의 함수를 정의합니다.
  const clickSidebar = () => {
    // sidebar 요소의 클래스 목록(classList)에 'sidebar-active'가 포함되어 있는지 확인합니다.
    if (sidebar.classList.contains("sidebar-active")) {
      // 포함되어 있다면(사이드바가 열려 있다면), 'sidebar-active' 클래스를 제거하여 닫습니다.
      sidebar.classList.remove("sidebar-active");
    } else {
      // 포함되어 있지 않다면(사이드바가 닫혀 있다면), 'sidebar-active' 클래스를 추가하여 엽니다.
      sidebar.classList.add("sidebar-active");
    }
  };

  // 'clickMain'이라는 이름의 함수를 정의합니다.
  const clickMain = () => {
    // 사이드바가 열려 있을 경우에만
    if (sidebar.classList.contains("sidebar-active")) {
      // 'sidebar-active' 클래스를 제거하여 닫습니다.
      sidebar.classList.remove("sidebar-active");
    }
  };

  // sidebar 요소에 'click' 이벤트가 발생하면 clickSidebar 함수를 실행하도록 이벤트 리스너를 추가합니다.
  sidebar.addEventListener("click", clickSidebar);
  // main 요소에 'click' 이벤트가 발생하면 clickMain 함수를 실행하도록 이벤트 리스너를 추가합니다.
  main.addEventListener("click", clickMain);
});
