// let arr = [1,2,3,4,5];
// let result = arr.forEach((a) =>{
//     console.log(a+1)
// })
// // console.log(result)

// let arr2 = arr;

// arr2[0] = "botto";
// console.log(arr[0])

// for(let i=0; i<arr.length; i++){
//     // console.log(arr[i]);
//     console.log(arr[i]+1);

// }
// let result1= arr.reduce((a,b)=>{
//     return a+b;
// })
// console.log(result1)

// let arrResult =0;

// for(let i=0; i<arr.length; i++){
//     arrResult += arr[i];
// }

// console.log(arrResult);

// arr.forEach((a) =>{
//     // console.log(a);
//     arrResult += a;
// })

// console.log(arrResult);

// function userData({user}){
//     console.log(user);
// }

// let user1 = {
//     name:"ismail",
//     age:28
// }

// let data ={
//     user:[
//         {id:"1",name:"ismail"},
//         {id:"2",name:"botto"}
//     ]
// }

// userData(data)

// let result45 = arr.map((value,i) =>{
//     console.log(i,value);
// })

// let result34 = arr.push(3,5);
// console.log(arr)

// arr.pop()
// console.log(arr)

// // arr.splice(0,2)
// // console.log(arr)

// arr.sort()
// console.log(arr)

// arr.sort((a,b) =>{
//     return b-a;
// })

// console.log(arr);

// let arr3 = [...arr];
// arr3[0] = 233;
// console.log(arr)
// console.log(arr3)

// const hashMap ={
//     "key1":"one",
//     "key2":"two",
//     num:3
// }

// console.log(hashMap["key1"])
// console.log(hashMap['num'])
// console.log(typeof(hashMap["num"].toString()))

const person1 ={
    name:"ismail",
    age:28,
    country:"bangladesh"
}

const person2 ={
    name:"alamin",
    age:29,
    holder:"job"
}

const person3 ={
    name:"botto",
    age:9,
    type:"student"
}

let personArr = [person1,person2,person3];
// console.log(personArr)

// let resultSub = personArr.forEach((a) =>{
//     // console.log(`name: ${a.name}; age:${a.age}`)
//     console.log(a)

// })

// let res = personArr.sort((a,b) =>{
//     return a.age-b.age;
// })

// console.log(res)

// function findDuplicates(arr){
//     const hashMap = {};
//     const duplicates = [];

//     for(let num of arr){
//         hashMap[num] = (hashMap[num] || 0) + 1;
//     }

//     for(let key in hashMap ){
//         if(hashMap[key] > 1){
//             duplicates.push(parseInt(key))
//         }
//     }

//     return duplicates;
// }

// const nums = [4,3,2,3,5,6,7,4,8];
// console.log(findDuplicates(nums))


// function findDuplicates(arr){
//     const hashMap = {};
//     const duplicates = [];

//     for(let num of arr){
//         hashMap[num] = (hashMap[num] || 0) +1;
//     }

//     for(let key in hashMap){
//         if(hashMap[key] >1){
//             duplicates.push(parseInt(key));
//         }
//     }
//     return duplicates;
// }

// const arr34 = [3,4,2,5,4,8,2]
// console.log(findDuplicates(arr34));

// function duplicateFinder(arr){
//     const hashMap = {};
//     const duplicates = [];

//     for(let num of arr){
//         hashMap[num] = (hashMap[num] ||0) +1;
//     }

//     for(let key in hashMap){
//         if(hashMap[key] > 1){
//             duplicates.push(parseInt(key));
//         }
//     }
//     return duplicates;
// }

// const arr = [3,1,2,4,3,6,4,2]
// console.log(duplicateFinder(arr));


// function findDuplicates(arr){
//     const hashMap = {};
//     const duplicatesArr = [];

//     for(let num of arr){
//         hashMap[num] = (hashMap[num] || 0) + 1;
//     }

//     for(let key in hashMap){
//         if(hashMap[key] > 1){
//             duplicatesArr.push(parseInt(key));
//         }
//     }

//     return duplicatesArr;
// }

// const arr = [4,3,4,5,2,4,5,3,9]
// console.log(findDuplicates(arr))

// function findFirstUniqueElement(arr){
//     const hashMap = {};

//     for(let num of arr){
//         hashMap[num] = (hashMap[num] || 0) +1;
//     }

