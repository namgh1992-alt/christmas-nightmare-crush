# 온투의 크리스마스 수호대: 다섯 개의 악몽

초등 수업용 크리스마스 포격 게임입니다. 산타와 루돌프 수호대가 다섯 나이트메어를 물리치고 잠든 아이 머리맡에 선물을 놓아요.

- 플레이: https://namgh1992-alt.github.io/christmas-nightmare-crush/
- 이전 버전(산타의 악몽 사냥): https://namgh1992-alt.github.io/christmas-nightmare-crush/v1/

## 구성
- `index.html` : 게임 본체 (HTML·CSS·JS)
- `a/` : 압축한 WebP 그림 (파일 이름에 내용 해시가 붙어 있어 새로 올리면 바로 새 그림이 반영돼요)
- `.nojekyll` : 깃허브 페이지가 파일을 그대로 내보내도록 하는 설정

## 업데이트 방법
작업 폴더에서 `python3 build.py --web` → 생성된 `dist/` 안의 내용으로 이 저장소를 바꿔 올리면 됩니다.
진행 상황은 각 기기 브라우저(localStorage)에 저장돼요.
