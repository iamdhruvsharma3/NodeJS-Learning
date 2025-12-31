const fs = require("fs");
const path = require("path");

const readableStream = fs.createReadStream(
  path.join(__dirname, "../../MyFolder/bigFile.txt")
);
const writableStream = fs.createWriteStream(
  path.join(__dirname, "../../MyFolder/output.txt")
);

readableStream.pipe(writableStream);
