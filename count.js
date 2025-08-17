import {Command} from "commander";
import fs from 'fs';
import path from 'path';
import chalk from "chalk";
const program= new Command();

 program.name("count-chars")
 .description("cli to count chars in a file")
 .version("0.0.1");

 program.command("count").description("Counts char present in the file").argument('<string>','filename to be counted').option('--dir <directory> ', 'directory of the file')
 .action((filename,option)=>{

    let filepath=filename;
        if(option.dir){
          filepath = path.join(option.dir, filename);
        }  
       
    try {
        fs.readFile(filepath, "utf-8", (err,data)=>{
            if(err){
console.log(chalk.red.bold("file not Found"))
 return ;
            } 
            const content= data.trim();
            console.log(chalk.green.underline(`You have ${chalk.white.bold(content.length)} words in this file ${chalk .yellow(filename)}`));
        })

     } catch (err) {
        console.log(err);
     }
 })
program.parse();