//     for(let key in hashMap){
//         if(hashMap[key] === 1){
//             return key;
//         }
//     }

//     return -1;
// }

// const arr = [3,4,5,3,5,7,4]
// console.log(findFirstUniqueElement(arr))


// function findUniqe(arr){
//     const hashMap = {};

//     for(let num of arr){
//         hashMap[num] = (hashMap[num] || 0) + 1;
//     }
//     for(let num of arr){
//         if(hashMap[num] === 1){
//             return num;
//         }
//     }
//     return -1;
// }

// const nums = [ 35, 6, 7, 4, 5, 6];
// console.log(findUniqe(nums));

// function twoSum(nums,target){
//     const hashMap = {};

//     for(let i=0; i<nums.length; i++){
//         const compliment = target - nums[i];
//     }
// }

// const uniqe = {
//     1:"ismail",
//     2:"two"
// }

// console.log(uniqe["1"])


// function twoSum(nums,target){
//     const hashMap = {};

//     for(let i=0;i<nums.length;i++){
//         const compliment = target-nums[i];

//         if(compliment in hashMap){
//             return [hashMap[compliment],i]
//         }

//         hashMap[nums[i]] = i;
//     }
// }

// const nums = [2,4,5,6]
// const target = 8;
// console.log(twoSum(nums,target))

// function twoSum(nums,target){
//     const hashMap ={};

//     for(let i=0; i<nums.length; i++){
//         const compliment = target - nums[i];

//         if(compliment in hashMap){
//             return [hashMap[compliment],i]
//         }

//         hashMap[nums[i]] = i
//     }
//     return []
// }

// const nums = [2,4,5,6]
// const target = 8;
// console.log(twoSum(nums,target))

// function twoSum(nums,target){
//     const hashMap = {};

//     for(let i=0; i<nums.length; i++){
//         const compliment = target - nums[i];

//         if(compliment in hashMap){
//             return [hashMap[compliment],i]
//         }

//         hashMap[nums[i]] = i
//     }
//     return []
// }


// const nums = [2,4,5,6]
// const target = 8;
// console.log(twoSum(nums,target))


// function twoSum(nums,target){
//     const hashMap ={};
    
//     for(let i=0; i<nums.length; i++){
//         const compliment = target - nums[i];

//         if(compliment in hashMap){
//             return [hashMap[compliment],i]
//         }

//         hashMap[nums[i]] = i
//     }
//     return []
// }

// const nums = [2,3,4,2,4,5,6];
// const target = 11;
// console.log(twoSum(nums,target))


// function twoSum(nums,target){
//     const hashMap ={};

//     for(let i=0; i<nums.length; i++){
//         const compliment = target - nums[i];

//         if(compliment in hashMap){
//             return [hashMap[compliment],i]
//         }
//         hashMap[nums[i]] = i
//     }
//     return [];
// }

// const nums = [2,3,4,51,6,3];
// const target = 54;

// console.log(twoSum(nums,target))

// function isAnagram(s,t){
//     if(s.length !== t.length){
//         return false;
//     }

//     const count = {};
//     for(let char of s){
//         count[char] = (count[char] || 0) +1;
//     }
//     for(let char of t){
//         if(!count[char]) return false;
//         count[char]--;
//     }

//     return true;
// }

// function isAnagram(s,t){
//     if(s.length !== t.length) return false;

//     const count = {};

//     for(let char of s){
//         count[char] = (count[char] || 0 ) + 1;
//     }

//     for(let char of t){
//         if(!count[char]) return false;
//         count[char]--;
//     }

//     return true;
// }

// let first = "aamrs";
// let sec = "maraw";
// console.log(isAnagram(first,sec))

// function isAnagram(s,t){
//     if(s.length !== t.length) return false;
    
//     const count = {};

//     for(let char of s){
//         count[char] = (count[char] || 0) + 1;
//     }

//     for(let char of t){
//         if(!count[char]) return false;
//         count[char]--;
//     }
//     return true;
// }


// console.log(isAnagram("listen", "silent")); // Output: true
// console.log(isAnagram("rat", "car")); // Output: false

// function groupAnagram(strs){
//     const hashMap = {};

//     for(let str of strs){
//         const sortedStr = str.split('').sort().join('');

