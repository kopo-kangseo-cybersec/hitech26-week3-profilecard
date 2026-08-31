document.addEventListener('DOMContentLoaded', () => {
  const followBtn = document.getElementById('follow-btn');
  let isFollowing = false;

  // 팔로우 버튼 클릭 시 토글 기능
  followBtn.addEventListener('click', () => {
    isFollowing = !isFollowing;

    if (isFollowing) {
      followBtn.textContent = '팔로잉';
      followBtn.classList.add('following');
    } else {
      followBtn.textContent = '팔로우';
      followBtn.classList.remove('following');
    }
  });
});