// 한글 → 로마자 (국어의 로마자 표기법 + 발음 규칙: 연음, 비음화, 유음화, 격음화, 구개음화)
(function(root){
  const I = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
  const V = ['a','ae','ya','yae','eo','e','yeo','ye','o','wa','wae','oe','yo','u','wo','we','wi','yu','eu','ui','i'];
  const F = ['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
  const IR = {ㄱ:'g',ㄲ:'kk',ㄴ:'n',ㄷ:'d',ㄸ:'tt',ㄹ:'r',ㅁ:'m',ㅂ:'b',ㅃ:'pp',ㅅ:'s',ㅆ:'ss',ㅇ:'',ㅈ:'j',ㅉ:'jj',ㅊ:'ch',ㅋ:'k',ㅌ:'t',ㅍ:'p',ㅎ:'h'};
  const SPLIT = {ㄳ:['ㄱ','ㅅ'],ㄵ:['ㄴ','ㅈ'],ㄺ:['ㄹ','ㄱ'],ㄻ:['ㄹ','ㅁ'],ㄼ:['ㄹ','ㅂ'],ㄽ:['ㄹ','ㅅ'],ㄾ:['ㄹ','ㅌ'],ㄿ:['ㄹ','ㅍ'],ㅄ:['ㅂ','ㅅ']};
  const SOUND = f => ({'':'',ㄱ:'K',ㄲ:'K',ㅋ:'K',ㄳ:'K',ㄺ:'K',ㄷ:'T',ㅅ:'T',ㅆ:'T',ㅈ:'T',ㅊ:'T',ㅌ:'T',ㅎ:'T',ㅂ:'P',ㅍ:'P',ㅄ:'P',ㄿ:'P',
    ㄴ:'N',ㄵ:'N',ㄶ:'N',ㄹ:'L',ㄼ:'L',ㄽ:'L',ㄾ:'L',ㅀ:'L',ㅁ:'M',ㄻ:'M',ㅇ:'NG'})[f];
  const FR = {'':'',K:'k',T:'t',P:'p',N:'n',L:'l',M:'m',NG:'ng'};
  function word(syl){   // syl: [{i, v, f}]
    const out = [];
    for (let k=0; k<syl.length; k++){
      const s = syl[k], n = syl[k+1];
      let snd = null;   // 받침 소리 (정해지면)
      if (n) {
        let f = s.f, x = n.i;
        if (x === 'ㅇ') {
          if (f === 'ㅎ') f = '';
          else if (f === 'ㄶ') { f = ''; x = 'ㄴ'; }
          else if (f === 'ㅀ') { f = ''; x = 'ㄹ'; }
          else if (SPLIT[f]) { [f, x] = SPLIT[f]; }
          else if (f && f !== 'ㅇ') { x = f; f = ''; }
          if (n.v === 'i' && x === 'ㄷ') x = 'ㅈ';
          if (n.v === 'i' && x === 'ㅌ') x = 'ㅊ';
          if (x !== 'ㅇ') n.i = x;
          snd = SOUND(f);
        } else if (x === 'ㅎ') {
          const S = SOUND(f);
          if (f === 'ㄺ') { n.i = 'ㅋ'; snd = 'L'; }
          else if (f === 'ㄼ') { n.i = 'ㅍ'; snd = 'L'; }
          else if (S === 'K') { n.i = 'ㅋ'; snd = ''; }
          else if (f === 'ㅈ' || f === 'ㅊ') { n.i = 'ㅊ'; snd = ''; }
          else if (S === 'T') { n.i = 'ㅌ'; snd = ''; }
          else if (S === 'P') { n.i = 'ㅍ'; snd = ''; }
          else snd = S;
        } else {
          if ((f === 'ㅎ' || f === 'ㄶ' || f === 'ㅀ') && /[ㄱㄷㅈ]/.test(x)) {
            n.i = {ㄱ:'ㅋ',ㄷ:'ㅌ',ㅈ:'ㅊ'}[x]; snd = f === 'ㄶ' ? 'N' : f === 'ㅀ' ? 'L' : '';
          } else if ((f === 'ㅎ' || f === 'ㄶ' || f === 'ㅀ') && x === 'ㅅ') {
            n.i = 'ㅆ'; snd = f === 'ㄶ' ? 'N' : f === 'ㅀ' ? 'L' : '';
          } else {
            let S = (f === 'ㅎ') ? 'T' : SOUND(f);
            if (f === 'ㄺ' && x === 'ㄱ') S = 'L';
            if (f === 'ㅀ' || f === 'ㄶ') S = f === 'ㅀ' ? 'L' : 'N';
            if ((S === 'K' || S === 'T' || S === 'P') && (x === 'ㄴ' || x === 'ㅁ')) S = {K:'NG',T:'N',P:'M'}[S];
            if (x === 'ㄹ') {
              if (S === 'N' || S === 'L') { S = 'L'; }
              else if (S === 'M' || S === 'NG') n.i = 'ㄴ';
              else if (S) { S = {K:'NG',T:'N',P:'M'}[S]; n.i = 'ㄴ'; }
            }
            if (S === 'L' && x === 'ㄴ') n.i = 'ㄹ';
            snd = S;
          }
        }
      } else snd = SOUND(s.f);
      const prevL = k > 0 && syl[k-1]._snd === 'L';
      let ini = IR[s.i]; if (s.i === 'ㄹ' && prevL) ini = 'l';
      s._snd = snd;
      out.push(ini + s.v + FR[snd]);
    }
    return out.join('');
  }
  function romanize(t){
    let res = '', buf = [];
    const flush = () => { if (buf.length) { if (/[0-9A-Za-z%+]$/.test(res)) res += '-'; res += word(buf); buf = []; } };
    for (const ch of String(t)) {
      const c = ch.charCodeAt(0);
      if (c >= 0xAC00 && c <= 0xD7A3) {
        const o = c - 0xAC00;
        buf.push({ i: I[Math.floor(o/588)], v: V[Math.floor((o%588)/28)], f: F[o%28] });
      } else { flush(); res += ch; }
    }
    flush();
    return res.charAt(0).toUpperCase() + res.slice(1);
  }
  root.romanize = romanize;
  if (typeof module !== 'undefined') module.exports = romanize;
})(typeof window !== 'undefined' ? window : globalThis);
