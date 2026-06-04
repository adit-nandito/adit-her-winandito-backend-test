const LIMIT = 5000;
const program = () => {
  const juncArray = [];
  for (let i = 1; i <= LIMIT; i++) {
    const splitNumber = i.toString().split("");

    let x = 0;
    splitNumber.forEach((element) => {
      x += Number(element);
    });

    const b = i + x;
    juncArray.push(b);
  }

  const selfArray = [];
  for (let i = 1; i <= LIMIT; i++) {
    const isJunc = juncArray.find((number) => {
      return i === number;
    });

    if (!isJunc) selfArray.push(i);
  }

  let result = 0;
  selfArray.forEach((item) => (result += item));

  return result;
};
