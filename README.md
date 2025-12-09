# 튜링 테스트 게임

학급에서 사용할 수 있는 튜링 테스트 웹 게임입니다.

## 배포 방법

### 1단계: Firebase 프로젝트 생성

1. [Firebase Console](https://console.firebase.google.com)에 접속
2. "프로젝트 추가" 클릭
3. 프로젝트 이름 입력 (예: turing-test-game)
4. Google Analytics는 선택사항 (비활성화 가능)
5. 프로젝트 생성 완료

### 2단계: Realtime Database 설정

1. Firebase Console 좌측 메뉴에서 "Realtime Database" 클릭
2. "데이터베이스 만들기" 클릭
3. 위치 선택 (아시아가 가까움)
4. **테스트 모드로 시작** 선택 (나중에 규칙 수정)
5. 데이터베이스 생성 완료

### 3단계: 웹 앱 등록 및 설정값 가져오기

1. Firebase Console 프로젝트 개요에서 웹 아이콘(</>) 클릭
2. 앱 닉네임 입력 (예: turing-test-web)
3. Firebase Hosting은 체크 안해도 됨
4. "앱 등록" 클릭
5. 표시되는 firebaseConfig 값 복사

### 4단계: firebase-config.js 수정

`firebase-config.js` 파일을 열고 YOUR_로 시작하는 값들을 실제 값으로 변경:

```javascript
const firebaseConfig = {
    apiKey: "실제_API_KEY",
    authDomain: "실제_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://실제_PROJECT_ID-default-rtdb.firebaseio.com",
    projectId: "실제_PROJECT_ID",
    storageBucket: "실제_PROJECT_ID.appspot.com",
    messagingSenderId: "실제_SENDER_ID",
    appId: "실제_APP_ID"
};
```

### 5단계: GitHub에 업로드

```bash
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### 6단계: Render.com 배포

1. [Render.com](https://render.com) 회원가입/로그인
2. "New" → "Static Site" 선택
3. GitHub 연결 및 저장소 선택
4. 설정:
   - Name: turing-test (원하는 이름)
   - Branch: main
   - Root Directory: (비워둠)
   - Build Command: (비워둠)
   - Publish Directory: `.`
5. "Create Static Site" 클릭
6. 배포 완료 후 제공되는 URL로 접속

## 사용 방법

### 선생님
1. "학급 방 만들기" 클릭
2. 생성된 방 코드를 학생들에게 공유
3. "모니터링 화면으로" 클릭하여 진행 상황 확인

### 학생
1. "학급 방 참가" 클릭
2. 선생님이 알려준 방 코드 입력
3. 자동으로 짝이 매칭되면 역할 배정
4. 게임 진행!

## 게임 규칙

- 질문자: A와 B에게 질문하고 누가 인간인지 맞추기
- 응답자: AI와 함께 질문에 답변하기
- 최대 10번의 질문 후 판정
- AI가 인간처럼 대답해서 질문자를 속이면 AI 승리!
