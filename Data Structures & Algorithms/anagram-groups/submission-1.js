class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const res = new Map()

        for (const s of strs) {
            const key = s.split("").sort().join("")
            if (!res.has(key)) res.set(key, [])

            res.get(key).push(s)
        }

        return Array.from(res.values())
    }
}
