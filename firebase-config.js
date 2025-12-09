// Firebase 설정
// ⚠️ 아래 설정을 본인의 Firebase 프로젝트 설정으로 변경하세요!
// Firebase Console (https://console.firebase.google.com) 에서 확인할 수 있습니다.

  const firebaseConfig = {
    apiKey: "AIzaSyAQFAh_Axl_6fFpBE84yxAGxa9gnEMgV1o",
    authDomain: "turingtest-8448f.firebaseapp.com",
    databaseURL: "https://turingtest-8448f-default-rtdb.firebaseio.com",
    projectId: "turingtest-8448f",
    storageBucket: "turingtest-8448f.firebasestorage.app",
    messagingSenderId: "1045229499864",
    appId: "1:1045229499864:web:1b6775b35f29350907aead",
    measurementId: "G-FQT68WSKRV"
  };

// Firebase 초기화
firebase.initializeApp(firebaseConfig);

// Database 참조
const database = firebase.database();
