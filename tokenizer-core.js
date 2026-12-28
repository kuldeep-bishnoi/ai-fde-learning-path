/* GPT-4o (o200k_base) tokenizer: byte-level BPE, same algorithm as OpenAI's tiktoken. */
(function (root) {
  var PAT = "[^\\r\\n\\p{L}\\p{N}]?[\\p{Lu}\\p{Lt}\\p{Lm}\\p{Lo}\\p{M}]*[\\p{Ll}\\p{Lm}\\p{Lo}\\p{M}]+(?:'[sS]|'[tT]|'[rR][eE]|'[vV][eE]|'[mM]|'[lL][lL]|'[dD])?|[^\\r\\n\\p{L}\\p{N}]?[\\p{Lu}\\p{Lt}\\p{Lm}\\p{Lo}\\p{M}]+[\\p{Ll}\\p{Lm}\\p{Lo}\\p{M}]*(?:'[sS]|'[tT]|'[rR][eE]|'[vV][eE]|'[mM]|'[lL][lL]|'[dD])?|\\p{N}{1,3}| ?[^\\s\\p{L}\\p{N}]+[\\r\\n/]*|\\s*[\\r\\n]+|\\s+(?!\\S)|\\s+";
  function make(ranksStr, atobFn) {
    var RANK = new Map(), list = ranksStr.split(" ");
    for (var i = 0; i < list.length; i++) RANK.set(atobFn(list[i]), i);
    var enc = new TextEncoder();
    function bin(s) { var b = enc.encode(s), o = ""; for (var i = 0; i < b.length; i++) o += String.fromCharCode(b[i]); return o; }
    function bpe(p) {
      var parts = []; for (var i = 0; i <= p.length; i++) parts.push(i);
      while (parts.length > 2) {
        var best = Infinity, bi = -1;
        for (var k = 0; k < parts.length - 2; k++) { var r = RANK.get(p.slice(parts[k], parts[k + 2])); if (r !== undefined && r < best) { best = r; bi = k; } }
        if (bi < 0) break;
        parts.splice(bi + 1, 1);
      }
      var out = []; for (var j = 0; j < parts.length - 1; j++) out.push(RANK.get(p.slice(parts[j], parts[j + 1])));
      return out;
    }
    function encode(text) {
      var re = new RegExp(PAT, "gu"), ids = [], m;
      while ((m = re.exec(text)) !== null) {
        if (m[0] === "") { re.lastIndex++; continue; }
        var piece = bin(m[0]), r = RANK.get(piece);
        if (r !== undefined) ids.push(r); else ids.push.apply(ids, bpe(piece));
      }
      return ids;
    }
    var BYID = list.map(function (b) { return atobFn(b); });
    function bytesOf(id) { return BYID[id]; }
    return { encode: encode, bytesOf: bytesOf, size: list.length };
  }
  root.makeO200K = make;
})(typeof window !== "undefined" ? window : globalThis);
