const os = require("os");

//os.uptime() tells how long the system has been running
const systemUptime = os.uptime();

//os.userInfo() returns the user information
const userInfo = os.userInfo();

//os.type() returns the operating system name
//os.release() returns the operating system release
//os.totalmem() returns the total memory of the system
//os.freemem() returns the free memory of the system

const otherInfo = {
  name: os.type(),
  release: os.release(),
  totalmem: os.totalmem(),
  freemem: os.freemem(),
};

console.log(systemUptime);
console.log(userInfo);
console.log(otherInfo);
