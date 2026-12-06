class Solution {
    /**
     * @param {number} n - a positive integer
     * @return {number}
     */
    hammingWeight(n: number): number {
        let count = 0;

        while (n !== 0) {
            n &= (n - 1); // Clears the lowest set bit
            count++;
        }

        return count;
    }
}
