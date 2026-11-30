class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number}
     */
    eraseOverlapIntervals(intervals: number[][]): number {
        // Sort by end time ascending to always leave maximum room for future intervals
        intervals.sort((a, b) => a.at(1)! - b.at(1)!);

        let removals = 0;
        let prevEnd = intervals.at(0)!.at(1)!;

        for (let i = 1; i < intervals.length; i++) {
            const start = intervals[i].at(0)!;
            const end = intervals[i].at(1)!;

            if (start < prevEnd) {
                // Overlap detected: drop the current interval (which ends >= prevEnd)
                removals++;
            } else {
                // No overlap: advance prevEnd to this interval's end
                prevEnd = end;
            }
        }

        return removals;
    }
}
