class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board: string[][]): boolean {
        const rows = new Uint16Array(9);
        const cols = new Uint16Array(9);
        const boxes = new Uint16Array(9);

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const cell = board[r][c];
                if (cell === '.') continue;

                const bit = 1 << (cell.charCodeAt(0) - 49); // '1' is ASCII 49 -> bit 0
                const boxIdx = Math.floor(r / 3) * 3 + Math.floor(c / 3);

                if ((rows[r] & bit) || (cols[c] & bit) || (boxes[boxIdx] & bit)) {
                    return false;
                }

                rows[r] |= bit;
                cols[c] |= bit;
                boxes[boxIdx] |= bit;
            }
        }

        return true;
    }
}
