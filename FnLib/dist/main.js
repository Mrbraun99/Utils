(() => {
  // src/fn_lib__math.js
  class FnLib__Math {
    static mod(value, modulo) {
      return (value % modulo + modulo) % modulo;
    }
    static random(min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    static equalFloat(a, b, epsilon = 0.0001) {
      return Math.abs(a - b) < epsilon;
    }
    static factorial(n) {
      let result = 1;
      for (let i = 2;i <= n; i++) {
        result *= i;
      }
      return result;
    }
  }

  // src/fn_lib__array1d.js
  class FnLib__Array1D {
    static create(size, fill = null) {
      return Array.from({ length: size }, (_, i) => typeof fill == "function" ? fill(i) : fill);
    }
    static _extreme(arr, fn, compare, indexes) {
      if (fn == null) {
        fn = (x) => x;
      }
      let extreme = fn(arr[0]);
      let index_list = indexes ? [0] : null;
      for (let i = 1;i < arr.length; i++) {
        const value = fn(arr[i]);
        if (compare(value, extreme)) {
          extreme = value;
          index_list = indexes ? [i] : null;
        } else if (indexes && value == extreme) {
          index_list.push(i);
        }
      }
      return indexes ? { value: extreme, indexes: index_list } : extreme;
    }
    static min(arr, fn = null, indexes = false) {
      return this._extreme(arr, fn, (a, b) => a < b, indexes);
    }
    static max(arr, fn = null, indexes = false) {
      return this._extreme(arr, fn, (a, b) => a > b, indexes);
    }
    static sum(arr, fn = null) {
      if (fn == null) {
        fn = (x) => x;
      }
      return arr.reduce((acc, e) => acc + Number(fn(e)), 0);
    }
    static same(arr, fn = null) {
      if (fn == null) {
        fn = (x) => x;
      }
      if (arr.length == 0) {
        return true;
      }
      const first = fn(arr[0]);
      return arr.every((e) => fn(e) == first);
    }
    static zipWith(fn, ...arrays) {
      return Array.from({ length: Math.min(...arrays.map((arr) => arr.length)) }, (_, i) => fn(...arrays.map((arr) => arr[i])));
    }
    static randomChoice(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }
    static shuffle(arr, modify = false) {
      const result = modify ? arr : [...arr];
      for (let i = result.length - 1;i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
      }
      return result;
    }
  }

  // src/fn_lib__array2d.js
  class FnLib__Array2D {
    static create(size, fill = null) {
      return Array.from({ length: size.y }, (_, y) => Array.from({ length: size.x }, (_2, x) => typeof fill == "function" ? fill(x, y) : fill));
    }
    static getSizeX(arr) {
      return arr[0]?.length ?? 0;
    }
    static getSizeY(arr) {
      return arr.length;
    }
    static _extreme(arr, fn, compare, indexes) {
      if (fn == null)
        fn = (x) => x;
      const sizeX = this.getSizeX(arr);
      const sizeY = this.getSizeY(arr);
      let extreme = fn(arr[0][0]);
      let index_list = indexes ? [{ x: 0, y: 0 }] : null;
      for (let y = 0;y < sizeY; y++) {
        for (let x = 0;x < sizeX; x++) {
          if (x == 0 && y == 0)
            continue;
          const value = fn(arr[y][x]);
          if (compare(value, extreme)) {
            extreme = value;
            index_list = indexes ? [{ x, y }] : null;
          } else if (indexes && value == extreme) {
            index_list.push({ x, y });
          }
        }
      }
      return indexes ? { value: extreme, indexes: index_list } : extreme;
    }
    static min(arr, fn = null, indexes = false) {
      return this._extreme(arr, fn, (a, b) => a < b, indexes);
    }
    static max(arr, fn = null, indexes = false) {
      return this._extreme(arr, fn, (a, b) => a > b, indexes);
    }
    static every(arr, fn) {
      return arr.every((row, y) => row.every((value, x) => fn(value, x, y, arr)));
    }
    static some(arr, fn) {
      return arr.some((row, y) => row.some((value, x) => fn(value, x, y, arr)));
    }
    static transpose(arr) {
      return this.create({ x: this.getSizeY(arr), y: this.getSizeX(arr) }, (x, y) => arr[x][y]);
    }
    static rotate(arr, angle) {
      const size_x = this.getSizeX(arr);
      const size_y = this.getSizeY(arr);
      switch (angle) {
        case 90:
        case -270: {
          return this.create({ x: size_y, y: size_x }, (x, y) => arr[size_y - 1 - x][y]);
        }
        case 180:
        case -180: {
          return this.create({ x: size_x, y: size_y }, (x, y) => arr[size_y - 1 - y][size_x - 1 - x]);
        }
        case -90:
        case 270: {
          return this.create({ x: size_y, y: size_x }, (x, y) => arr[x][size_x - 1 - y]);
        }
      }
    }
  }

  // src/fn_lib__bit.js
  class FnLib__Bit {
    static count(number) {
      let count = 0;
      const [zero, one] = typeof number === "bigint" ? [0n, 1n] : [0, 1];
      while (number !== zero) {
        number &= number - one;
        count++;
      }
      return count;
    }
    static indexes(number) {
      const [zero, one] = typeof number === "bigint" ? [0n, 1n] : [0, 1];
      const result = [];
      let index = 0;
      while (number !== zero) {
        if ((number & one) !== zero) {
          result.push(index);
        }
        number >>= one;
        index++;
      }
      return result;
    }
    static hasOnlyOneBitSet(number) {
      const [zero, one] = typeof number === "bigint" ? [0n, 1n] : [0, 1];
      return number > zero && (number & number - one) === zero;
    }
    static set(number, index, bit = 1) {
      const [one, shift_index] = typeof number === "bigint" ? [1n, BigInt(index)] : [1, index];
      return bit == 1 ? number | one << shift_index : number & ~(one << shift_index);
    }
  }

  // src/fn_lib__combinatorics.js
  class FnLib__Combinatorics {
    static permutations(values, lazy = false) {
      const arr = [...values];
      function* generate() {
        const n = arr.length;
        if (n === 0)
          return;
        const c = new Array(n).fill(0);
        yield arr.slice();
        let i = 0;
        while (i < n) {
          if (c[i] < i) {
            const swap_index = i % 2 === 0 ? 0 : c[i];
            [arr[swap_index], arr[i]] = [arr[i], arr[swap_index]];
            yield arr.slice();
            c[i]++;
            i = 0;
          } else {
            c[i] = 0;
            i++;
          }
        }
      }
      return lazy ? generate() : [...generate()];
    }
    static encodePermutation(arr) {
      if (arr.length > 18)
        throw new RangeError("Permutation size cannot exceed 18");
      let code = 0;
      for (let i = 0;i < arr.length - 1; i++) {
        let smaller = 0;
        for (let j = i + 1;j < arr.length; j++) {
          if (arr[j] < arr[i])
            smaller++;
        }
        code = code * (arr.length - i) + smaller;
      }
      return code;
    }
    static decodePermutation(code, size) {
      if (size > 18)
        throw new RangeError("Permutation size cannot exceed 18");
      const digits = new Array(size);
      for (let i = size - 1;i >= 0; i--) {
        const base = size - i;
        digits[i] = code % base;
        code = Math.floor(code / base);
      }
      const arr = new Array(size);
      let used = 0;
      for (let i = 0;i < size; i++) {
        let skip = digits[i];
        for (let j = 0;j < size; j++) {
          if ((used & 1 << j) == 0) {
            if (skip == 0) {
              arr[i] = j;
              used |= 1 << j;
              break;
            }
            skip--;
          }
        }
      }
      return arr;
    }
  }

  // src/fn_lib.js
  class FnLib {
    static Math = FnLib__Math;
    static Array1D = FnLib__Array1D;
    static Array2D = FnLib__Array2D;
    static Bit = FnLib__Bit;
    static Combinatorics = FnLib__Combinatorics;
    static isNumber(value) {
      return Number.isFinite(value);
    }
    static isNumeric(value) {
      return typeof value == "number" && Number.isFinite(value) || typeof value == "string" && value.trim() != "" && Number.isFinite(Number(value));
    }
    static isArray(value) {
      return Array.isArray(value);
    }
    static md5(d) {
      function M(d2) {
        for (var _, m = "0123456789ABCDEF", f = "", r2 = 0;r2 < d2.length; r2++)
          _ = d2.charCodeAt(r2), f += m.charAt(_ >>> 4 & 15) + m.charAt(15 & _);
        return f;
      }
      function X(d2) {
        for (var _ = Array(d2.length >> 2), m = 0;m < _.length; m++)
          _[m] = 0;
        for (m = 0;m < 8 * d2.length; m += 8)
          _[m >> 5] |= (255 & d2.charCodeAt(m / 8)) << m % 32;
        return _;
      }
      function V(d2) {
        for (var _ = "", m = 0;m < 32 * d2.length; m += 8)
          _ += String.fromCharCode(d2[m >> 5] >>> m % 32 & 255);
        return _;
      }
      function Y(d2, _) {
        d2[_ >> 5] |= 128 << _ % 32, d2[14 + (_ + 64 >>> 9 << 4)] = _;
        for (var m = 1732584193, f = -271733879, r2 = -1732584194, i = 271733878, n = 0;n < d2.length; n += 16) {
          var h = m, t = f, g = r2, e = i;
          f = md5_ii(f = md5_ii(f = md5_ii(f = md5_ii(f = md5_hh(f = md5_hh(f = md5_hh(f = md5_hh(f = md5_gg(f = md5_gg(f = md5_gg(f = md5_gg(f = md5_ff(f = md5_ff(f = md5_ff(f = md5_ff(f, r2 = md5_ff(r2, i = md5_ff(i, m = md5_ff(m, f, r2, i, d2[n + 0], 7, -680876936), f, r2, d2[n + 1], 12, -389564586), m, f, d2[n + 2], 17, 606105819), i, m, d2[n + 3], 22, -1044525330), r2 = md5_ff(r2, i = md5_ff(i, m = md5_ff(m, f, r2, i, d2[n + 4], 7, -176418897), f, r2, d2[n + 5], 12, 1200080426), m, f, d2[n + 6], 17, -1473231341), i, m, d2[n + 7], 22, -45705983), r2 = md5_ff(r2, i = md5_ff(i, m = md5_ff(m, f, r2, i, d2[n + 8], 7, 1770035416), f, r2, d2[n + 9], 12, -1958414417), m, f, d2[n + 10], 17, -42063), i, m, d2[n + 11], 22, -1990404162), r2 = md5_ff(r2, i = md5_ff(i, m = md5_ff(m, f, r2, i, d2[n + 12], 7, 1804603682), f, r2, d2[n + 13], 12, -40341101), m, f, d2[n + 14], 17, -1502002290), i, m, d2[n + 15], 22, 1236535329), r2 = md5_gg(r2, i = md5_gg(i, m = md5_gg(m, f, r2, i, d2[n + 1], 5, -165796510), f, r2, d2[n + 6], 9, -1069501632), m, f, d2[n + 11], 14, 643717713), i, m, d2[n + 0], 20, -373897302), r2 = md5_gg(r2, i = md5_gg(i, m = md5_gg(m, f, r2, i, d2[n + 5], 5, -701558691), f, r2, d2[n + 10], 9, 38016083), m, f, d2[n + 15], 14, -660478335), i, m, d2[n + 4], 20, -405537848), r2 = md5_gg(r2, i = md5_gg(i, m = md5_gg(m, f, r2, i, d2[n + 9], 5, 568446438), f, r2, d2[n + 14], 9, -1019803690), m, f, d2[n + 3], 14, -187363961), i, m, d2[n + 8], 20, 1163531501), r2 = md5_gg(r2, i = md5_gg(i, m = md5_gg(m, f, r2, i, d2[n + 13], 5, -1444681467), f, r2, d2[n + 2], 9, -51403784), m, f, d2[n + 7], 14, 1735328473), i, m, d2[n + 12], 20, -1926607734), r2 = md5_hh(r2, i = md5_hh(i, m = md5_hh(m, f, r2, i, d2[n + 5], 4, -378558), f, r2, d2[n + 8], 11, -2022574463), m, f, d2[n + 11], 16, 1839030562), i, m, d2[n + 14], 23, -35309556), r2 = md5_hh(r2, i = md5_hh(i, m = md5_hh(m, f, r2, i, d2[n + 1], 4, -1530992060), f, r2, d2[n + 4], 11, 1272893353), m, f, d2[n + 7], 16, -155497632), i, m, d2[n + 10], 23, -1094730640), r2 = md5_hh(r2, i = md5_hh(i, m = md5_hh(m, f, r2, i, d2[n + 13], 4, 681279174), f, r2, d2[n + 0], 11, -358537222), m, f, d2[n + 3], 16, -722521979), i, m, d2[n + 6], 23, 76029189), r2 = md5_hh(r2, i = md5_hh(i, m = md5_hh(m, f, r2, i, d2[n + 9], 4, -640364487), f, r2, d2[n + 12], 11, -421815835), m, f, d2[n + 15], 16, 530742520), i, m, d2[n + 2], 23, -995338651), r2 = md5_ii(r2, i = md5_ii(i, m = md5_ii(m, f, r2, i, d2[n + 0], 6, -198630844), f, r2, d2[n + 7], 10, 1126891415), m, f, d2[n + 14], 15, -1416354905), i, m, d2[n + 5], 21, -57434055), r2 = md5_ii(r2, i = md5_ii(i, m = md5_ii(m, f, r2, i, d2[n + 12], 6, 1700485571), f, r2, d2[n + 3], 10, -1894986606), m, f, d2[n + 10], 15, -1051523), i, m, d2[n + 1], 21, -2054922799), r2 = md5_ii(r2, i = md5_ii(i, m = md5_ii(m, f, r2, i, d2[n + 8], 6, 1873313359), f, r2, d2[n + 15], 10, -30611744), m, f, d2[n + 6], 15, -1560198380), i, m, d2[n + 13], 21, 1309151649), r2 = md5_ii(r2, i = md5_ii(i, m = md5_ii(m, f, r2, i, d2[n + 4], 6, -145523070), f, r2, d2[n + 11], 10, -1120210379), m, f, d2[n + 2], 15, 718787259), i, m, d2[n + 9], 21, -343485551), m = safe_add(m, h), f = safe_add(f, t), r2 = safe_add(r2, g), i = safe_add(i, e);
        }
        return Array(m, f, r2, i);
      }
      function md5_cmn(d2, _, m, f, r2, i) {
        return safe_add(bit_rol(safe_add(safe_add(_, d2), safe_add(f, i)), r2), m);
      }
      function md5_ff(d2, _, m, f, r2, i, n) {
        return md5_cmn(_ & m | ~_ & f, d2, _, r2, i, n);
      }
      function md5_gg(d2, _, m, f, r2, i, n) {
        return md5_cmn(_ & f | m & ~f, d2, _, r2, i, n);
      }
      function md5_hh(d2, _, m, f, r2, i, n) {
        return md5_cmn(_ ^ m ^ f, d2, _, r2, i, n);
      }
      function md5_ii(d2, _, m, f, r2, i, n) {
        return md5_cmn(m ^ (_ | ~f), d2, _, r2, i, n);
      }
      function safe_add(d2, _) {
        var m = (65535 & d2) + (65535 & _);
        return (d2 >> 16) + (_ >> 16) + (m >> 16) << 16 | 65535 & m;
      }
      function bit_rol(d2, _) {
        return d2 << _ | d2 >>> 32 - _;
      }
      var r = M(V(Y(X(d), 8 * d.length)));
      return r.toLowerCase();
    }
  }

  // src/main.js
  globalThis.FnLib = FnLib;
})();
