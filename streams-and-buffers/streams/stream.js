const fs = require("fs");
const path = require("path");

const readableStream = fs.createReadStream(
  path.join(__dirname, "../bigFile.txt"),
  {
    encoding: "utf-8",
    highWaterMark: 16,
  }
);

readableStream.on("data", (chunk) => {
  console.log("--New Chunk--");
  console.log(chunk);
});

readableStream.on("end", () => {
  console.log("Finished Reading");
});
