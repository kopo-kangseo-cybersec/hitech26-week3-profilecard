document.addEventListener('DOMContentLoaded', () => {
    const contactBtn = document.getElementById('contact-btn');

    // '연락하기' 버튼 클릭 시 간단한 상호작용 기능 추가
    contactBtn.addEventListener('click', () => {
        alert('방문해주셔서 감사합니다! 문의 사항은 SNS를 통해 연락 주세요.');
    });

    console.log('반응형 개인 프로필 카드가 정상적으로 로드되었습니다.');
});