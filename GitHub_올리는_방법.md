# GitHub 입구 페이지 파일 (https://scp1357.github.io/kids/)

카카오톡 미리보기 그림과 휴대폰 홈 화면 아이콘이 있는 입구 페이지예요. 열면 홈 웹앱(`…AKfycbxFahRF…/exec`)이 화면 가득 열려요.

## 들어 있는 파일 (7개 모두 `kids` 저장소 맨 바깥에 둬요)
| 파일 | 하는 일 |
|---|---|
| `index.html` | 입구 페이지. 홈 웹앱 주소가 들어 있어요 |
| `share.png` | 카카오톡·문자로 공유할 때 보이는 미리보기 그림 (1200×600) |
| `favicon.png` | 브라우저 탭 아이콘 |
| `icon-180.png` | 아이폰 ‘홈 화면에 추가’ 아이콘 |
| `icon-192.png`, `icon-512.png` | 안드로이드 ‘홈 화면에 추가’ 아이콘 |
| `manifest.webmanifest` | 안드로이드 앱 이름(유치부)과 아이콘 정보 |

아이콘은 드라이브의 icon.png(새싹 그림)로 만들었어요.

## 올리는 방법
1. github.com에 로그인해서 **scp1357/kids** 저장소를 열어요.
2. **Add file → Upload files**를 누르고, 이 7개 파일을 한꺼번에 끌어다 놓아요.
   같은 이름의 파일은 새 파일로 바뀌어요.
3. 아래 **Commit changes**를 눌러요.
4. 1~2분 뒤 https://scp1357.github.io/kids/ 를 열어 확인해요.

## 처음 만드는 경우
1. **New repository** → 이름 `kids` → **Public** → **Create repository**.
2. 위 ‘올리는 방법’ 2~3번으로 파일 7개를 올려요.
3. 저장소 **Settings → Pages**에서 Source는 **Deploy from a branch**, Branch는 **main**, 폴더는 **/(root)**로 고르고 **Save**를 눌러요.
   (/(root)는 ‘저장소 맨 바깥 폴더’라는 뜻이에요. 파일을 폴더 안에 넣지 않았으면 이걸 고르면 돼요.)

## 바뀐 것이 바로 안 보이면
- **카카오톡 미리보기:** 카카오톡은 미리보기를 한동안 저장해 둬요. https://developers.kakao.com/tool/debugger/sharing 에서 주소를 넣고 ‘캐시 초기화’를 누르면 새 그림이 나와요.
- **홈 화면 아이콘:** 이미 추가한 아이콘은 저절로 바뀌지 않아요. 지우고 다시 ‘홈 화면에 추가’해 주세요.
