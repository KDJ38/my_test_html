// 1. 전역 상태 및 DOM 요소 정의 (보강된 부분)
// HTML 요소를 변수에 할당하여 재사용성을 높입니다.
const messageElement = document.getElementById('message');
const counterElement = document.getElementById('counter');
const actionButton = document.getElementById('action-button');

let isOriginalText = true;
let clickCount = 0;

// 배경색 배열: 토글될 두 가지 색상 조합
const backgroundColors = [
    'linear-gradient(135deg, #6dd5ed, #2193b0)', // 파란색 그라데이션
    'linear-gradient(135deg, #f7ff00, #db36a4)'  // 노랑-핑크 그라데이션
];
let colorIndex = 0;


// 2. 기능별 함수 정의

/**
 * 배경색을 다음 색상으로 토글하고 적용합니다.
 */
function updateBackground() {
    colorIndex = (colorIndex + 1) % backgroundColors.length;
    document.body.style.background = backgroundColors[colorIndex];
}

/**
 * 클릭 카운트를 증가시키고 화면에 표시합니다.
 */
function updateCounter() {
    clickCount++;
    counterElement.textContent = `클릭 횟수: ${clickCount}회`;
}

/**
 * 텍스트를 변경하고 부드러운 애니메이션 효과를 적용합니다.
 */
function animateAndChangeText() {
    // 1단계: 사라지는 애니메이션 (크기 축소 및 투명도 감소)
    messageElement.style.opacity = '0';
    messageElement.style.transform = 'scale(0.8)';

    // 0.3초 후 (CSS transition 시간과 일치) 텍스트를 변경하고 나타나게 합니다.
    setTimeout(() => {
        // 2단계: 텍스트 변경
        if (isOriginalText) {
            messageElement.textContent = '🌈 우와! 멋지게 변경되었어요!';
        } else {
            messageElement.textContent = '✨ Welcome! 버튼을 눌러 마법을 시작하세요.';
        }
        isOriginalText = !isOriginalText; // 상태 전환

        // 3단계: 나타나는 애니메이션 (원래 크기로 돌아오고 투명도 복구)
        messageElement.style.opacity = '1';
        messageElement.style.transform = 'scale(1)';
    }, 300);
}

/**
 * 버튼 클릭 시 실행되는 메인 액션 함수입니다.
 */
function mainAction() {
    animateAndChangeText(); // 텍스트 변경 및 애니메이션
    updateBackground();     // 배경색 토글
    updateCounter();        // 카운터 증가 및 표시
}


// 3. 이벤트 리스너 등록 (가장 보강된 부분)

// DOMContentLoaded 이벤트 리스너를 사용하여 HTML 문서가 완전히 로드된 후 코드가 실행되도록 보장합니다.
document.addEventListener('DOMContentLoaded', () => {
    // HTML onlick 속성 대신 JavaScript로 이벤트 리스너를 등록합니다.
    actionButton.addEventListener('click', mainAction);
});