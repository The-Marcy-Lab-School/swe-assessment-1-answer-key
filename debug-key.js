const fixVariables = (temp) => {
  let msg; // Declare outside blocks with let

  if (temp < 30) {
    msg = 'Pretty chilly.';
  } else if (temp < 70) {
    msg = 'Not bad.';
  } else if (temp < 100) {
    msg = 'On the hot side.';
  } else {
    msg = 'I will die of heat.';
  }

  console.log(msg);
  console.log("And that's how I feel about the temp!");
  return msg;
};

const doubleAllItemsPurely = (arr) => {
  const doubled = []; // Create new array
  for (let i = 0; i < arr.length; i++) {
    doubled.push(arr[i] * 2); // Push to new array
  }
  return doubled;
};

const sumArray = (nums) => {
  let sum = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
  }
  return sum;
};