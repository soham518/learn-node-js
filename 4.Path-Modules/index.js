import path from "path";
//absolute path

const absolutePath = path.resolve();

// console.log("We are working in the directory (absolute-path):",absolutePath);

const extname = path.extname('resume.pdf');

console.log("extname of resume.pdf=",extname);
