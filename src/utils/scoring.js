(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  /**
   * 6대 직업윤리 스펙트럼 점수 계산
   * @param {Array} scenarios
   * @param {Object} decisionsMap { [scenarioId]: { choice: 'A'|'B'|'skip'|null, ... } }
   * @param {Array} axes
   * @returns {Array} axisResults
   */
  function computeSpectrum(scenarios, decisionsMap, axes) {
    const acc = {};
    axes.forEach(function (axis) {
      acc[axis.id] = {
        axis: axis,
        sum: 0,
        maxWeight: 0,
        answeredCount: 0,
        skippedCount: 0,
        leftHits: 0,
        rightHits: 0,
      };
    });

    scenarios.forEach(function (scenario) {
      const dec = decisionsMap[scenario.id];
      const choice = dec && dec.choice;

      if (!choice || choice === 'skip') {
        // 어떤 축이 건너뛰어졌는지 집계 (optionA 기준 축 목록)
        scenario.optionA.impacts.forEach(function (imp) {
          if (acc[imp.axisId] && choice === 'skip') {
            acc[imp.axisId].skippedCount += 1;
          }
        });
        return;
      }

      const selectedOpt = choice === 'A' ? scenario.optionA : scenario.optionB;
      selectedOpt.impacts.forEach(function (imp) {
        const bucket = acc[imp.axisId];
        if (!bucket) return;
        bucket.sum += imp.direction * imp.weight;
        bucket.maxWeight += imp.weight;
        bucket.answeredCount += 1;
        if (imp.direction < 0) bucket.leftHits += 1;
        if (imp.direction > 0) bucket.rightHits += 1;
      });
    });

    return axes.map(function (axis) {
      const b = acc[axis.id];
      const hasData = b.maxWeight > 0;
      const score = hasData ? Math.round((b.sum / b.maxWeight) * 100) : null;
      return {
        axisId: axis.id,
        axis: axis,
        score: score, // -100 ~ +100 or null
        answeredCount: b.answeredCount,
        skippedCount: b.skippedCount,
        leftHits: b.leftHits,
        rightHits: b.rightHits,
      };
    });
  }

  /**
   * 모럴 머신 하이라이트 카드 2개 재해석:
   * 1) 가장 단단히 지킨 가치 (절댓값이 가장 큰 축)
   * 2) 가장 치열하게 고민한 가치 (선택이 양쪽으로 갈렸거나 0에 가까운 축 / 건너뛴 축)
   */
  function computeHighlights(axisResults, level) {
    const valid = axisResults.filter(function (r) {
      return r.score !== null;
    });

    if (valid.length === 0) {
      return {
        strongest: null,
        mostDeliberated: null,
      };
    }

    // 가장 뚜렷한 우선 가치
    const sortedStrong = valid.slice().sort(function (a, b) {
      const diff = Math.abs(b.score) - Math.abs(a.score);
      if (diff !== 0) return diff;
      return b.answeredCount - a.answeredCount;
    });
    const top = sortedStrong[0];
    const isRight = top.score >= 0;

    const strongest = {
      axis: top.axis,
      sideLabel: isRight ? top.axis.rightLabel : top.axis.leftLabel,
      sideIcon: isRight ? top.axis.rightIcon : top.axis.leftIcon,
      score: top.score,
      summary:
        level === 'elementary'
          ? '여러 직업 상황에서 「' +
            (isRight ? top.axis.rightLabel : top.axis.leftLabel) +
            '」 기준을 가장 꾸준히 지켜냈어요.'
          : '복수의 직무 딜레마에서 「' +
            (isRight ? top.axis.rightLabel : top.axis.leftLabel) +
            '」 가치를 가장 일관되게 우선시했습니다.',
    };

    // 가장 치열하게 고민한 가치 (양쪽 선택이 섞여 있거나 절댓값이 가장 작은 축 우선)
    const candidates = valid.filter(function (r) {
      return r.axisId !== top.axisId;
    });
    const pool = candidates.length > 0 ? candidates : valid;
    const sortedBalanced = pool.slice().sort(function (a, b) {
      const aMixed = a.leftHits > 0 && a.rightHits > 0 ? 1 : 0;
      const bMixed = b.leftHits > 0 && b.rightHits > 0 ? 1 : 0;
      if (bMixed !== aMixed) return bMixed - aMixed;
      const absDiff = Math.abs(a.score) - Math.abs(b.score);
      if (absDiff !== 0) return absDiff;
      return b.skippedCount - a.skippedCount;
    });
    const deliberated = sortedBalanced[0];
    const dIsRight = deliberated.score >= 0;
    const mixed = deliberated.leftHits > 0 && deliberated.rightHits > 0;

    const mostDeliberated = {
      axis: deliberated.axis,
      sideLabel: mixed
        ? deliberated.axis.leftLabel + ' ↔ ' + deliberated.axis.rightLabel
        : dIsRight
        ? deliberated.axis.leftLabel
        : deliberated.axis.rightLabel,
      sideIcon: mixed ? 'scale' : dIsRight ? deliberated.axis.leftIcon : deliberated.axis.rightIcon,
      score: deliberated.score,
      mixed: mixed,
      summary: mixed
        ? level === 'elementary'
          ? '상황에 따라 두 가지 가치 사이에서 가장 깊게 고민하며 균형을 찾았어요.'
          : '상황의 맥락에 따라 양측 가치를 유연하게 저울질하며 가장 복합적으로 판단한 영역입니다.'
        : level === 'elementary'
        ? '다른 중요한 가치를 지키기 위해 「' +
          (dIsRight ? deliberated.axis.leftLabel : deliberated.axis.rightLabel) +
          '」 쪽을 가장 많이 양보했어요.'
        : '윤리적 기준을 우선하는 과정에서 「' +
          (dIsRight ? deliberated.axis.leftLabel : deliberated.axis.rightLabel) +
          '」 측면을 가장 많이 절충했습니다.',
    };

    return {
      strongest: strongest,
      mostDeliberated: mostDeliberated,
    };
  }

  function describeAxisPosition(result, level) {
    if (result.score === null) {
      return level === 'elementary'
        ? '이 기준과 관련된 상황은 건너뛰었어요.'
        : '해당 축과 관련된 문항을 건너뛰어 판단을 보류했습니다.';
    }
    const abs = Math.abs(result.score);
    const targetLabel =
      result.score >= 0 ? result.axis.rightLabel : result.axis.leftLabel;
    if (abs < 20) {
      return level === 'elementary'
        ? '두 가지 가치를 상황에 따라 비슷하게 균형 있게 생각했어요.'
        : '상황 조건에 따라 양측 가치를 균형 있게 절충하는 경향을 보였습니다.';
    }
    if (abs < 65) {
      return level === 'elementary'
        ? '상황을 보면서도 「' + targetLabel + '」 쪽을 조금 더 중요하게 여겼어요.'
        : '맥락을 고려하되 「' + targetLabel + '」 가치를 상대적으로 우선했습니다.';
    }
    return level === 'elementary'
      ? '「' + targetLabel + '」 기준을 아주 뚜렷하고 단단하게 지켰어요.'
      : '「' + targetLabel + '」 원칙을 매우 일관되고 강하게 우선시했습니다.';
  }

  App.scoring = {
    computeSpectrum: computeSpectrum,
    computeHighlights: computeHighlights,
    describeAxisPosition: describeAxisPosition,
  };
})(window);
