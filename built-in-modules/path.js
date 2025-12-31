const path = require("path");

const myPath = "/Users/a90974/Desktop/NodeJSTut/path.js";

const pathInfo = {
  fileName: path.basename(myPath), //tells the file name
  folderName: path.dirname(myPath), //tells the folder name
  fileExtension: path.extname(myPath), //tells the file extension
  absoluteOrNot: path.isAbsolute(myPath), //tells if the path is absolute
  detailInfo: path.parse(myPath), //tells the detailed information about the path
};

console.log(pathInfo);
