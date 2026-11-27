# 오늘 뭐 먹지 — 설치 가이드

## 1. 카카오 개발자 설정
1. https://developers.kakao.com 로그인 → **내 애플리케이션 → 애플리케이션 추가하기**
2. 앱 → **앱 키**에서 **JavaScript 키** 복사 → `config.js`의 `KAKAO_JS_KEY`에 붙여넣기
3. **플랫폼 → Web → 사이트 도메인 등록**: `https://<GitHub아이디>.github.io` (테스트용 `http://localhost:8000`도 추가 가능)
4. **카카오맵** 사용 설정이 꺼져 있으면 앱 설정에서 켜기 (콘솔 메뉴: 제품 설정 > 카카오맵)

## 2. GitHub Pages 배포
1. GitHub에서 새 저장소 생성 (예: `lunch`, Public)
2. 이 폴더의 파일(`index.html`, `config.js`, `manifest.json`, `icon.svg`, `sw.js`)을 업로드 (웹에서 "Add file → Upload files")
3. 저장소 **Settings → Pages → Branch: main / (root) → Save**
4. 1~2분 뒤 `https://<GitHub아이디>.github.io/lunch/` 접속

## 3. 갤럭시에서 사용
1. Chrome(또는 삼성 인터넷)으로 위 주소 열기
2. 위치 권한 **허용**
3. 메뉴 ⋮ → **홈 화면에 추가** (삼성 인터넷: ≡ → 현재 페이지 추가 → 홈 화면)

## 메뉴 바꾸기
`index.html`의 `const MENUS = [...]` 목록을 수정하면 됩니다.
