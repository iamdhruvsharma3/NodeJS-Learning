const fs = require("fs");

const writeableStream = fs.createWriteStream("output.txt");

writeableStream.write("Hello");
writeableStream.write("World");
writeableStream.end();

writeableStream.on("finish", () => {
  console.log("Finished Writing");
});
