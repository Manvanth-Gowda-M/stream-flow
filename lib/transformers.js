
module.exports = {
  uppercase: (str) => str.toUpperCase(),
  trim: (str) => str.trim(),
  json: (str) => JSON.parse(str),
  stringify: (obj) => JSON.stringify(obj)
};
