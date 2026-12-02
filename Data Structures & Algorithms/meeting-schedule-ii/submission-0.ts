/**
 * Definition of Interval:
 * class Interval {
 *   start: number;
 *   end: number;
 *   constructor(start: number, end: number) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {boolean}
     */
    minMeetingRooms(intervals: Interval[]): number {
        const n = intervals.length;
        const starts = new Int32Array(n);
        const ends = new Int32Array(n);
        for (let i=0;i<n;i++){
            starts[i]=intervals[i].start;
            ends[i]=intervals[i].end;
        }
        starts.sort();
        ends.sort();
        let s=0;
        let e=0;
        let rooms=0;
        let maxRooms=0;
        while (s<n){
            if(starts[s]<ends[e]){
                rooms++;
                maxRooms = Math.max(maxRooms,rooms);
                s++;
            }else{
                rooms--;
                e++;
            }
        }
        return maxRooms;
    }
}
