document.addEventListener('DOMContentLoaded', () => {
    // 링크 버튼 클릭 시 콘솔 기록 및 상호작용
    const linkItems = document.querySelectorAll('.link-item');
    
    linkItems.forEach(item => {
        item.addEventListener('click', () => {
            const linkName = item.querySelector('.link-text').textContent;
            console.log(`링크 이동: ${linkName}`);
        });
    });

    console.log('링크 프로필 카드가 정상적으로 로드되었습니다.');
});