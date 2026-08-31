document.addEventListener('DOMContentLoaded', () => {
    const contactBtn = document.getElementById('contact-btn');
    
    // 연락하기 버튼 클릭 시 간단한 인터랙션 효과
    contactBtn.addEventListener('click', () => {
        alert('이메일 주소: minji.dev@example.com 로 복사되었습니다!');
    });

    // 시간에 따라 동적 인사말 변경 기능
    const greetingElement = document.getElementById('greeting');
    const hours = new Date().getHours();
    
    if (hours >= 5 && hours < 12) {
        greetingElement.title = "좋은 아침입니다!";
    } else if (hours >= 12 && hours < 18) {
        greetingElement.title = "좋은 오후입니다!";
    } else {
        greetingElement.title = "편안한 밤 되세요!";
    }
});