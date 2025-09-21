import './App.css'

// export default function Todo1({task,isDone, time}){
//     if(isDone){
//         return(
//         <div className='student'>
//             <ul>
//                 <li>Task: {task} and time: {time}</li>
//             </ul>
//         </div>
//     )
//     }

//     else{
//         return <li className='student'>Do now: {task}</li>
//     }

// }


// conditional rendaring
// export default function Todo2({task, isDone, time =0}){
//     return(
//         isDone? <li>Done: {task}, time ={time} </li>: <li>no done: {task}</li>
//     )
// }

// export default function Todo2({task, isDone, time = 0}){
//     return(
//         isDone&&<li>Done task: {task} time: {time}</li>
//     )
// }

// export default function Todo2({task, isDone}){
//     return(
//         isDone||<li>Not Done: {task}</li>
//     )
// }

// export default function Todo2({task, isDone}){
//     if(isDone===true){
//          return null;
//     }
//     else{
//         return(
//             <li className='student'>pending: {task}</li>
//         )
//     }
// }

export default function Todo2({task, isDone, time}){
    const displayTime = time? time: 100;
    let listItem;
    if(isDone===true){
        listItem = <li>Done: {task} and time: {displayTime}</li>
    }
    else{
        listItem = <li>Not done: {task} and {displayTime} </li>
    }
    return listItem
}