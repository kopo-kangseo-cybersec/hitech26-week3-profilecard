document.addEventListener("DOMContentLoaded", () => {
  const followBtn = document.getElementById("followBtn");
  const likeBtn = document.getElementById("likeBtn");
  const likeCount = document.getElementById("likeCount");

  let isFollowing = false;
  let likes = 0;

  // 팔로우 버튼 클릭 토글
  followBtn.addEventListener("click", () => {
    isFollowing = !isFollowing;

    if (isFollowing) {
      followBtn.innerText = "팔로잉";
      followBtn.style.backgroundColor = "#36B37E"; // 완료 알림 초록색
    } else {
      followBtn.innerText = "팔로우";
      followBtn.style.backgroundColor = "#0052CC"; // 원색 파란색 복구
    }
  });

  // 좋아요 버튼 카운트 증가
  likeBtn.addEventListener("click", () => {
    likes += 1;
    likeCount.innerText = likes;
  });
});