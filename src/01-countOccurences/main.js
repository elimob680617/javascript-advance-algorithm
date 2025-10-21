function countOccurrencesV1(totalString, desiredChar) {
  let count = 0;
  for (const elemant of totalString) {
    if (elemant === desiredChar) count++;
  }
  return count;
}

function countOccurrencesV2(totalString, desiredChar) {
  return totalString.split(desiredChar).length - 1;
}

function countOccurrencesV3(totalString, desiredChar) {
  return [...totalString].filter((char) => char === desiredChar).length;
}

// Find Max "Num" in ArrOfNums

function findMaxNumberV1(arrOfNums) {
  return Math.max(...arrOfNums);
}

function findMaxNumberV2(arrOfNums) {
  let maxNum = arrOfNums[0];
  for (let elemant of arrOfNums) {
    if (maxNum < elemant) maxNum = elemant;
  }
  return maxNum;
}

// Change Title Case (UpperCase First Char and LowerCase Othe Chars)
function titleCaseV1(str) {
  const words = str.toLowerCase().split(" ");
  for (let i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }
  return words.join(" ");
}

function titleCaseV2(str) {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)} `)
    .join(" ");
}

// Reverse String
function reverseStringV1(str) {
  let reverseStr = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reverseStr += str[i];
  }
  return reverseStr;
}

function reverseStringV2(str) {
  return str.split("").reverse().join("");
}

console.log("V1", reverseStringV1("Elham"));
console.log("V2", reverseStringV2("Elham"));

// two sum

function twoSum(nums, target) {
  let map = {};
  for (let i = 0; (i = nums.length); i++) {
    let complementer = target - nums[i];
    if (map[complementer] !== undefined) {
      return [map[complementer], i];
    }
    map[nums[i]] = i;
  }
  return [];
}
