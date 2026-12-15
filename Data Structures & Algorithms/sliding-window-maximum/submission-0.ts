class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums: number[], k: number): number[] {
        const result: number[] = [];
        const deque: number[] = []; // Stores indices in decreasing order of nums[index]
        let head = 0; // Pointer to the front of the deque for O(1) pops

        for (let i = 0; i < nums.length; i++) {
            // 1. Remove indices that have slid out of the current window [i - k + 1, i]
            if (head < deque.length && deque[head] <= i - k) {
                head++;
            }

            // 2. Maintain decreasing order: pop smaller or equal elements from the back
            while (head < deque.length && nums[deque[deque.length - 1]] <= nums[i]) {
                deque.pop();
            }

            // 3. Push current index
            deque.push(i);

            // 4. Record the window maximum once we have processed at least k elements
            if (i >= k - 1) {
                result.push(nums[deque[head]]);
            }
        }

        return result;
    }
}
