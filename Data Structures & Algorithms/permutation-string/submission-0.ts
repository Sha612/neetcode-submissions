class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1: string, s2: string): boolean {
        const len1 = s1.length;
        const len2 = s2.length;

        if (len1 > len2) return false;

        const s1Count = new Int32Array(26);
        const s2Count = new Int32Array(26);

        for (let i = 0; i < len1; i++) {
            s1Count[s1.charCodeAt(i) - 97]++;
            s2Count[s2.charCodeAt(i) - 97]++;
        }

        let matches = 0;
        for (let i = 0; i < 26; i++) {
            if (s1Count[i] === s2Count[i]) {
                matches++;
            }
        }

        let left = 0;
        for (let right = len1; right < len2; right++) {
            if (matches === 26) return true;

            // Add incoming right character
            const inIdx = s2.charCodeAt(right) - 97;
            s2Count[inIdx]++;
            if (s2Count[inIdx] === s1Count[inIdx]) {
                matches++;
            } else if (s2Count[inIdx] - 1 === s1Count[inIdx]) {
                matches--;
            }

            // Remove outgoing left character
            const outIdx = s2.charCodeAt(left) - 97;
            s2Count[outIdx]--;
            if (s2Count[outIdx] === s1Count[outIdx]) {
                matches++;
            } else if (s2Count[outIdx] + 1 === s1Count[outIdx]) {
                matches--;
            }

            left++;
        }

        return matches === 26;
    }
}
