const fs = require("fs");

const readFile = (fileName) => {
  return JSON.parse(fs.readFileSync(`./data/${fileName}`, "utf-8"));
};

const writeFile = (fileName, data) => {
  return fs.writeFileSync(`./data/${fileName}`, JSON.stringify(data, null, 2));
};

module.exports = {
  readFile,
  writeFile,
};
