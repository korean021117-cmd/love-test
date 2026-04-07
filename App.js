import { useState, useEffect } from "react";

const questions = [
  {
    q: "썸 타는 사람이 있는데 먼저 연락이 없다면?",
    a: [
      "내가 먼저 연락해서 분위기를 이어간다",
      "조금 기다려보고 먼저 연락한다",
      "상대 반응 보고 판단한다",
      "굳이 먼저 연락하지 않는다",
    ],
  },
  {
    q: "카톡 답장이 늦게 오면?",
    a: [
      "왜 늦었는지 계속 신경 쓰인다",
      "바쁜가 보다 이해하려 한다",
      "나도 텀을 맞춘다",
      "별 생각 없다",
    ],
  },
  {
    q: "연인이 표현이 줄어든 것 같을 때?",
    a: [
      "직접적으로 서운함을 말한다",
      "은근히 표현을 유도한다",
      "그럴 수도 있다고 생각한다",
      "나도 점점 식는다",
    ],
  },
  {
    q: "데이트 약속이 취소됐다면?",
    a: [
      "서운해서 이유를 꼭 듣는다",
      "아쉽지만 이해한다",
      "다른 일정 잡는다",
      "오히려 편하다",
    ],
  },
  {
    q: "연인이 이성과 단둘이 만난다면?",
    a: [
      "솔직히 불편해서 말한다",
      "괜찮은 척하지만 신경 쓰인다",
      "믿으니까 괜찮다",
      "전혀 관심 없다",
    ],
  },
  {
    q: "연애 초반 연락 스타일은?",
    a: [
      "계속 이어지는 연락",
      "적당히 자주",
      "필요할 때만",
      "거의 안 해도 괜찮다",
    ],
  },
  {
    q: "싸웠을 때 행동은?",
    a: ["바로 풀고 싶다", "시간 두고 대화", "상대 반응 본다", "피한다"],
  },
  {
    q: "연인이 친구를 더 우선하면?",
    a: [
      "서운함 바로 표현",
      "참다가 말한다",
      "이해하려 한다",
      "나도 신경 끊는다",
    ],
  },
  {
    q: "연인이 하루 종일 연락이 없다면?",
    a: [
      "서운함 + 걱정",
      "이해하지만 기분 안 좋음",
      "신경 안 쓰려 한다",
      "아무 느낌 없음",
    ],
  },
  {
    q: "권태기가 온 것 같다면?",
    a: ["노력해서 극복", "시간 지나길 기다림", "자연스럽게 식음", "정리 고려"],
  },
  {
    q: "연애 중 스트레스는?",
    a: ["감정 문제", "소통 부족", "지루함", "간섭"],
  },
  {
    q: "상대 마음이 헷갈릴 때?",
    a: ["직접 확인", "행동 보고 판단", "깊게 생각 안 함", "관심 줄임"],
  },
  {
    q: "이별을 고민하는 순간은?",
    a: [
      "감정 식었을 때",
      "노력해도 안 바뀔 때",
      "재미 없을 때",
      "혼자가 더 편할 때",
    ],
  },
  {
    q: "연애에서 나의 우선순위는?",
    a: ["연애 중심", "균형", "자유", "나 자신"],
  },
  {
    q: "질투를 느끼면?",
    a: ["바로 표현", "참는다", "장난으로 표현", "신경 안 씀"],
  },
  {
    q: "연애 감정 기복은?",
    a: ["많다", "보통", "적다", "거의 없다"],
  },
  {
    q: "상대가 집착하면?",
    a: ["부담스럽다고 말함", "거리 둔다", "맞춰준다", "귀찮다"],
  },
  {
    q: "결혼에 대한 생각은?",
    a: ["자연스러운 과정", "조건 맞으면", "잘 모르겠다", "필요 없다"],
  },
];

const results = {
  A: "🔥 감정 몰입형\n연애에 깊게 빠지는 스타일",
  B: "🌿 균형형\n안정적인 관계를 선호",
  C: "🎈 자유형\n자기 삶 중심 연애",
  D: "🧊 거리형\n감정 소비 최소화",

  AB: "💞 이상적 연애형\n감정+안정 완벽 조합",
  AC: "✨ 감정 자유형\n빠르게 사랑, 빠르게 식음",
  BD: "🛡 신중 안정형\n천천히 깊어지는 관계",
  CD: "🌙 독립 연애형\n혼자가 편한 스타일",
};

export default function App() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    setStep(-1);
    setAnswers([]);
  }, []);

  const handleAnswer = (i) => {
    setAnswers([...answers, i]);
    setStep(step + 1);
  };

  const getResult = () => {
    const map = ["A", "B", "C", "D"];
    const count = { A: 0, B: 0, C: 0, D: 0 };

    answers.forEach((i) => count[map[i]]++);

    const sorted = Object.entries(count).sort((a, b) => b[1] - a[1]);
    const [top, second] = [sorted[0], sorted[1]];

    if (top[1] >= second[1] + 3) return top[0];

    const combo = top[0] + second[0];
    if (results[combo]) return combo;

    const reverse = second[0] + top[0];
    if (results[reverse]) return reverse;

    return top[0];
  };

  const share = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("링크 복사됨 😎 친구에게 보내세요!");
  };

  const progress = Math.round((answers.length / questions.length) * 100);

  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #ff758c, #ff7eb3)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
    },
    card: {
      background: "#fff",
      borderRadius: 20,
      padding: 20,
      width: "100%",
      maxWidth: 420,
    },
    button: {
      width: "100%",
      padding: 14,
      marginTop: 10,
      borderRadius: 12,
      border: "none",
      background: "#f1f1f1",
    },
    primaryBtn: {
      width: "100%",
      padding: 14,
      marginTop: 10,
      borderRadius: 12,
      border: "none",
      background: "#ff4d6d",
      color: "#fff",
    },
    progressBg: {
      width: "100%",
      height: 8,
      background: "#eee",
      borderRadius: 10,
    },
    progressBar: {
      height: "100%",
      background: "#ff758c",
      borderRadius: 10,
    },
  };

  // 시작 화면
  if (step === -1) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h2>💘 연애 심리 테스트</h2>
          <p>당신의 연애 스타일을 알아보세요</p>
          <button style={styles.primaryBtn} onClick={() => setStep(0)}>
            시작하기
          </button>
        </div>
      </div>
    );
  }

  // 결과 화면
  if (answers.length === questions.length) {
    const type = getResult();
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h2>💘 당신의 연애 유형</h2>
          <p style={{ whiteSpace: "pre-line" }}>{results[type]}</p>

          <button style={styles.primaryBtn} onClick={share}>
            📤 공유하기
          </button>

          <button
            style={styles.button}
            onClick={() => {
              setStep(-1);
              setAnswers([]);
            }}
          >
            🔄 다시하기
          </button>
        </div>
      </div>
    );
  }

  const current = questions[answers.length];

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.progressBg}>
          <div style={{ ...styles.progressBar, width: progress + "%" }} />
        </div>
        <p style={{ textAlign: "right" }}>{progress}%</p>

        <h3>
          Q{answers.length + 1}. {current.q}
        </h3>

        {current.a.map((text, i) => (
          <button key={i} style={styles.button} onClick={() => handleAnswer(i)}>
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}
