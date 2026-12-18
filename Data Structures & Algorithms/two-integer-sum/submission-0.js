class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    // twoSum(nums, target) {
    //     for(let i = 0; i < nums.length; i++) {
    //         for(let j = 0; j < nums.length;j++){
    //             if (nums[i] + nums[j]===target) {
    //                 return [i, j]
    //             }
    //         }
    //     }
    // }

    twoSum(nums, target) {
        const seen = new Map()

        for (let i = 0; i<nums.length;i++) {
            const diff = target - nums[i]
            console.log(diff)

            if (seen.has(diff)) {
                return [seen.get(diff), i]
            }

            seen.set(nums[i], i)
        }

    }
}
