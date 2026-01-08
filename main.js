
export const capitalize = (str) => {
  return str.toUpperCase();
}

export const reverseString = (str) => {
  return str
    .split('')
    .reverse()
    .join('');
};

export const calculator = {
  add: (a, b) => {
    return a + b;
  },

  subtract: (a, b) => {
    return a - b;
  },

  divide: (a, b) => {
    return (a / b);
  },

  multiply: (a, b) => {
    return a * b;
  }
}

export const caesarCipher = (str, key = 0) => {

  if(key == 0){
    return str;
  }

  const alpha = 'abcdefghijklmnopqrstuvwxyz';
  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const split = str.split('');
  let shifted = '';

  for(const letter of split) {
    const alphaIndex = alpha.indexOf(letter);
    const upperIndex = upper.indexOf(letter);

    if(alphaIndex != -1) {
      const newIndex = alphaIndex + key;
      shifted += alpha.at(newIndex % alpha.length);

    } else if(upperIndex != -1) {
      const newIndex = upperIndex + key;
      shifted += upper.at(newIndex % upper.length);

    } else {
      shifted += letter;
    }
  }

  return shifted;
}

export const analyzeArray = (arr) => {

  const half = Math.round(arr.length / 2);
  const sorted = Array.from(arr).sort();

  const object = {
    average: arr[half],
    min: sorted.at(),
    max: sorted.at(-1),
    length: arr.length
  };
  return object;
}
