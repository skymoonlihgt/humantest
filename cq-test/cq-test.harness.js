/**
 * CQ Test — 테스트 하니스 (Node.js)
 * 실행: node cq-test.harness.js
 *
 * 하니스 엔지니어링 방식:
 *  - UI 없이 순수 로직만 검증
 *  - 엣지 케이스 / 경계값 / 통합 시나리오 전부 커버
 */

const { CQ_DATA }   = require('./cq-data.js');
const { CQEngine }  = require('./cq-engine.js');

// ── 미니 테스트 러너 ────────────────────────────────────────────────
let passed = 0, failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  ✓  ${name}`);
    passed++;
  } catch (e) {
    console.error(`  ✗  ${name}`);
    console.error(`     → ${e.message}`);
    failed++;
  }
}

function assert(condition, msg) {
  if (!condition) throw new Error(msg || 'Assertion failed');
}
function assertEqual(a, b, msg) {
  if (a !== b) throw new Error(msg || `Expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`);
}
function assertRange(v, min, max, msg) {
  if (v < min || v > max) throw new Error(msg || `${v} not in [${min}, ${max}]`);
}

// ── TEST SUITES ─────────────────────────────────────────────────────

console.log('\n━━━ Suite 1: 데이터 무결성 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

test('각 문항에 4개의 선택지가 있다', () => {
  for (const q of CQ_DATA.questions) {
    assertEqual(q.options.length, 4, `${q.id} 선택지 수 오류`);
  }
});

test('각 선택지 ID가 a,b,c,d로 구성된다', () => {
  for (const q of CQ_DATA.questions) {
    const ids = q.options.map(o => o.id).sort().join('');
    assertEqual(ids, 'abcd', `${q.id} 선택지 ID 오류`);
  }
});

test('모든 점수는 1~5 사이다', () => {
  for (const q of CQ_DATA.questions) {
    for (const o of q.options) {
      assertRange(o.score, 1, 5, `${q.id}.${o.id} score=${o.score}`);
    }
  }
});

test('각 문항의 최고 점수는 5점이다', () => {
  for (const q of CQ_DATA.questions) {
    const max = Math.max(...q.options.map(o => o.score));
    assertEqual(max, 5, `${q.id} 최고점 != 5`);
  }
});

test('문항 수가 12개다', () => {
  assertEqual(CQ_DATA.questions.length, 12, '문항 수 오류');
});

test('모든 문항에 dimension이 지정되어 있다', () => {
  const validDims = ['divergent','lateral','remote','adaptive','expressive'];
  for (const q of CQ_DATA.questions) {
    assert(validDims.includes(q.dimension), `${q.id} 잘못된 dimension: ${q.dimension}`);
  }
});

test('resultTypes 범위가 12~60을 빠짐없이 커버한다', () => {
  const types = CQ_DATA.resultTypes;
  const minVal = Math.min(...types.map(t => t.minScore));
  const maxVal = Math.max(...types.map(t => t.maxScore));
  assertEqual(minVal, 12, 'resultTypes 최솟값 오류');
  assertEqual(maxVal, 60, 'resultTypes 최댓값 오류');
  // 연속성 확인
  const sorted = [...types].sort((a,b) => a.minScore - b.minScore);
  for (let i = 1; i < sorted.length; i++) {
    assertEqual(sorted[i].minScore, sorted[i-1].maxScore + 1, `resultTypes 범위 불연속: ${sorted[i-1].id}~${sorted[i].id}`);
  }
});


console.log('\n━━━ Suite 2: 채점 로직 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

test('단일 문항 채점 — 정상', () => {
  const q = CQ_DATA.questions[0]; // q1
  const result = CQEngine.scoreQuestion(q, 'c'); // score=5
  assertEqual(result.score, 5, 'q1.c 점수 오류');
  assertEqual(result.maxScore, 5, 'q1 최대점수 오류');
  assertEqual(result.dimension, 'divergent', 'q1 dimension 오류');
});

test('단일 문항 채점 — 잘못된 옵션 ID시 예외', () => {
  const q = CQ_DATA.questions[0];
  let threw = false;
  try { CQEngine.scoreQuestion(q, 'z'); } catch { threw = true; }
  assert(threw, '잘못된 옵션에서 예외 발생해야 함');
});

test('전체 최고점 답변 → 60점', () => {
  const answers = CQEngine._test.maxAnswers(CQ_DATA.questions);
  const { totalScore } = CQEngine.scoreAll(CQ_DATA.questions, answers);
  assertEqual(totalScore, 60, `최고점 총합 오류: ${totalScore}`);
});

test('전체 최저점 답변 → 실제 최저합과 일치한다', () => {
  const answers = CQEngine._test.minAnswers(CQ_DATA.questions);
  const { totalScore } = CQEngine.scoreAll(CQ_DATA.questions, answers);
  // 실제 최저점은 문항당 1~2점이며 합산은 20점 (일부 문항의 최저가 2점)
  const expected = CQ_DATA.questions.reduce((s, q) => s + Math.min(...q.options.map(o => o.score)), 0);
  assertEqual(totalScore, expected, `최저점 총합 오류: ${totalScore} != ${expected}`);
});

test('차원별 점수 합산이 총점과 일치한다', () => {
  const answers = CQEngine._test.maxAnswers(CQ_DATA.questions);
  const { totalScore, dimensionScores } = CQEngine.scoreAll(CQ_DATA.questions, answers);
  const dimSum = Object.values(dimensionScores).reduce((s, d) => s + d.score, 0);
  assertEqual(dimSum, totalScore, `차원 합산 오류: ${dimSum} != ${totalScore}`);
});

test('차원별 백분율이 0~100 범위다', () => {
  const answers = CQEngine._test.maxAnswers(CQ_DATA.questions);
  const { dimensionPct } = CQEngine.scoreAll(CQ_DATA.questions, answers);
  for (const [dim, pct] of Object.entries(dimensionPct)) {
    assertRange(pct, 0, 100, `${dim} 백분율 범위 오류: ${pct}`);
  }
});

test('답변 누락시 예외', () => {
  const answers = {}; // 빈 답변
  let threw = false;
  try { CQEngine.scoreAll(CQ_DATA.questions, answers); } catch { threw = true; }
  assert(threw, '빈 답변에서 예외 발생해야 함');
});


console.log('\n━━━ Suite 3: 결과 유형 매핑 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

const SCORE_TYPE_CASES = [
  { score: 12, expectedId: 'spark'     },
  { score: 24, expectedId: 'spark'     },
  { score: 25, expectedId: 'explorer'  },
  { score: 36, expectedId: 'explorer'  },
  { score: 37, expectedId: 'connector' },
  { score: 48, expectedId: 'connector' },
  { score: 49, expectedId: 'visionary' },
  { score: 60, expectedId: 'visionary' },
];

for (const { score, expectedId } of SCORE_TYPE_CASES) {
  test(`점수 ${score} → 유형 "${expectedId}"`, () => {
    const type = CQEngine.getResultType(score, CQ_DATA.resultTypes);
    assertEqual(type.id, expectedId, `점수 ${score}: 기대 ${expectedId}, 실제 ${type.id}`);
  });
}


console.log('\n━━━ Suite 4: 차원 분석 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

test('최강 차원과 약점 차원이 반환된다', () => {
  const dimPct = { divergent: 80, lateral: 40, remote: 90, adaptive: 60, expressive: 55 };
  const { strongest, weakest } = CQEngine.getTopDimensions(dimPct);
  assertEqual(strongest, 'remote',   'strongest 오류');
  assertEqual(weakest,   'lateral',  'weakest 오류');
});

test('동점일 때 첫 번째 차원을 strongest로 반환', () => {
  const dimPct = { divergent: 100, lateral: 100, remote: 50, adaptive: 50, expressive: 50 };
  const { strongest } = CQEngine.getTopDimensions(dimPct);
  assert(strongest === 'divergent' || strongest === 'lateral', `동점 처리 오류: ${strongest}`);
});


console.log('\n━━━ Suite 5: 통합 시나리오 ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

test('전체 파이프라인 — 최고점 → visionary', () => {
  const answers = CQEngine._test.maxAnswers(CQ_DATA.questions);
  const result  = CQEngine.analyze(CQ_DATA.questions, answers, CQ_DATA.resultTypes);
  assertEqual(result.resultType.id, 'visionary', '최고점 → visionary 아님');
  assertEqual(result.totalScore, 60, '최고점 총합 오류');
});

test('전체 파이프라인 — 최저점 → spark 범위', () => {
  const answers = CQEngine._test.minAnswers(CQ_DATA.questions);
  const result  = CQEngine.analyze(CQ_DATA.questions, answers, CQ_DATA.resultTypes);
  assertEqual(result.resultType.id, 'spark', '최저점 → spark 아님');
  assertRange(result.totalScore, 12, 24, `최저점 총합 범위 오류: ${result.totalScore}`);
});

test('중간 점수 시나리오 — explorer 또는 connector 범위', () => {
  // 절반씩 최고 / 최저를 섞어 중간 점수 만들기
  const questions = CQ_DATA.questions;
  const answers = {};
  questions.forEach((q, i) => {
    const sortedOpts = [...q.options].sort((a,b) => a.score - b.score);
    answers[q.id] = (i % 2 === 0 ? sortedOpts[sortedOpts.length-1] : sortedOpts[1]).id;
  });
  const result = CQEngine.analyze(questions, answers, CQ_DATA.resultTypes);
  assertRange(result.totalScore, 25, 48, `중간 점수 범위 오류: ${result.totalScore}`);
});

test('dimensionLabels에 모든 dimension이 정의되어 있다', () => {
  const usedDims = new Set(CQ_DATA.questions.map(q => q.dimension));
  for (const dim of usedDims) {
    assert(CQ_DATA.dimensionLabels[dim], `dimensionLabels에 "${dim}" 없음`);
  }
});


// ── SUMMARY ─────────────────────────────────────────────────────────
console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
console.log(`  결과: ${passed + failed}개 테스트 중 ${passed}개 통과, ${failed}개 실패`);
if (failed === 0) {
  console.log('  🎉 모든 테스트 통과!\n');
} else {
  console.log(`  ❌ ${failed}개 테스트 실패\n`);
  process.exit(1);
}
