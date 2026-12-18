class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    /**
     * Cach 1: sap xep roi so sanh(sorting)
     * sap xep theo bang chu cai
     * do phuc tap: O(n log n + m log m)
     */
    // isAnagram(s, t) {
    //     if(s.length !== t.length) return false

    //     const sortedS=s.split('').sort().join('')
    //     const sortedT=t.split('').sort().join('')

    //     return sortedS === sortedT
    // }

    /**
     * Cach 2: đếm tần xuất bằng 2 hash table/map
     * do phuc tap: O(n + m)
     */

    // isAnagram(s, t) {
    //     if(s.length !== t.length) return false  
        
    //     const countS = new Map()
    //     const countT = new Map()

    //     for(let i = 0; i<s.length;i++) {
    //         countS.set(s[i],(countS.get(s[i]) || 0) + 1)
    //         countT.set(t[i],(countT.get(t[i]) || 0) + 1)

    //         console.log("s[i]", s[i], (countS.get(s[i]) || 0) + 1)
    //         console.log("t[i]", t[i], (countS.get(t[i]) || 0) + 1)
    //         console.log("===")
    //     }

    //     for (const [char, freq] of countS) {
    //         if (countT.get(char) !== freq) {
    //             return false
    //         }
    //     }

    //     return true
    // }

    isAnagram(s, t) {
        if(s.length !== t.length) return false  

        const count = new Array(26).fill(0)
        const base = 'a'.charCodeAt(0)

        for (let i = 0; i<s.length; i++){
            count[s.charCodeAt(i) - base]++
            count[t.charCodeAt(i) - base]--
        }

        for (const c of count) {
            if (c !== 0) {
                return false
            }
        }

        return true
    }
}
