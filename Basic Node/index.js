const fs = require("node:fs");

// file create
// fs.appendFile(path, data(file data), cb fnc)
// fs.writeFile
// fs.writeFile("hello.txt", "Hello, World!", (e)=>{
//     if(e) console.log(error);
//     console.log("create hello.txt");
// });

// folder create
// fs.mkdir(path, cb fnc)
// fs.mkdir("css", {recursive: true}, (e)=>{
//     if(e) console.log(error);
//     console.log("create CSS Folder");
// });

// fs.mkdir("Home/Sections/Topbar", {recursive: true}, (e)=>{
//     if(e) console.log(error);
//     console.log("create Nested Home Folder");
// });

// read file
// fs.readFile(path, encoding, cb fnc)
// fs.readFile("hello.txt", "utf-8", (e, data)=>{
//     if(e) console.log(error);
//     console.log(data);
// });

// read folder
// fs.readdir(path, cb fnc)
// fs.readdir('Home', (e, files)=>{
//     if(e) console.log(error);
//     console.log(files);
// });

// copy file
// fs.copyFile('old path with file name','new path with file name', cb fnc)
// fs.copyFile("hello.txt", "Home/Sections/copy.txt", (e)=>{
//     if(e) throw error;
//     console.log("copy hello.txt into home folder");
// });

// rename file
// fs.rename('oldname with path', 'newname with path', cb fnc)
// fs.rename("hello.txt", "World.txt", (e)=>{
//     if(e) throw error;
//     console.log("rename successfully");
// });

// fs.rename("World.txt", "world.txt", (e)=>{
//     if(e) throw error;
//     console.log("rename successfully");
// });

// rename folder
// fs.rename("Home/Sections", "Home/Components", (e)=>{
//     if(e) throw error;
//     console.log("rename Folder successfully");
// });

// delete file
// fs.rm(path, cb fnc)
// fs.rm("Home/index.html", (e)=>{
//     if(e) throw error;
//     console.log("Remove index.html");
// })

// delete folder
// fs.rmdir(path, cb fnc)
// fs.rmdir('world.txt',{recursive: true}, (e)=>{
//     if(e) throw error;
//     console.log("delete Home Folder");
// });