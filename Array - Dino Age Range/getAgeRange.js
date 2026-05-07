/*
Algorithm: Get Age Range
Input: array of ages
Output: age range

1. IF ages.length >= 1
    1.1 SET maximumAge = ages[0]
    1.2 SET minimumAge = ages[0]

    1.3 SET index = 1

    1.4 WHILE index < ages.length
            IF ages[index] < minimumAge
                minimumAge = ages[index]

            IF ages[index] > maximumAge
                maximumAge = ages[index]

            index++

2. RETURN maximumAge - minimumAge
*/

export function getAgeRange(ages) {
  if (ages.length >= 1) {
    let maximumAge = ages[0];
    let minimumAge = ages[0];
    for (let index = 1; index < ages.length; index++) {
      if (ages[index] < minimumAge) {
        minimumAge = ages[index];
      }
      if (ages[index] > maximumAge) {
        maximumAge = ages[index];
      }
    }
    return maximumAge - minimumAge;
  } else {
    return 0;
  }
}

// Time complexity: O(n)
// Space complexity: O(1)
