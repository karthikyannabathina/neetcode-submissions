class Solution {
    isAnagram(s, t) {

        // Step 1: Check string lengths
        if (s.length !== t.length) {
            return false;
        }

        // Step 2: Create a Map
        const map = new Map();

        // Step 3: Count characters in string s
        for (let i = 0; i < s.length; i++) {

            let char = s[i];

            if (map.has(char)) {
                map.set(char, map.get(char) + 1);
            } else {
                map.set(char, 1);
            }
        }

        // Step 4: Process string t
        for (let i = 0; i < t.length; i++) {

            let char = t[i];

            if (!map.has(char)) {
                return false;
            }

            map.set(char, map.get(char) - 1);

            if (map.get(char) < 0) {
                return false;
            }
        }

        // Step 5: All frequencies matched
        return true;
    }
}
