class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {
        let left = 1;
        let right = 0;

        for (const pile of piles) {
            if (pile > right) right = pile;
        }

        let ans = right;

        while (left <= right) {
            const mid = left + Math.floor((right - left) / 2);
            let hours = 0;

            for (const pile of piles) {
                hours += Math.ceil(pile / mid);
            }

            if (hours <= h) {
                ans = mid;
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }

        return ans;
    }
}
