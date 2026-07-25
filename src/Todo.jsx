// export default function Todo({ task, isDone }) {
//   return (
//     <li>
//       Task:{task}
//       {isDone}
//     </li>
//   );
// }
// export default function Todo({ task, isDone }) {
//   if (isDone){
//     return <li>Finished {task}</li>
//   }
//   else{
//     return <li>Work on: {task}</li>
//   }

// }
// export default function Todo({ task, isDone }) {

//     return(

//         <li>{isDone? 'Finished':'Work On'} : {task}</li>
//     )

// }
// export default function Todo({ task, isDone }) {

//     return(

//         <li> {task} {isDone && ' : Done'}  </li>
//     )

// }
// export default function Todo({ task, isDone }) {

//     return(

//         <li>  {task} {isDone || ' : Do It'}</li>
//     )

// }
export default function Todo({ task, isDone }) {
  let listitem;

  if (isDone) {
    listitem = <li>Finish : {task}</li>;
  } else {
    listitem = <li>Work On : {task}</li>;
  }

  return listitem
}
