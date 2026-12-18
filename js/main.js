/* =========================================================
   디랩코딩 해운대캠퍼스 웹사이트 — 공통 스크립트
   ---------------------------------------------------------
   모든 페이지 맨 아래에서 불러옵니다.
   하는 일 2가지:
     1) 지금 보고 있는 페이지의 메뉴 탭에 주황 밑줄 붙이기
        (휴대폰에서는 그 탭이 화면 안에 보이도록 자동으로 밀어 줌)
     2) 푸터의 저작권 연도를 올해로 자동 표시
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* -------------------------------------------------------
     1) 현재 페이지 탭 표시
     - 각 HTML의 <body data-page="programs"> 값과
       탭 링크의 data-page 값이 같으면 is-active를 붙입니다.
     - 새 페이지를 만들면 body와 탭에 같은 이름만 맞춰 주세요.
     ------------------------------------------------------- */
  var currentPage = document.body.dataset.page;
  var tabs = document.querySelectorAll('.tab');

  tabs.forEach(function (tab) {
    if (tab.dataset.page === currentPage) {
      tab.classList.add('is-active');
      tab.setAttribute('aria-current', 'page');   // 화면낭독기에도 "현재 페이지"로 알림

      // 휴대폰처럼 탭 줄이 옆으로 길 때, 선택된 탭이 보이도록 가운데로 이동
      tab.scrollIntoView({ block: 'nearest', inline: 'center' });
      window.scrollTo(0, 0);                      // 위 동작 때문에 페이지가 내려가지 않게 맨 위로
    }
  });


  /* -------------------------------------------------------
     2) 푸터 연도 자동 표시
     - <span class="js-year"></span> 자리에 올해 연도가 들어갑니다.
     ------------------------------------------------------- */
  var yearEl = document.querySelector('.js-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});
