# style.css 코드 설명서

이 문서는 웹페이지의 **디자인과 레이아웃**을 담당하는 `style.css` 파일의 주요 스타일 규칙을 설명합니다.

---

## 1. 기본 리셋 및 전체 스타일 (`*`, `body`)
* `* { box-sizing: border-box; margin: 0; padding: 0; }`
  * 브라우저 기본 여백을 제거하고, 테두리까지 포함하여 요소의 크기를 정확하게 계산합니다.
* `body`
  * `display: flex; justify-content: center; align-items: center;`: 프로필 카드를 화면 정확히 중앙에 배치합니다.
  * `min-height: 100vh;`: 모니터 화면 전체 높이를 사용하도록 설정합니다.

---

## 2. 프로필 카드 디자인 (`.profile-card`)
* `background: linear-gradient(...)`: 라이트모드의 기본 배경에 은은한 그라데이션을 적용합니다.
* `border-radius: 20px`: 카드의 모서리를 부드럽게 둥글게 처리합니다.
* `box-shadow`: 카드 뒤에 입체감을 주는 그림자 효과를 입힙니다.
* `:hover`: 마우스를 올렸을 때 카드가 Y축으로 살짝 떠오르는 애니메이션 효과를 부여합니다.

---

## 3. 다크모드 스타일 (`.dark-mode`)
* `body.dark-mode`: 다크모드 활성화 시 전체 배경을 어두운 색상(`#0f172a`)으로 바꿉니다.
* `.profile-card.dark-mode`: 카드의 배경 그라데이션을 어둡게 변경하고 글자색을 밝은색으로 반전시킵니다.
* `transition`: 라이트모드와 다크모드 간 전환 시 색상이 급격히 바뀌지 않고 부드럽게 변하도록 처리합니다.

---

## 4. 반응형 디자인 (`@media`)
* `@media (max-width: 480px)`
  * 스마트폰처럼 가로 너비가 480px 이하인 기기에서 글자 크기, 이미지 크기, 버튼 패딩을 줄여 화면이 깨지지 않게 맞춤 조정합니다.