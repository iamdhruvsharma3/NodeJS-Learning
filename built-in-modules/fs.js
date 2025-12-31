const fs = require("fs");

//To create a folder
fs.mkdir("./MyFolder", (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("Folder created successfully");
  }
});

//To create a file and write content in it

const data = "This is a new file created using nodejs fs module";

fs.writeFile("./MyFolder/myFile.txt", data, (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("Write operation in file completed successfully");
  }
});

// const data2 = "Hi,this is a repeated content";

fs.writeFile("./myFolder/myFile.txt", data2, { flag: "a" }, (err) => {
  if (err) {
    console.log(err);
    return;
  } else {
    console.log("Writen to file successfully!");
  }
});

//To read the content of a file

fs.readFile("./MyFolder/myFile.txt", { encoding: "utf-8" }, (err, data) => {
  if (err) {
    console.log(err);
  } else {
    console.log("File contents read success");
    console.log(data);
  }
});

// to read and writre file synchrously

try {
  // Write to file synchronously
  fs.writeFileSync("./myFolder/myFileSync.txt", "myFileSync says Hi");
  console.log("Write operation successful");

  // Read file synchronously
  const fileData = fs.readFileSync("./myFolder/myFileSync.txt", "utf-8");
  console.log("Read operation successful. Here is the data:");
  console.log(fileData);
} catch (err) {
  console.log("Error occurred!");
  console.log(err);
}

// to read file directory

fs.readdir("./MyFolder", (err, files) => {
  if (err) {
    console.log(err);
  } else {
    console.log("File Directory read success");
    console.log(files);
  }
});

// to rename a file

fs.rename("./MyFolder/newFile.txt", "./newFolder/newFileAsync.txt", (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("File renamed successfully!");
});

// to delete a file

fs.unlink("./MyFolder/newFile.txt", (err) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log("File Deleted Successfully!");
});
