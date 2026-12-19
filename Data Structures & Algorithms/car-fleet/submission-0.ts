class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
        const n = position.length;
        // Sort car indices by starting position descending (closest to target first)
        const indices = Array.from({ length: n }, (_, i) => i);
        indices.sort((a, b) => position[b] - position[a]);

        let fleets = 0;
        let slowestTime = 0;

        for (const i of indices) {
            const arrivalTime = (target - position[i]) / speed[i];
            if (arrivalTime > slowestTime) {
                fleets++;
                slowestTime = arrivalTime;
            }
        }

        return fleets;
    }
}
