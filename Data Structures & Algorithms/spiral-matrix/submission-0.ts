class Solution {
    /**
     * @param {number[][]} matrix
     * @return {number[]}
     */
    spiralOrder(matrix: number[][]): number[] {
        const res: number[] = [];
        let top = 0;
        let bottom = matrix.length - 1;
        let left = 0;
        let right = matrix.at(0)!.length - 1;

        while (top <= bottom && left <= right) {
            // 1. Traverse top row from left to right
            for (let c = left; c <= right; c++) {
                res.push(matrix[top][c]);
            }
            top++;

            // 2. Traverse right column from top to bottom
            for (let r = top; r <= bottom; r++) {
                res.push(matrix[r][right]);
            }
            right--;

            // 3. Traverse bottom row from right to left (if rows remain)
            if (top <= bottom) {
                for (let c = right; c >= left; c--) {
                    res.push(matrix[bottom][c]);
                }
                bottom--;
            }

            // 4. Traverse left column from bottom to top (if columns remain)
            if (left <= right) {
                for (let r = bottom; r >= top; r--) {
                    res.push(matrix[r][left]);
                }
                left++;
            }
        }

        return res;
    }
}
