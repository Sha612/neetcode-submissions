class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        const n = temperatures.length;
        const result = new Array<number>(n).fill(0);
        const stack: number[] = []; // Stores indices of days waiting for a warmer temperature

        for (let i = 0; i < n; i++) {
            while (
                stack.length > 0 &&
                temperatures[i] > temperatures[stack[stack.length - 1]]
            ) {
                const prevDay = stack.pop()!;
                result[prevDay] = i - prevDay;
            }
            stack.push(i);
        }

        return result;
    }
}
