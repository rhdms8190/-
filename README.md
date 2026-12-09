# Qingdao Journey — Vercel 배포용 웹앱

엄마와 함께하는 칭다오 2박 3일 여행 플래너입니다. React + Vite로 만든 정적 웹앱이라 Vercel에 간단히 배포할 수 있습니다.

## Vercel에 올리는 방법 (가장 쉬운 방법)

1. 이 ZIP 파일을 풀어 프로젝트 폴더를 준비합니다.
2. GitHub에 새 저장소를 만들고, 압축을 푼 폴더 안의 파일을 업로드합니다.
3. https://vercel.com 에 로그인한 뒤 **Add New → Project**를 선택합니다.
4. 방금 만든 GitHub 저장소를 Import 합니다.
5. 설정은 아래처럼 확인합니다.
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
6. **Deploy**를 누르면 `https://프로젝트이름.vercel.app` 형태의 주소가 생성됩니다.

## 로컬에서 미리 보기

Node.js가 설치되어 있다면 프로젝트 폴더에서:

```bash
npm install
npm run dev
```

브라우저에서 터미널에 표시된 주소를 엽니다.

## 포함된 기능

- DAY 1 / DAY 2 / DAY 3 일정 탭
- 일정별 완료 체크 및 브라우저 저장(localStorage)
- 준비물 체크리스트
- 레이트 체크아웃 승인 여부 토글
- 택시 중국어 문장 복사
- 여행 회화(기본·식당·결제·택시·마사지·급할 때) 복사 + 직원 질문 알아듣기용 목록
- 날짜별 지도 루트(Leaflet + OpenStreetMap, 번호 핀과 점선)
- 지도 핀 좌표는 `src/App.jsx`의 `coords`에서 수정 (대략적인 위치)
- 장소 이름 한국어·중국어 병기
- 모바일 화면 최적화

## 수정할 때 참고

- 일정과 장소는 `src/App.jsx`의 `days` 배열(items = 시간표, route = 도식)에서 수정할 수 있습니다.
- 색상과 디자인은 `src/styles.css`에서 수정할 수 있습니다.
- 레이트 체크아웃은 호텔에서 승인받은 경우에만 켜도록 안내되어 있습니다.
- 3일 차는 쇼핑을 고정하지 않은 자유시간입니다.
- 루위(믹스몰 5층 L-511)의 중국어 표기는 비워 두었으니 `src/App.jsx`에서 `zh`를 채워 주세요.

## 참고

지도 링크를 열거나 실시간 길찾기를 이용하려면 인터넷 연결이 필요합니다. 체크리스트와 일정 체크 상태는 현재 브라우저의 로컬 저장소에 저장되며, 다른 기기와 자동 동기화되지는 않습니다. 두 사람이 체크 상태를 공유하려면 별도 데이터베이스 연동이 추가로 필요합니다.