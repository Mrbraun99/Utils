import { FnLib } from "./fn_lib.js";

export class FnLib__LinearSystem {
    constructor() {
        this.equations = [];
    }

    addEquation(equation = {}, equals = 0) {
        this.equations.push({ vars: new Map(Object.entries(equation)), equals });
    }

    solve(epsilon = 1e-9) {
        if (this.equations.length === 0) {
            return {};
        }

        const var_names = [...new Set(this.equations.flatMap(eq => [...eq.vars.keys()]))];
        const var_index = Object.fromEntries(var_names.map((name, i) => [name, i]));

        const size_x = var_names.length;
        const size_y = this.equations.length;

        const matrix = FnLib.Array2D.create({ x: size_x + 1, y: size_y }, 0);

        for (let y = 0; y < size_y; y++) {
            for (const [name, coefficient] of this.equations[y].vars) {
                matrix[y][var_index[name]] = coefficient;
            }

            matrix[y][size_x] = this.equations[y].equals;
        }

        const pivot_rows = FnLib.Array1D.create(size_x, -1);

        let y = 0;
        for (let x = 0; x < size_x && y < size_y; x++) {
            let selected_row = y;

            for (let i = y + 1; i < size_y; i++) {
                if (Math.abs(matrix[i][x]) > Math.abs(matrix[selected_row][x])) {
                    selected_row = i;
                }
            }

            if (FnLib.Math.equalFloat(matrix[selected_row][x], 0, epsilon)) {
                continue;
            }

            [matrix[y], matrix[selected_row]] = [matrix[selected_row], matrix[y]];

            pivot_rows[x] = y;
            const pivot = matrix[y][x];

            for (let j = x; j <= size_x; j++) {
                matrix[y][j] /= pivot;
            }

            for (let i = 0; i < size_y; i++) {
                if (i == y || FnLib.Math.equalFloat(matrix[i][x], 0, epsilon)) {
                    continue;
                }

                const factor = matrix[i][x];
                for (let j = x; j <= size_x; j++) {
                    matrix[i][j] -= factor * matrix[y][j];
                }

                matrix[i][x] = 0;
            }

            y++;
        }

        for (let i = y; i < size_y; i++) {
            if (!FnLib.Math.equalFloat(matrix[i][size_x], 0, epsilon)) {
                return null;
            }
        }

        const result = {};
        for (let x = 0; x < size_x; x++) {
            const name = var_names[x];
            const y = pivot_rows[x];

            if (y == -1) {
                result[name] = null;
                continue;
            }

            let unique = true;
            for (let j = x + 1; j < size_x; j++) {
                if (!FnLib.Math.equalFloat(matrix[y][j], 0, epsilon)) {
                    unique = false;
                    break;
                }
            }

            result[name] = unique ? (FnLib.Math.equalFloat(matrix[y][size_x], 0, epsilon) ? 0 : matrix[y][size_x]) : null;
        }

        return result;
    }
}

