import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Todo from "./Todo";
import Task from "./Task";




const tasks = [
    { id: 1, name: "Learn React", hours: 2, isDone: true },
    { id: 2, name: "Study RAG (LLM)", hours: 3, isDone: false },
    { id: 3, name: "Do Research", hours: 1, isDone: true },
  ];


function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <Mydetails></Mydetails>
      <Mydetails1></Mydetails1>
      <Device mobile ='Vivo' laptop='Mac' mobilePrice='90,000' laptopprice='120,000' ></Device>
      <Student></Student> */}

      <Todo task="React Learn" isDone={true}></Todo>
      <Todo task="LLM learn" isDone={false}></Todo>
      <Todo task="Research learn" isDone={false}></Todo>
      <Student cgpa={cgpa} year={year}></Student>
      <Task tasks={tasks}></Task>
      
      <Mydetails></Mydetails>
    </>
  );
}

function Mydetails() {
  return (
    <div className="mydetails">
      <h2>My Name is: Syed Shariful Alam Opu</h2>
      <h2>I am 28 yeard old</h2>
      <h2>I am a Software Engineer</h2>
    </div>
  );
}
function Mydetails1() {
  const myDetails = {
    margin: "20px",
    border: "2px solid purple",
    padding: "15px",
    borderRadius: "10px",
  };

  return (
    <div style={myDetails}>
      <h2>My Name is: Syed Shariful Alam Opu</h2>
      <h2>I am 28 yeard old</h2>
      <h2>I am a Software Engineer</h2>
    </div>
  );
}

function Device(props) {
  console.log(props);
  return (
    <div className="mydetails">
      <h2>
        I have a {props.mobile} and a {props.laptop}
      </h2>
      <h2>
        Price of my {props.mobile} is {props.mobilePrice}
      </h2>
      <h2>
        Price of my {props.laptop} is {props.laptopprice}
      </h2>
    </div>
  );
}

const { cgpa, year } = { cgpa: "3.58", year: "2024" };

function Student({ cgpa, year }) {
  return (
    <div className="mydetails">
      <h2>
        I passed at year:{year}
        <p>and my cgpa is: {cgpa}</p>
      </h2>
    </div>
  );
}

export default App;
