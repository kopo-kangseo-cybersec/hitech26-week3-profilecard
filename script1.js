document.addEventListener('DOMContentLoaded', () => {
    // 플레이스홀더 이미지 대신 사용할 기본 아바타 (SVG 데이터)
    const profileImg = document.getElementById('profile-img');
    
    // 이미지를 로드하지 못했을 때 사용할 예비 프로필
    profileImg.onerror = () => {
        profileImg.src = 'https://ui-avatars.com/api/?name=Hong+Gildong&background=2563eb&color=fff&size=150';
    };

    // SNS 버튼 인터랙션 (콘솔 로그 및 클릭 효과)
    const socialBtns = document.querySelectorAll('.social-btn');
    socialBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const platform = btn.getAttribute('aria-label');
            console.log(`${platform} 버튼이 클릭되었습니다.`);
        });
    });
});