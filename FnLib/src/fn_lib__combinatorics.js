export class FnLib__Combinatorics {
	static permutations(values, lazy = false) {
		const arr = [...values];

		function* generate() {
			const n = arr.length;
			if (n === 0) return;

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
		if (arr.length > 18) throw new RangeError("Permutation size cannot exceed 18");

		let code = 0;
		for (let i = 0; i < arr.length - 1; i++) {
			let smaller = 0;
			for (let j = i + 1; j < arr.length; j++) {
				if (arr[j] < arr[i]) smaller++;
			}

			code = code * (arr.length - i) + smaller;
		}

		return code;
	}

	static decodePermutation(code, size) {
		if (size > 18) throw new RangeError("Permutation size cannot exceed 18");

		const digits = new Array(size);
		for (let i = size - 1; i >= 0; i--) {
			const base = size - i;

			digits[i] = code % base;
			code = Math.floor(code / base);
		}

		const arr = new Array(size);

		let used = 0;
		for (let i = 0; i < size; i++) {
			let skip = digits[i];
			for (let j = 0; j < size; j++) {
				if ((used & (1 << j)) == 0) {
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