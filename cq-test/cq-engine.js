/**
 * CQ Test Engine — 채점 & 분석 로직
 * 하니스 엔지니어링: UI-독립적인 순수 함수들
 */

const CQEngine = (() => {
  /**
   * 단일 문항 채점
   * @param {Object} question - CQ_DATA.questions 항목
   * @param {string} selectedOptionId - 선택한 옵션 ID
   * @returns {{ questionId, dimension, score, maxScore }}
   */
  function scoreQuestion(question, selectedOptionId) {
    const option = question.options.find(o => o.id === selectedOptionId);
    if (!option) throw new Error(`Invalid option "${selectedOptionId}" for question "${question.id}"`);
    return {
      questionId: question.id,
      dimension: question.dimension,
      score: option.score,
      maxScore: Math.max(...question.options.map(o => o.score))
    };
  }

  /**
   * 전체 답변 채점
   * @param {Object[]} questions - CQ_DATA.questions
   * @param {Object} answers - { questionId: optionId }
   * @returns {ScoredResult}
   */
  function scoreAll(questions, answers) {
    const questionScores = questions.map(q => {
      const selectedId = answers[q.id];
      if (!selectedId) throw new Error(`Missing answer for question "${q.id}"`);
      return scoreQuestion(q, selectedId);
    });

    const totalScore = questionScores.reduce((sum, s) => sum + s.score, 0);
    const maxPossible = questionScores.reduce((sum, s) => sum + s.maxScore, 0);

    // 차원별 집계
    const dimensionScores = {};
    for (const s of questionScores) {
      if (!dimensionScores[s.dimension]) {
        dimensionScores[s.dimension] = { score: 0, maxScore: 0, count: 0 };
      }
      dimensionScores[s.dimension].score    += s.score;
      dimensionScores[s.dimension].maxScore += s.maxScore;
      dimensionScores[s.dimension].count    += 1;
    }

    // 차원별 백분율
    const dimensionPct = {};
    for (const [dim, d] of Object.entries(dimensionScores)) {
      dimensionPct[dim] = Math.round((d.score / d.maxScore) * 100);
    }

    return {
      totalScore,
      maxPossible,
      percentile: Math.round((totalScore / maxPossible) * 100),
      questionScores,
      dimensionScores,
      dimensionPct
    };
  }

  /**
   * 결과 유형 결정
   * @param {number} totalScore
   * @param {Object[]} resultTypes - CQ_DATA.resultTypes
   * @returns {Object} resultType
   */
  function getResultType(totalScore, resultTypes) {
    return resultTypes.find(r => totalScore >= r.minScore && totalScore <= r.maxScore)
      || resultTypes[resultTypes.length - 1];
  }

  /**
   * 가장 강한 / 가장 약한 창의성 차원 반환
   */
  function getTopDimensions(dimensionPct) {
    const sorted = Object.entries(dimensionPct).sort((a, b) => b[1] - a[1]);
    return {
      strongest: sorted[0]?.[0],
      weakest:   sorted[sorted.length - 1]?.[0]
    };
  }

  /**
   * 전체 분석 파이프라인
   */
  function analyze(questions, answers, resultTypes) {
    const scored  = scoreAll(questions, answers);
    const type    = getResultType(scored.totalScore, resultTypes);
    const dims    = getTopDimensions(scored.dimensionPct);
    return { ...scored, resultType: type, topDimensions: dims };
  }

  // 테스트용 하니스 함수들
  const _test = {
    /**
     * 모든 최고점 답변 시 결과 테스트
     */
    maxAnswers(questions) {
      const answers = {};
      for (const q of questions) {
        const best = q.options.reduce((a, b) => a.score > b.score ? a : b);
        answers[q.id] = best.id;
      }
      return answers;
    },
    /**
     * 모든 최저점 답변 시 결과 테스트
     */
    minAnswers(questions) {
      const answers = {};
      for (const q of questions) {
        const worst = q.options.reduce((a, b) => a.score < b.score ? a : b);
        answers[q.id] = worst.id;
      }
      return answers;
    }
  };

  return { scoreQuestion, scoreAll, getResultType, getTopDimensions, analyze, _test };
})();

if (typeof module !== "undefined") module.exports = { CQEngine };