//         if(!hashMap[sortedStr]) {
//             hashMap[sortedStr] = []
//         }

//         hashMap[sortedStr].push(str)
//     }

//     return (hashMap);
// }
// console.log(groupAnagram(['eat','tan','nat','bat','ate']))


// function groupAnagram(strs){
//     const hashMap = {};

//     for(let str of strs){
//         const sortedStr = str.split('').sort().join('');

//         if(!hashMap[sortedStr]){
//             hashMap[sortedStr] = [];
//         }
//         hashMap[sortedStr].push(str);
//     }
//     return Object.values(hashMap);
// }

// console.log(groupAnagram(['eat','tan','nat','bat','ate']))

// function groupAnagram(strs){
//     const hashMap = {};

//     for(let str of strs){
//         const sortedStr = str.split('').sort().join('');

//         if(!hashMap[sortedStr]){
//             hashMap[sortedStr] = [];
//         }
//         hashMap[sortedStr].push(str);
//     }

//     return Object.values(hashMap);
// }

// console.log(groupAnagram(['eat','tan','nat','bat','ate']))

// function isAnagram(s,t){
//     if(s.length !== t.length) return false;

//     const count = {};

//     for(let char of s){
//         count[char] = (count[char] || 0) +1;
//     }

//     for(let char of t){
//         if(!count[char]) return false;
//         count[char]--;
//     }

//     return true;
// }


// console.log(isAnagram("Listen", "silent")); // Output: true
// console.log(isAnagram("rat", "car")); // Output: false

// function isAnagram(s,t){
//     if(s.length !== t.length) return false;
//     const count = {};

//     for(let char of s){
//         count[char] = (count[char] || 0) +1;
//     }

//     for(let char of t){
//         if(!count[char]) return false;
//         count[char]--;
//     }

//     return true;
// }

// console.log(isAnagram('listen','silents'))

// function groupAnagram(strs){
//     const hashMap = {};

//     for(let str of strs){
//         const sortedStr = str.split('').sort().join('');

//         if(!hashMap[sortedStr]){
//             hashMap[sortedStr] = [];
//         }

//         hashMap[sortedStr].push(str);
//     }
//     return Object.values(hashMap);
// }
// console.log(groupAnagram(['eat','tan','nat','bat','ate']))

// function groupAnagram(strs){
//     const hashMap = {};
//     for(let str of strs){
//         const sortedStr = str.split('').sort().join('');

//         if(!hashMap[sortedStr]){
//             hashMap[sortedStr] = [];
//         }
//         hashMap[sortedStr].push(str);
//     }
//     return Object.values()
// }

// function twoSum(nums,target){
//     const hashMap = {};

//     for(let i =0; i<nums.length; i++){
//         const compliement = target - nums[i];

//         if(compliement in hashMap){
//             return [hashMap[compliement],i]
//         }
//         hashMap[nums[i]]= i 
//     }
//     return [];
// }

// let nums = [2,3,6,7,8];
// let target = 14;

// console.log(twoSum(nums,target));


// function twoSum(nums,target){
//     const hashMap = {};

//     for(let i=0; i<nums.length; i++){
//         const compliemnet = target - nums[i];

//         if(compliemnet in hashMap){
//             return [hashMap[compliemnet],i];
//         }
//         hashMap[nums[i]] = i;
//     }
//     return [];
// }
// let nums = [2,3,6,7,8];
// let target = 14;

// console.log(twoSum(nums,target));


// function findDuplicates(arr){
//     const hashMap = {};
//     const duplicates = [];

//     for(let num of arr){
//         hashMap[num] = (hashMap[num] || 0) + 1;
//     }

//     for(let key in hashMap){
//         if(hashMap[key] > 1){
//             duplicates.push(parseInt(key));
//         }
//     }
//     return duplicates;

// }
// const nums = [4, 5, 6, 7, 4, 5];
// console.log(findDuplicates(nums));

// function findDuplicates(nums){
//     const hashMap = {};
//     const duplicates = [];

//     for(let num of nums){
//         hashMap[num] = (hashMap[num] || 0) +1;
//     }

//     for(let key in hashMap){
//         if(hashMap[key] > 1){
//             duplicates.push(parseInt(key));
//         }
//     }
//     return duplicates;
// }

// const nums = [4, 5, 6, 7, 4,6, 5];
// console.log(findDuplicates(nums));

