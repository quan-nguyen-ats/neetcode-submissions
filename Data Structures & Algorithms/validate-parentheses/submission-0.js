class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        if (s.length % 2 !== 0) return false

        const stack = []
        const charObj = {
            ')':'(',
            ']':'[',
            '}':'{'
        }

        for (const ch of s){
            if (ch in charObj) {
                if (stack.length > 0 && stack[stack.length -1] === charObj[ch]) {
                    stack.pop()
                } else {
                    return false
                }
                
            } else {
                stack.push(ch)
            }
        }

        return stack.length === 0
    }
}
