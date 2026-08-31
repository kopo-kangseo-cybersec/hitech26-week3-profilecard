document.addEventListener('DOMContentLoaded', () => {
    // 1. 링크 버튼 클릭 상호작용
    const linkItems = document.querySelectorAll('.link-item');
    
    linkItems.forEach(item => {
        item.addEventListener('click', () => {
            const linkName = item.querySelector('.link-text').textContent;
            console.log(`링크 이동: ${linkName}`);
        });
    });

    // 2. 다크모드 / 라이트모드 전환 기능
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeToggleBtn.querySelector('i');

    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        // 모드에 따라 아이콘 변경 (달 ↔ 태양)
        if (body.classList.contains('dark-mode')) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    });

    console.log('링크 프로필 카드가 정상적으로 로드되었습니다.');
});