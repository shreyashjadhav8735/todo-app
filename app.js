let tasks = [
    {id:1, title:"gym", done:false},
    {id:2, title:"study", done:true}
];
const tasklist = document.querySelector("#tasklist");
const render = ()=>{
    tasklist.innerHTML="";
    tasks.forEach((task)=>{
        const li =document.createElement("li");
        li.textContent=task.title;
        tasklist.appendChild(li);
    });
};
render();
const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");

taskForm.addEventListener("submit",(e)=>{
    e.preventDefault();
    const title = taskInput.value.trim();
    if(title==="") return;
    tasks = [...tasks, {id:Date.now(),title,done:false}];
    taskInput.value="";
    render();
});