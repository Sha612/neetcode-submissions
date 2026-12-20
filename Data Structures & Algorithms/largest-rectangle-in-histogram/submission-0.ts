class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights: number[]): number {
        const n = heights.length;
        const stack: number[] = []; // Stores bar indices in non-decreasing height order
        let maxArea = 0;

        for (let i = 0; i <= n; i++) {
            const currHeight = i === n ? 0 : heights[i];

            while (
                stack.length > 0 &&
                currHeight < heights[stack[stack.length - 1]]
            ) {
                const height = heights[stack.pop()!];
                const leftBound = stack.length === 0 ? -1 : stack[stack.length - 1];
                const width = i - leftBound - 1;
                maxArea = Math.max(maxArea, height * width);
            }

            stack.push(i);
        }

        return maxArea;
    }
}
