// 튜링 테스트 게임 - Firebase 버전

class TuringTestGame {
    constructor() {
        this.roomCode = null;
        this.isTeacher = false;
        this.playerId = null;
        this.pairId = null;
        this.role = null;
        this.humanPosition = null;
        this.questionCount = 0;
        this.maxQuestions = 10;
        this.currentQuestion = null;
        this.lastQuestionCount = 0;
        this.listeners = [];

        this.initializeElements();
        this.bindEvents();
    }

    initializeElements() {
        // Screens
        this.screens = {
            start: document.getElementById('start-screen'),
            createRoom: document.getElementById('create-room-screen'),
            joinRoom: document.getElementById('join-room-screen'),
            studentWaiting: document.getElementById('student-waiting-screen'),
            teacher: document.getElementById('teacher-screen'),
            roleAssigned: document.getElementById('role-assigned-screen'),
            chat: document.getElementById('chat-screen'),
            responder: document.getElementById('responder-screen'),
            decision: document.getElementById('decision-screen'),
            result: document.getElementById('result-screen')
        };

        // Start screen
        this.btnCreateRoom = document.getElementById('btn-create-room');
        this.btnJoinRoom = document.getElementById('btn-join-room');

        // Create room screen
        this.createdRoomCode = document.getElementById('created-room-code');
        this.btnCopyCode = document.getElementById('copy-code-btn');
        this.btnEnterTeacherRoom = document.getElementById('enter-teacher-room-btn');
        this.btnBackToStart = document.getElementById('back-to-start-btn');

        // Join room screen
        this.roomCodeInput = document.getElementById('room-code-input');
        this.btnJoinRoomSubmit = document.getElementById('join-room-btn');
        this.joinError = document.getElementById('join-error');
        this.btnBackToStart2 = document.getElementById('back-to-start-btn-2');

        // Student waiting screen
        this.waitingMessage = document.getElementById('waiting-message');
        this.waitingRoomCode = document.getElementById('waiting-room-code');

        // Teacher screen
        this.teacherRoomCode = document.getElementById('teacher-room-code');
        this.btnCopyCode2 = document.getElementById('copy-code-btn-2');
        this.statTotal = document.getElementById('stat-total');
        this.statWaiting = document.getElementById('stat-waiting');
        this.statPlaying = document.getElementById('stat-playing');
        this.statFinished = document.getElementById('stat-finished');
        this.pairsList = document.getElementById('pairs-list');
        this.resultsSummary = document.getElementById('results-summary');
        this.resultHumanWin = document.getElementById('result-human-win');
        this.resultAiWin = document.getElementById('result-ai-win');
        this.btnResetRoom = document.getElementById('reset-room-btn');

        // Role assigned screen
        this.assignedRoleDisplay = document.getElementById('assigned-role-display');
        this.roleDescription = document.getElementById('role-description');
        this.btnStartGame = document.getElementById('start-game-btn');

        // Chat screen
        this.messagesA = document.getElementById('messages-a');
        this.messagesB = document.getElementById('messages-b');
        this.chatTabs = document.querySelectorAll('.tab-btn');
        this.chatBoxA = document.getElementById('chat-a');
        this.chatBoxB = document.getElementById('chat-b');
        this.questionCounter = document.getElementById('current-question');
        this.questionInput = document.getElementById('question-input');
        this.btnSendQuestion = document.getElementById('send-question-btn');
        this.waitingResponse = document.getElementById('waiting-response');
        this.btnMakeDecision = document.getElementById('make-decision-btn');

        // Responder screen
        this.responderQuestionCount = document.getElementById('responder-question-count');
        this.yourPositionLabel = document.getElementById('your-position-label');
        this.currentQuestionText = document.getElementById('current-question-text');
        this.responderInputArea = document.getElementById('responder-input-area');
        this.responseInput = document.getElementById('response-input');
        this.btnSendResponse = document.getElementById('send-response-btn');
        this.responderWaiting = document.getElementById('responder-waiting');
        this.responseSentMessage = document.getElementById('response-sent-message');

        // Result
        this.resultContent = document.getElementById('result-content');
        this.btnPlayAgain = document.getElementById('play-again-btn');
    }

