class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals: number[][]): number[][] {
        // Sort intervals by start time ascending
        intervals.sort((a, b) => a.at(0)! - b.at(0)!);

        const merged: number[][] = [
            [intervals.at(0)!.at(0)!, intervals.at(0)!.at(1)!],
        ];

        for (let i = 1; i < intervals.length; i++) {
            const last = merged[merged.length - 1];
            const currStart = intervals[i].at(0)!;
            const currEnd = intervals[i].at(1)!;

            if (currStart <= last.at(1)!) {
                // Overlapping: extend the end of the previous interval
                last[1] = Math.max(last.at(1)!, currEnd);
            } else {
                // Non-overlapping: start a new interval
                merged.push([currStart, currEnd]);
            }
        }

        return merged;
    }
}
