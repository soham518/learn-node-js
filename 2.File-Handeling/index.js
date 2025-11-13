// console.log("File Handeling in node js");
// import { readFile } from 'fs';
import {appendFile,readFile, writeFile, mkdir} from 'fs/promises';
//read file content
const read_file = async(fileName) => {
    const data = await readFile(fileName,'utf-8');
    console.log(data);
}
// read_file('sample.txt');

//create file

const create_file = async(fileName, content) => {
    await writeFile(fileName,content);
    console.log("File created successfully");
}

// create_file('demo.js',"console.log(2+2)");

//add content to a created file

const add_content = async(fileName,content) => {
    appendFile(fileName,content);
   console.log("Extra content added successfully");
} 
// add_content('demo.js',"console.log(5+5);");

// add new folder(mkdir);

const create_folder = async(folderName) => {
    await mkdir(folderName,{recursive: true});
}
// create_folder('components');
create_folder('src/utils');