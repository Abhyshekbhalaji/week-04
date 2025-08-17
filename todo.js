import {Command} from 'commander';
import fs from 'fs';
import chalk from 'chalk';
const program = new Command();

program.name('todo')
.description("Add your tasks and time")
.version("0.0.1");


function pushToJSON(text){
    const jsonString = JSON.stringify(text, null, 2);
 fs.writeFile('todos.json' ,jsonString,(err)=>{
    if(err){
        console.log(`${chalk.red(err)}`);
        return;
    }
    
 })   

}
function fetchJSON(){
    if(fs.existsSync('todos.json')){
       
        try {
            const arr=fs.readFileSync('todos.json','utf-8');
            const content=JSON.parse(arr);
            return content;
        } catch (err) {
            console.log(err);
            return [];
        }
    }else{
        return [];
    }
}
function getId(todo){
    if(todo.length==0){
        return 1;
    }
    let id=0;
    for(let i = 0 ; i< todo.length;i++){
    id=Math.max(id,todo[i].id);
    }
    return id+1;
}
program.command("add").argument('<string>',"Tasks needed to be added").option('--time <time>',"Time to be done").action((task,options)=>{
   var todos= fetchJSON();
    
    let jsonObject={
        id:getId(todos),
        todo:task,
        time:options.time?options.time:null
    }
    todos.push(jsonObject);
    pushToJSON(todos);
    console.log(`${chalk.yellow(`The id of the task you added is ${jsonObject.id}`)}`);
    
    })


program.command("delete").argument('<number>',"Id to be deleted").option('--t <text>','Task text')
.action((taskId,options)=>{
    var todos=fetchJSON();
    var content = todos.filter((task)=> (
       
        task.id!=taskId
    ));
    if(content.length==todos.length){
        console.log(chalk.red('The id is not present in the list'));
        return ;
    }
todos=content;
pushToJSON(todos);
console.log(`${chalk.blue.underline('Deleted successfully')}`);
})


program.command('display').action(()=>{
    var todos = fetchJSON();
    for(let i = 0;i< todos.length;i++){
       let task=todos[i];
        console.log(`${task.id}   ${task.todo}  ${task.time==null?"Not mentioned" :task.time}`);
    }
})

program.command("update")
.argument('<number>','Task Id')
.option('--text <string>',"Task text to be replaced")
.option('--time <time>',"Time to be updated").action((taskId,options)=>{
    var time;
    var todos= fetchJSON();
    var replaceText;
    if(options.time){
        time=options.time;
    }
    if(options.text){
        replaceText=options.text;
    }
    var update=false;
    const id = parseInt(taskId);

    for(let i = 0;i<todos.length;i++){
        if(todos[i].id==id){
          
            if(time!=null){
                todos[i].time=time;
                update=true;
            }
            if(replaceText!=null){
                todos[i].todo=replaceText;
                update=true;
            }
            break;
        }
    }
    if(!update){
        console.log(`${chalk.gray('Check the id you provided')}`)
        return ;
    }
    pushToJSON(todos);
    console.log(`${chalk.green.underline('Updated successfully')}`);
})
program.parse();