// function findDuplicates(arr){
//     const hashMap = {};
//     const duplicates = [];

//     for(let num of arr){
//         hashMap[num] = (hashMap[num] || 0) +1;
//     }

//     for(let key in hashMap){
//         if(hashMap[key] > 1){
//             duplicates.push(parseInt(key));
//         }
//     }
//     return duplicates;
// }
// console.log(findDuplicates([2,3,4,2,5,4,7]))


// function findDuplicates(arr){
//     const hashMap = {};
//     const duplicates = [];

//     for(let num of arr){
//         hashMap[num] = (hashMap[num] || 0) + 1;
//     }

//     for(let key in hashMap){
//         if(hashMap[key] > 1){
//             duplicates.push(parseInt(key));
//         }
//     }
//     return duplicates;
// }

// console.log(findDuplicates([3,4,5,6,6,2,2,8,3,2]))


// function findDuplicates(arr){
//     const hashMap = {};
//      const duplicates = [];

//      for(let num of arr){
//         hashMap[num] = (hashMap[num] || 0) +1;
//      }

//      for(let key in hashMap){
//         if(hashMap[key] > 1){
//             duplicates.push(parseInt(key));
//         }
//      }
//      return duplicates;
// }

// console.log(findDuplicates([2,3,4,5,5,6,9,2,0]))

// function findUniqe(arr){
//     const hashMap ={};

//     for(let num of arr){
//         hashMap[num] = (hashMap[num] || 0) +1;
//     }

//     for(let key in hashMap){
//         if(hashMap[key] === 1){
//             return key;
//         }
//     }
//     return -1;
// }

// console.log(findUniqe([2,3,4,4,2,6]))

// function findUniqe(arr){
//     const hashMap = {};

//     for(let num of arr){
//         hashMap[num] = (hashMap[num] ||0) +1;
//     }

//     for(let num of arr){
//         if(hashMap[num] === 1){
//             return num;
//         }
//     }

//     return -1;
// }

// console.log(findUniqe([2,3,4,5,2,4,3]))

// function towSum(nums,target){
//     const hashMap = {};

//     for(let i=0; i<nums.length; i++){
//         const compliement = target - nums[i];

//         if(compliement in hashMap){
//             return [hashMap[compliement],i]
//         }

//         hashMap[nums[i]] = i;
//     }
//     return [];
// }

// console.log(towSum([2,3,3,5,7,1,9,3],9))

// function twoSum(nums,target){
//     const hashMap = {};

//     for(let i=0; i<nums.length; i++){
//         const compliement = target - nums[i];

//         if(compliement in hashMap){
//             return [hashMap[compliement],i]
//         }
//         hashMap[nums[i]] = i;
//     }
//     return [];
// }

// console.log(twoSum([3,4,5,5,6,1],5))

// function twoSum(nums,target){
//     const hashMap = {};

//     for(let i=0; i<nums.length; i++){
//          const compliemnt = target -nums[i];

//          if(compliemnt in hashMap){
//             return [hashMap[compliemnt],i]
//          }
//          hashMap[nums[i]] = i;
//     }
//     return [];
// }
// console.log(twoSum([2,4,55,6,6,2],61))

// function isAnagram(s,t){
//     if(s.length !== t.length) return false;

//     const count = {};

//     for(let char of s){
//         count[char] = (count[char] || 0) + 1;
//     }

//     for(let char of t){
//         if(!count[char]) return false;
//         count[char]--;
//     }

//     return true;
// }

// console.log(isAnagram('listen','silents'))

// function isAnagram(s,t){
//     if(s.length !== t.length) return false;
//     const count = {};

//     for(let char of s){
//         count[char] = (count[char] ||0) +1;
//     }

//     for(let char of t){
//         if(!count[char]) return false;
//         count[char]--;
//     }

//     return true;
// }

// console.log(isAnagram('nor','rojn'))


// function isAnagram(s,t){
//     if(s.length !== t.length) return false;

//     const count = {};

//     for(let char of s){
//         count[char] = (count[char] ||0) + 1;
//     }

//     for(let char of t){
//         if(!count[char]) return false;
//         count[char]--;
//     }

//     return true;
// }

// console.log(isAnagram('ijji','jiji'))



// ----- isAnagram done----