# 모빙기 위젯 소개 사이트

마비노기 모바일 PC용 모빙기 애드온과 위젯을 소개하는 정적 사이트입니다. 빌드 단계는 없습니다.

- 게시 주소(예정): https://mobingi-widgets.github.io/
- 게시 소스: `main` 브랜치의 루트(`/`)
- 다운로드 버튼: 모빙기 애드온 최신 정식 릴리스의 `mobingi-addon-full.zip`
  (`https://github.com/mobingi-widgets/mobingi-addon/releases/latest/download/mobingi-addon-full.zip`)

## 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 세 장면: 다운로드 · 위젯 소개 · 설치 안내 |
| `style.css` | 화면 모양 |
| `scenes.js` | 스크롤 위치에 맞춰 위쪽 메뉴의 현재 장면 표시 |
| `assets/` | 앱 아이콘, 예시 데이터로 찍은 화면, 배경 그림 |
| `.nojekyll` | GitHub Pages가 Jekyll 처리 없이 파일을 그대로 내보내게 함 |

## 로컬 미리보기

이 폴더에서 HTTP 서버를 띄우고 브라우저로 엽니다.

```
python -m http.server 8765 --bind 127.0.0.1
```

그다음 http://127.0.0.1:8765/ 를 엽니다. `index.html`을 파일로 바로 열어도 됩니다.

## 그림 규칙

- 화면 그림은 예시 데이터로만 찍습니다. 실제 캐릭터 이름·닉네임·계정 정보를 넣지 않습니다.
- 게임 클라이언트에서 꺼낸 원본 이미지는 올리지 않습니다. 게임 아이콘이 필요하면 새로 그린 SVG를 씁니다.
