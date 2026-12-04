(function (global) {
  'use strict';
  const App = (global.EthicsApp = global.EthicsApp || {});

  function toBase64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function fromBase64Url(b64) {
    const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  /**
   * 결과 스펙트럼 공유 링크 인코딩 (개인정보·자유 메모는 제외하고 점수 배열만 포함)
   */
  function encodeSharedResult(level, axisResults, doneCount, totalCount) {
    const payload = {
      v: 1,
      l: level === 'elementary' ? 'e' : 'm',
      d: doneCount,
      t: totalCount,
      s: axisResults.map(function (r) {
        return r.score;
      }),
    };
    return '#shared-result=' + toBase64Url(JSON.stringify(payload));
  }

  function decodeSharedResult(hash) {
    if (!hash || hash.indexOf('#shared-result=') !== 0) return null;
    try {
      const raw = fromBase64Url(hash.slice('#shared-result='.length));
      const data = JSON.parse(raw);
      if (!data || data.v !== 1 || !Array.isArray(data.s)) return null;
      return {
        level: data.l === 'e' ? 'elementary' : 'middle',
        doneCount: Number(data.d) || 0,
        totalCount: Number(data.t) || 10,
        scores: data.s.map(function (v) {
          if (v === null || v === undefined) return null;
          const n = Number(v);
          if (Number.isNaN(n)) return null;
          return Math.max(-100, Math.min(100, Math.round(n)));
        }),
      };
    } catch (e) {
      return null;
    }
  }

  App.shareCodec = {
    encodeSharedResult: encodeSharedResult,
    decodeSharedResult: decodeSharedResult,
  };
})(window);
