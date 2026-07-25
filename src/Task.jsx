export default function Task({tasks}) {
  return (
    <div>
      <ul>
        {tasks.map((task) => 
          task.isDone? (
            <li className="mydetails">
              I am going to {task.name} for {task.hours} hour(s)
            </li>
          ): 
            (<li>
              I am going to {task.name} for {task.hours} hour(s)
            </li>)
        )}
      </ul>
    </div>
  );
}

// export default function Task({ tasks }) {
//   return (
//     <div>
//       <ul>
//         {tasks.map((task) =>
//           task.isDone ? (
//             <li key={task.id} className="mydetails">
//               I am going to {task.name} for {task.hours} hour(s)
//             </li>
//           ) : (
//             <li key={task.id}>
//               I am going to {task.name} for {task.hours} hour(s)
//             </li>
//           )
//         )}
//       </ul>
//     </div>
//   );
// }
