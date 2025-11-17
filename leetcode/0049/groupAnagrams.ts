// Given an array of strings strs, group the anagrams together. You can return the answer in any order.
// An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.
//
// Example 1:
// Input: strs = ["eat","tea","tan","ate","nat","bat"]
// Output: [["bat"],["nat","tan"],["ate","eat","tea"]]
//
// Example 2:
// Input: strs = [""]
// Output: [[""]]
//
// Example 3:
// Input: strs = ["a"]
// Output: [["a"]]
//
// Constraints:
// 1 <= strs.length <= 104
// 0 <= strs[i].length <= 100
// strs[i] consists of lowercase English letters.
function groupAnagrams(strs: string[]): string[][] {
    const anagramMap = new Map<string, string[]>();
    for (const str of strs) {
        const sorted = str.split("").sort().join("");
        if (anagramMap.has(sorted)) {
            const existing = anagramMap.get(sorted);
            if (anagramMap.has(sorted) && existing) {
                existing.push(str);
            }
        } else {
            anagramMap.set(sorted, [str]);
        }
    }
    return Array.from(anagramMap.values());
}

// # O(nklogk) time complexity, where n is the length of strs and k is the maximum length of a string in strs. The outer loop has complexity O(n) as we iterate through each string. Then, we sort each string in O(klogk) time
// # O(nk) space complexity, the total information content stored in sortedAnagramMap
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
