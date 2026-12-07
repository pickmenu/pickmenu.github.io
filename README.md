# 메뉴 추천 (PickMenu)

📱 **https://pickmenu.github.io/**

내 위치 주변(1km / 3km / 5km)에서 점심 메뉴를 추천하고 식당을 찾아주는 웹앱입니다.

## 기능
- **메뉴 추천** 버튼으로 메뉴 랜덤 추천, 메뉴 칩 선택, 직접 검색
- 거리순 식당 목록과 지도 (카카오맵)
- 식당별 전화, 카카오맵 길찾기, 상세 정보
- 동료끼리 별점과 한줄 메모 공유 (Firebase Firestore)

## 갤럭시에서 사용
1. Chrome(또는 삼성 인터넷)으로 https://pickmenu.github.io/ 열기
2. 위치 권한 **허용**
3. 메뉴 ⋮ → **홈 화면에 추가** (삼성 인터넷: ≡ → 현재 페이지 추가 → 홈 화면)

## 구성
| 항목 | 위치 |
|---|---|
| 코드 저장소 | GitHub `pickmenu/pickmenu.github.io` (GitHub Pages, main 브랜치) |
| 지도·검색 | 카카오 개발자 앱 "메뉴 추천", JavaScript 키 → `config.js` |
| 별점·메모 | Firebase 프로젝트 "PickMenu" (`lunch-reviews-237e1`), 웹 앱 "pickmenu" → `firebase-config.js` |

카카오 JavaScript 키의 **JavaScript SDK 도메인**에 `https://pickmenu.github.io`가 등록되어 있어야 지도가 뜹니다.

## 수정하기
- 메뉴 목록: `index.html`의 `const MENUS = [...]`
- 수정 후 `git push` 하면 1~2분 뒤 사이트에 반영됩니다. (폰에서는 몇 분 늦게 보일 수 있음)
- 별점 보안 규칙: Firebase 콘솔 → Firestore → 규칙 (추가만 가능, 수정·삭제 불가)
- 잘못된 별점 삭제: Firebase 콘솔 → Firestore → `reviews` 컬렉션에서 직접 삭제
