class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const count = new Map()

        for(const num of nums) {
            const val = (count.get(num) || 0) + 1
            count.set(num, val)
        }

        const arr = Array.from(count.entries()).sort((a,b) => b[1] - a[1])
        console.log(arr)

        return arr.slice(0, k).map(entry => entry[0])
    }
}
