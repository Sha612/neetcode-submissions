class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    setZeroes(matrix: number[][]): void {
        const rows = matrix.length;
        const cols = matrix[0].length;
        let firstRowZero = false;
        let firstColZero = false;

        // 1. Check if the first column has any zeroes
        for (let r = 0; r < rows; r++) {
            if (matrix[r][0] === 0) {
                firstColZero = true;
                break;
            }
        }

        // Check if the first row has any zeroes
        for (let c = 0; c < cols; c++) {
            if (matrix[0][c] === 0) {
                firstRowZero = true;
                break;
            }
        }

        // 2. Use the first row and column as markers
        for (let r = 1; r < rows; r++) {
            for (let c = 1; c < cols; c++) {
                if (matrix[r][c] === 0) {
                    matrix[r][0] = 0;
                    matrix[0][c] = 0;
                }
            }
        }

        // 3. Zero out cells based on the markers
        for (let r = 1; r < rows; r++) {
            for (let c = 1; c < cols; c++) {
                if (matrix[r][0] === 0 || matrix[0][c] === 0) {
                    matrix[r][c] = 0;
                }
            }
        }

        // 4. Zero out the first column and first row if needed
        if (firstColZero) {
            for (let r = 0; r < rows; r++) {
                matrix[r][0] = 0;
            }
        }

        if (firstRowZero) {
            for (let c = 0; c < cols; c++) {
                matrix[0][c] = 0;
            }
        }
    }
}
