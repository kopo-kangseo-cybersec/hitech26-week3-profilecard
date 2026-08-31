document.addEventListener('DOMContentLoaded', () => {
    // 팔로우 버튼 클릭 토글 이벤트
    const followBtn = document.querySelector('.follow-btn');
    let isFollowing = false;

    if (followBtn) {
        followBtn.addEventListener('click', () => {
            isFollowing = !isFollowing;
            if (isFollowing) {
                followBtn.textContent = 'Following';
                followBtn.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';
                followBtn.style.color = '#ffffff';
            } else {
                followBtn.textContent = 'Follow +';
                followBtn.style.backgroundColor = '#ffffff';
                followBtn.style.color = '#111111';
            }
        });
    }

    // 링크 클릭 로그 예시
    const linkItems = document.querySelectorAll('.link-item');
    linkItems.forEach(link => {
        link.addEventListener('click', (e) => {
            const title = link.querySelector('.link-title').textContent;
            console.log(`링크 이동: ${title}`);
        });
    });
});