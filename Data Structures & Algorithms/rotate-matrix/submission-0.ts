class Solution {
    /**
     * @param {number[][]} matrix
     * @return {void}
     */
    rotate(matrix: number[][]): void {
        const n = matrix.length;

        // 1. Transpose across the main diagonal
        for (let r = 0; r < n; r++) {
            for (let c = r + 1; c < n; c++) {
                const temp = matrix[r][c];
                matrix[r][c] = matrix[c][r];
                matrix[c][r] = temp;
            }
        }

        // 2. Reverse each row horizontally
        for (let r = 0; r < n; r++) {
            matrix[r].reverse();
        }
    }
}
