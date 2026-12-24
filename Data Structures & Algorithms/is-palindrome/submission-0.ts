class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let newStr = ""
        for (const c of s) {
            if (this.isAlphaNum(c)) {
                newStr += c.toLowerCase()
            }
        }

        return newStr === newStr.split("").reverse().join("")
    }

    isAlphaNum(c) {
        const code = c.charCodeAt(0)

        return (
            (code >= 48 && code <= 57) || // 0-9
            (code >= 65 && code <= 90) || // A-Z
            (code >= 97 && code <= 122)   // a-z
        );
    }
}
