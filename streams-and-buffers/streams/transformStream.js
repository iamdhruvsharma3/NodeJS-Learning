const fs = require("fs");
const zlib = require("zlib");
const path = require("path");

const gzip = zlib.createGzip();

fs.createReadStream(path.join(__dirname, "../../MyFolder/bigFile.txt"))
  .pipe(gzip)
  .pipe(
    fs.createWriteStream(path.join(__dirname, "../../MyFolder/bigFile.txt.gz"))
  )
  .on("finish", () => console.log("File compressed"));