    bindEvents() {
        this.btnCreateRoom.addEventListener('click', () => this.createRoom());
        this.btnJoinRoom.addEventListener('click', () => this.showScreen('joinRoom'));

        this.btnCopyCode.addEventListener('click', () => this.copyRoomCode());
        this.btnEnterTeacherRoom.addEventListener('click', () => this.enterTeacherScreen());
        this.btnBackToStart.addEventListener('click', () => this.showScreen('start'));

        this.btnJoinRoomSubmit.addEventListener('click', () => this.joinRoom());
        this.roomCodeInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.joinRoom();
        });
        this.btnBackToStart2.addEventListener('click', () => this.showScreen('start'));

        this.btnCopyCode2.addEventListener('click', () => this.copyRoomCode());
        this.btnResetRoom.addEventListener('click', () => this.resetRoom());

        this.btnStartGame.addEventListener('click', () => this.startGameFromRole());

        this.btnSendQuestion.addEventListener('click', () => this.sendQuestion());
        this.questionInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendQuestion();
        });
        this.chatTabs.forEach(tab => {
            tab.addEventListener('click', () => this.switchTab(tab.dataset.target));
        });
        this.btnMakeDecision.addEventListener('click', () => this.showDecisionScreen());

        this.btnSendResponse.addEventListener('click', () => this.sendResponse());
        this.responseInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendResponse();
        });

        document.querySelectorAll('.choice-btn').forEach(btn => {
            btn.addEventListener('click', () => this.makeDecision(btn.dataset.choice));
        });

        this.btnPlayAgain.addEventListener('click', () => this.playAgain());

        window.addEventListener('beforeunload', () => this.cleanup());
    }

    showScreen(screenName) {
        Object.values(this.screens).forEach(screen => screen.classList.remove('active'));
        this.screens[screenName].classList.add('active');
    }

    // ===== Firebase 헬퍼 =====
    roomRef() {
        return database.ref(`rooms/${this.roomCode}`);
    }

    // ===== 방 생성 (선생님) =====
    async createRoom() {
        this.roomCode = this.generateRoomCode();
        this.createdRoomCode.textContent = this.roomCode;
        this.isTeacher = true;

        const roomData = {
            code: this.roomCode,
            createdAt: Date.now(),
            nextPairId: 1
        };

        await this.roomRef().set(roomData);
        this.showScreen('createRoom');
    }

    generateRoomCode() {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let code = '';
        for (let i = 0; i < 4; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }

    copyRoomCode() {
        navigator.clipboard.writeText(this.roomCode).then(() => {
            const btn = event.target;
            btn.textContent = '복사됨!';
            setTimeout(() => btn.textContent = '복사', 2000);
        });
    }

    enterTeacherScreen() {
        this.teacherRoomCode.textContent = this.roomCode;
        this.showScreen('teacher');
        this.setupTeacherListeners();
    }

    // ===== 방 참가 (학생) =====
    async joinRoom() {
        const code = this.roomCodeInput.value.trim().toUpperCase();
        if (code.length < 4) {
            this.joinError.textContent = '방 코드를 입력해주세요.';
            return;
        }

        const snapshot = await database.ref(`rooms/${code}`).once('value');
        if (!snapshot.exists()) {
            this.joinError.textContent = '존재하지 않는 방입니다.';
            return;
        }

        this.roomCode = code;
        this.isTeacher = false;
        this.playerId = this.generatePlayerId();
        this.joinError.textContent = '';

        // 대기열에 추가
        await database.ref(`rooms/${code}/students/${this.playerId}`).set({
            joinedAt: Date.now()
        });

        // 매칭 시도
        await this.tryMatchStudents();

        this.waitingRoomCode.textContent = this.roomCode;
        this.showScreen('studentWaiting');
        this.setupStudentListeners();
    }

    generatePlayerId() {
        return 'p_' + Math.random().toString(36).substring(2, 8) + '_' + Date.now();
    }

    // ===== 자동 매칭 =====
    async tryMatchStudents() {
        const roomRef = this.roomRef();

        await roomRef.transaction((room) => {
            if (!room) return room;

            const students = room.students || {};
            // joinedAt 기준으로 정렬하여 순서 보장
            const studentIds = Object.keys(students).sort((a, b) => {
                return (students[a].joinedAt || 0) - (students[b].joinedAt || 0);
            });

            while (studentIds.length >= 2) {
                const student1 = studentIds.shift();
                const student2 = studentIds.shift();

                // 먼저 들어온 사람과 나중에 들어온 사람 중 랜덤으로 역할 배정
                // 트랜잭션 내에서 일관성을 위해 pairId 기반 결정
                const pairId = room.nextPairId || 1;
                const isFirstQuestioner = pairId % 2 === 0;

                const roles = isFirstQuestioner
                    ? { questioner: student1, responder: student2 }
                    : { questioner: student2, responder: student1 };

                const humanPosition = pairId % 3 === 0 ? 'a' : 'b';

                if (!room.pairs) room.pairs = {};
                room.pairs[pairId] = {
                    id: pairId,
                    questioner: roles.questioner,
                    responder: roles.responder,
                    humanPosition: humanPosition,
                    status: 'ready',
                    questionCount: 0,
                    createdAt: Date.now()
                };

                delete students[student1];
                delete students[student2];
                room.nextPairId = pairId + 1;
            }

            room.students = students;
            return room;
        });
    }

    // ===== 학생 리스너 =====
    setupStudentListeners() {
        // 매칭 확인
        const pairsRef = database.ref(`rooms/${this.roomCode}/pairs`);
        const pairListener = pairsRef.on('value', (snapshot) => {
            const pairs = snapshot.val() || {};

            for (const pairId in pairs) {
                const pair = pairs[pairId];
                if (pair.questioner === this.playerId || pair.responder === this.playerId) {
                    this.pairId = pairId;
                    this.humanPosition = pair.humanPosition;

                    const role = pair.questioner === this.playerId ? 'questioner' : 'responder';

                    if (this.screens.studentWaiting.classList.contains('active')) {
                        this.showRoleAssigned(role, pairId);
                    }

                    this.setupPairListener();
                    break;
                }
            }
        });
        this.listeners.push({ ref: pairsRef, event: 'value', callback: pairListener });
    }

    setupPairListener() {
        const pairRef = database.ref(`rooms/${this.roomCode}/pairs/${this.pairId}`);

        const listener = pairRef.on('value', (snapshot) => {
            const pair = snapshot.val();
            if (!pair) return;

            // 응답자: 새 질문 확인
            if (this.role === 'responder' && this.screens.responder.classList.contains('active')) {
                if (pair.currentQuestion &&
                    pair.questionCount > this.lastQuestionCount &&
                    !pair.responses?.[pair.humanPosition]) {
                    this.handleNewQuestion(pair);
                }

                if (pair.status === 'finished') {
                    const isCorrect = pair.decision === pair.humanPosition;
                    this.showResult(isCorrect, pair.decision, pair.humanPosition, pair.questionCount);
                }
            }

            // 질문자: 응답 확인
            if (this.role === 'questioner' && this.screens.chat.classList.contains('active')) {
                if (pair.responses?.a && pair.responses?.b &&
                    pair.questionCount > this.questionCount) {
                    this.questionCount = pair.questionCount;
                    this.displayResponses(pair);
                }
            }
        });

        this.listeners.push({ ref: pairRef, event: 'value', callback: listener });
    }

    showRoleAssigned(role, pairId) {
        this.role = role;
        this.pairId = pairId;

        const roleIcon = role === 'questioner' ? '❓' : '💬';
        const roleName = role === 'questioner' ? '질문자' : '응답자';
        const roleDesc = role === 'questioner'
            ? 'A와 B 두 명에게 질문하고, 누가 진짜 인간인지 맞춰보세요!'
            : 'AI와 함께 질문에 답변합니다. 질문자가 당신을 찾지 못하도록 해보세요!';

        this.assignedRoleDisplay.innerHTML = `
            <span class="role-icon-large">${roleIcon}</span>
            <span class="role-name">${roleName}</span>
        `;
        this.roleDescription.textContent = roleDesc;

        this.showScreen('roleAssigned');
    }

    async startGameFromRole() {
        await database.ref(`rooms/${this.roomCode}/pairs/${this.pairId}/status`).set('playing');

        if (this.role === 'questioner') {
            this.showScreen('chat');
            this.addSystemMessage('a', '대화 상대 A와 연결되었습니다.');
            this.addSystemMessage('b', '대화 상대 B와 연결되었습니다.');
        } else {
            this.showScreen('responder');
            const posLabel = this.humanPosition === 'a' ? 'A' : 'B';
            this.yourPositionLabel.textContent = posLabel;
        }
    }

    // ===== 선생님 리스너 =====
    setupTeacherListeners() {
        const roomRef = this.roomRef();

        const listener = roomRef.on('value', (snapshot) => {
            const room = snapshot.val();
            if (!room) return;
            this.updateTeacherScreen(room);
        });

        this.listeners.push({ ref: roomRef, event: 'value', callback: listener });
    }

    updateTeacherScreen(room) {
        const students = room.students || {};
        const pairs = room.pairs || {};

        const studentCount = Object.keys(students).length;
        const pairsList = Object.values(pairs);
        const playingCount = pairsList.filter(p => p.status === 'playing' || p.status === 'ready').length * 2;
        const finishedCount = pairsList.filter(p => p.status === 'finished').length * 2;

        this.statTotal.textContent = studentCount + playingCount + finishedCount;
        this.statWaiting.textContent = studentCount;
        this.statPlaying.textContent = playingCount;
        this.statFinished.textContent = finishedCount;

        if (pairsList.length === 0 && studentCount === 0) {
            this.pairsList.innerHTML = '<p class="no-pairs">아직 참가한 학생이 없습니다</p>';
        } else {
            let html = '';

            if (studentCount > 0) {
                html += `<div class="waiting-students">
                    <span class="waiting-badge">⏳ 대기 중: ${studentCount}명</span>
                </div>`;
            }

            pairsList.forEach(pair => {
                const statusClass = pair.status === 'finished' ? 'finished' :
                                   pair.status === 'playing' ? 'playing' : 'ready';
                const statusText = pair.status === 'finished' ? '완료' :
                                  pair.status === 'playing' ? `진행 중 (${pair.questionCount}/10)` : '준비 중';

                let resultText = '';
                if (pair.status === 'finished' && pair.result) {
                    resultText = pair.result === 'human'
                        ? '<span class="result-badge human">👤 인간 승</span>'
                        : '<span class="result-badge ai">🤖 AI 승</span>';
                }

                html += `
                    <div class="pair-card ${statusClass}">
                        <div class="pair-header">
                            <span class="pair-number">${pair.id}조</span>
                            <span class="pair-status">${statusText}</span>
                        </div>
                        <div class="pair-info">
                            <span>❓ 질문자</span>
                            <span>💬 응답자</span>
                        </div>
                        ${resultText}
                    </div>
                `;
            });

            this.pairsList.innerHTML = html;
        }

        const finishedPairs = pairsList.filter(p => p.status === 'finished');
        if (finishedPairs.length > 0) {
            this.resultsSummary.classList.remove('hidden');
            const humanWins = finishedPairs.filter(p => p.result === 'human').length;
            const aiWins = finishedPairs.filter(p => p.result === 'ai').length;
            this.resultHumanWin.textContent = humanWins;
            this.resultAiWin.textContent = aiWins;
        }
    }

    async resetRoom() {
        if (!confirm('정말 방을 초기화하시겠습니까?')) return;

        await database.ref(`rooms/${this.roomCode}/students`).remove();
        await database.ref(`rooms/${this.roomCode}/pairs`).remove();
        await database.ref(`rooms/${this.roomCode}/nextPairId`).set(1);

        this.resultsSummary.classList.add('hidden');
    }

    // ===== 질문자 기능 =====
    async sendQuestion() {
        const question = this.questionInput.value.trim();
        if (!question) return;

        const pairRef = database.ref(`rooms/${this.roomCode}/pairs/${this.pairId}`);

        await pairRef.transaction((pair) => {
            if (!pair) return pair;
            pair.questionCount = (pair.questionCount || 0) + 1;
            pair.currentQuestion = question;
            pair.responses = { a: null, b: null };
            return pair;
        });

        const snapshot = await pairRef.once('value');
        const pair = snapshot.val();

        this.questionCount = pair.questionCount;
        this.questionCounter.textContent = this.questionCount;
        this.questionInput.value = '';

        this.addMessage('a', question, 'sent', '나');
        this.addMessage('b', question, 'sent', '나');

        this.questionInput.disabled = true;
        this.btnSendQuestion.disabled = true;
        this.waitingResponse.classList.remove('hidden');

        this.lastQuestionCount = pair.questionCount;
    }

    switchTab(target) {
        this.chatTabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.target === target);
        });
        this.chatBoxA.classList.toggle('active', target === 'a');
        this.chatBoxB.classList.toggle('active', target === 'b');
    }

    addMessage(target, text, type, sender = '') {
        const messagesContainer = target === 'a' ? this.messagesA : this.messagesB;
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;

        let html = '';
        if (sender) html += `<div class="sender">${sender}</div>`;
        html += `<div class="bubble">${this.escapeHtml(text)}</div>`;

        messageDiv.innerHTML = html;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    addSystemMessage(target, text) {
        const messagesContainer = target === 'a' ? this.messagesA : this.messagesB;
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message system';
        messageDiv.innerHTML = `<div class="bubble" style="background: rgba(0,212,255,0.2); text-align: center; font-size: 0.9rem;">${text}</div>`;
        messagesContainer.appendChild(messageDiv);
    }

    // ===== 응답자 기능 =====
    handleNewQuestion(pair) {
        this.responderQuestionCount.textContent = pair.questionCount;
        this.currentQuestionText.textContent = pair.currentQuestion;
        this.currentQuestion = pair.currentQuestion;
        this.lastQuestionCount = pair.questionCount;

        this.responderWaiting.classList.add('hidden');
        this.responderInputArea.classList.remove('hidden');
        this.responseSentMessage.classList.add('hidden');
        this.responseInput.focus();
    }

    async sendResponse() {
        const response = this.responseInput.value.trim();
        if (!response) return;

        const pairRef = database.ref(`rooms/${this.roomCode}/pairs/${this.pairId}`);
        const snapshot = await pairRef.once('value');
        const pair = snapshot.val();

        const humanPos = pair.humanPosition;
        const aiPos = humanPos === 'a' ? 'b' : 'a';
        const aiResponse = this.generateAIResponse(pair.currentQuestion);

        await pairRef.child('responses').set({
            [humanPos]: response,
            [aiPos]: aiResponse
        });

        this.responseInput.value = '';
        this.responderInputArea.classList.add('hidden');
        this.responseSentMessage.classList.remove('hidden');
    }

    // ===== AI 응답 =====
    generateAIResponse(question) {
        const q = question.toLowerCase();

        if (q.includes('기분') || q.includes('느낌') || q.includes('감정') || q.includes('어때')) {
            return this.randomPick([
                '오늘은 좀 피곤하네요. 어젯밤에 잠을 못 자서요.',
                '그냥 평범해요. 특별한 건 없고요.',
                '좀 심심한데, 이렇게 대화하니까 좋네요 ㅎㅎ',
                '음... 딱히 뭐라 말하기 어렵네요. 그냥 무덤덤?',
                '오늘 기분 좋아요! 날씨가 좋아서 그런가',
                '약간 졸리긴 한데 괜찮아요~'
            ]);
        }

        if (q.includes('취미') || q.includes('좋아하') || q.includes('관심사') || q.includes('뭐해')) {
            return this.randomPick([
                '저는 음악 듣는 거 좋아해요. 요즘 K-pop 많이 들어요.',
                '게임 좋아해요. 요즘은 발로란트 하는데 잘 못해요 ㅠㅠ',
                '넷플릭스 보는 거요? 최근에 본 드라마 되게 재밌었어요.',
                '유튜브 보는 거요 ㅋㅋ 시간 순삭됨',
                '산책하는 거 좋아해요. 생각 정리도 되고'
            ]);
        }

        if (q.includes('나이') || q.includes('몇 살') || q.includes('어디 살') || q.includes('직업') || q.includes('학교') || q.includes('학년')) {
            return this.randomPick([
                '음... 그건 좀 개인적인 질문 아닌가요?',
                '비밀이에요~ 맞춰보세요 ㅎㅎ',
                '그런 건 왜 궁금해요? ㅋㅋ',
                '그건 좀... 개인정보라서요 ㅋㅋ',
                '에이~ 그건 비밀이에요!'
            ]);
        }

        if (q.includes('+') || q.includes('더하기') || q.includes('곱하기') || q.includes('계산') || /\d+.*[\+\-\*\/].*\d+/.test(q)) {
            return this.randomPick([
                '음... 잠깐만요... 솔직히 암산 못해요 ㅋㅋ',
                '에이 갑자기 수학 문제요? ㅋㅋㅋ',
                '아 수학 싫어하는데... 잠시만요',
                '헐 갑자기 시험보는 느낌이에요 ㅋㅋ'
            ]);
        }

        if (q.includes('ai') || q.includes('로봇') || q.includes('인공지능') || q.includes('컴퓨터') || q.includes('기계') || q.includes('사람')) {
            return this.randomPick([
                '당연히 사람이죠 ㅋㅋ 왜요? 제가 이상해 보여요?',
                '에이~ 저 사람이에요! 의심하지 마세요 ㅎㅎ',
                '로봇이면 이렇게 대화할 수 있겠어요? ㅋㅋ',
                'ㅋㅋㅋㅋ 제가 로봇처럼 보여요?',
                '사람이에요 당연히! 왜 의심해요 ㅠㅠ'
            ]);
        }

        if (q.includes('음식') || q.includes('먹') || q.includes('배고') || q.includes('맛')) {
            return this.randomPick([
                '저는 파스타 좋아해요! 크림파스타가 제일 맛있어요.',
                '치킨이요! 양념반 후라이드반 ㅎㅎ',
                '떡볶이요! 맵찔이라서 약간 맵게요 ㅋㅋ',
                '삼겹살이요~ 지금 먹고 싶어졌어요'
            ]);
        }

        if (q.includes('오늘') || q.includes('뭐 했') || q.includes('어제') || q.includes('뭐했')) {
            return this.randomPick([
                '오늘은 그냥 집에서 쉬었어요.',
                '친구 만나고 왔어요! 카페 갔다가요.',
                '그냥 집에서 뒹굴뒹굴했어요 ㅎㅎ',
                '늦잠 자고 이제 일어났어요 ㅋㅋ'
            ]);
        }

        return this.randomPick([
            '음... 그건 좀 생각해봐야 할 것 같아요.',
            '재밌는 질문이네요 ㅎㅎ 글쎄요...',
            '그건 잘 모르겠는데요? 왜 물어보세요?',
            '음 그냥 그래요~ 특별한 건 없어요.',
            'ㅋㅋㅋ 갑자기요? 음... 잘 모르겠어요',
            '그건 왜 궁금해요?',
            '잘 모르겠는데요?? 다른 거 물어봐요'
        ]);
    }

    randomPick(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    // ===== 응답 표시 =====
    displayResponses(pair) {
        this.waitingResponse.classList.add('hidden');
        this.questionInput.disabled = false;
        this.btnSendQuestion.disabled = false;

        if (pair.responses.a) {
            this.addMessage('a', pair.responses.a, 'received', '대화 상대 A');
        }
        if (pair.responses.b) {
            this.addMessage('b', pair.responses.b, 'received', '대화 상대 B');
        }

        if (pair.questionCount >= 3) {
            this.btnMakeDecision.classList.remove('hidden');
        }

        if (pair.questionCount >= this.maxQuestions) {
            this.showDecisionScreen();
        }
    }

    // ===== 판정 =====
    showDecisionScreen() {
        this.showScreen('decision');
    }

    async makeDecision(choice) {
        const pairRef = database.ref(`rooms/${this.roomCode}/pairs/${this.pairId}`);
        const snapshot = await pairRef.once('value');
        const pair = snapshot.val();

        const result = choice === pair.humanPosition ? 'human' : 'ai';

        await pairRef.update({
            decision: choice,
            status: 'finished',
            result: result
        });

        const isCorrect = choice === pair.humanPosition;
        this.showResult(isCorrect, choice, pair.humanPosition, pair.questionCount);
    }

    showResult(isCorrect, userChoice, humanPosition, questionCount) {
        this.showScreen('result');

        const humanLabel = humanPosition === 'a' ? 'A' : 'B';
        const aiLabel = humanPosition === 'a' ? 'B' : 'A';

        if (this.role === 'questioner') {
            if (isCorrect) {
                this.resultContent.innerHTML = `
                    <div class="result-icon">🎉</div>
                    <h2 class="result-title success">정답입니다!</h2>
                    <p class="result-message">
                        당신은 ${questionCount}번의 질문만에 인간을 찾아냈습니다!<br><br>
                        <strong>"아직 컴퓨터는 인공지능이 되기에 멀었다"</strong><br><br>
                        인간의 직관과 판단력이 AI를 구분해냈습니다.
                    </p>
                    <div class="result-reveal">
                        <p><strong>대화 상대 ${humanLabel}</strong> = 👤 인간</p>
                        <p><strong>대화 상대 ${aiLabel}</strong> = 🤖 AI</p>
                    </div>
                `;
            } else {
                this.resultContent.innerHTML = `
                    <div class="result-icon">🤖</div>
                    <h2 class="result-title fail">AI를 선택했습니다!</h2>
                    <p class="result-message">
                        당신은 AI를 인간이라고 판단했습니다.<br><br>
                        <strong>"사람만큼 생각할 수 있는 인공지능이 되었다"</strong><br><br>
                        AI가 튜링 테스트를 통과했습니다!
                    </p>
                    <div class="result-reveal">
                        <p><strong>대화 상대 ${humanLabel}</strong> = 👤 인간</p>
                        <p><strong>대화 상대 ${aiLabel}</strong> = 🤖 AI</p>
                    </div>
                `;
            }
        } else {
            if (isCorrect) {
                this.resultContent.innerHTML = `
                    <div class="result-icon">😢</div>
                    <h2 class="result-title fail">들켰습니다!</h2>
                    <p class="result-message">
                        질문자가 당신(인간)을 정확히 찾아냈습니다.<br><br>
                        <strong>"아직 컴퓨터는 인공지능이 되기에 멀었다"</strong>
                    </p>
                `;
            } else {
                this.resultContent.innerHTML = `
                    <div class="result-icon">🎉</div>
                    <h2 class="result-title success">성공!</h2>
                    <p class="result-message">
                        질문자가 AI를 인간이라고 착각했습니다!<br><br>
                        <strong>"사람만큼 생각할 수 있는 인공지능이 되었다"</strong>
                    </p>
                `;
            }
        }
    }

    async playAgain() {
        this.cleanup();

        this.playerId = this.generatePlayerId();
        this.pairId = null;
        this.role = null;
        this.humanPosition = null;
        this.questionCount = 0;
        this.currentQuestion = null;
        this.lastQuestionCount = 0;

        // UI 초기화
        this.messagesA.innerHTML = '';
        this.messagesB.innerHTML = '';
        this.questionCounter.textContent = '0';
        this.responderQuestionCount.textContent = '0';
        this.questionInput.value = '';
        this.responseInput.value = '';
        this.btnMakeDecision.classList.add('hidden');
        this.waitingResponse.classList.add('hidden');
        this.currentQuestionText.textContent = '질문을 기다리는 중...';
        this.responderInputArea.classList.add('hidden');
        this.responderWaiting.classList.remove('hidden');
        this.responseSentMessage.classList.add('hidden');
        this.switchTab('a');

        // 대기열에 추가
        await database.ref(`rooms/${this.roomCode}/students/${this.playerId}`).set({
            joinedAt: Date.now()
        });

        await this.tryMatchStudents();

        this.waitingRoomCode.textContent = this.roomCode;
        this.showScreen('studentWaiting');
        this.setupStudentListeners();
    }

    // ===== 정리 =====
    cleanup() {
        this.listeners.forEach(({ ref, event, callback }) => {
            ref.off(event, callback);
        });
        this.listeners = [];
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// 게임 시작
document.addEventListener('DOMContentLoaded', () => {
    window.game = new TuringTestGame();
});
