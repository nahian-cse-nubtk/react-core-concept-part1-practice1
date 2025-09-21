import './App.css'
// import Todo1 from './Todo';
import Todo2 from './Todo';
import Actor from './Actor';
import Singer from './singer';

function App() {
const time = 50;
const actors = ['dev', 'jit', 'srabonti', 'keya payel'];

const singers = [
  {id: 1, name: "jit ganguli", age: 55 },
  {id: 2, name: "AR Rahaman", age: 59 },
  {id: 3, name: "Monali Thakur", age: 58 },
  {id: 4, name: "Sharaya Ghosal", age: 57 }
]
  return (
    <>
      <h1>React Core Concept Practice -1</h1>
      <div>
        <p>welcome to react</p>
      </div>
      <Person></Person>
      <Sport></Sport>
      <Single></Single>
      <Developer name ="Shaikh Al Nahian" tech ="javascript"></Developer>
      <Developer name= "Khalid Hasan" tech= "PHP"></Developer>
      <Player name= "Sakib Al Hasan" runs = '20'></Player>

      <Todo2 task = "home work" isDone ={false}></Todo2>
      <Todo2 task= "reading an article" isDone={true} time={time}></Todo2>
      {
      actors.map(actor=> <Actor actor = {actor}></Actor>)
      }
      {
        singers.map(singer=> <Singer key ={singer.id} singer={singer}></Singer>)
      }



    </>
  )
}

function Person(){
  const age = 17;
  return(
    <p>i am person with age {age}</p>
  )
}

function Sport(){
  return(
    <div>
      <h3>Cricket</h3>
      <p>Playing Cricket</p>
    </div>
  )
}

function Student(){
  // external css use
  <div className='student'>
    <p>Name: </p>
    <p>Dept: </p>
  </div>
}

function Single(){
  const age = 17;
  const name = 'nahian'

  //internal css
  const personStyle ={
    color: 'red',
    textAlgin: 'right'
  }

  return(
    <p style={personStyle}>I am a person {name} and {age}</p>
  )
}

function Developer(Props){
  console.log(Props);
  return(
    <div style={{
      border: '2px solid green',
      borderRadius: '20px',
      marginTop: '10px'
    }}>
{/* amra jehetu object paitaci tahole amra ata distructuring kore o access korte pare .name . tech use na kore */}
      <h3>Developer: {Props.name}</h3>
      <p>Technology: {Props.tech}</p>
    </div>
  )
}

function Player({name,runs = 0}){
  return(
    <div className='student'>
      <h3>Player Name: {name}</h3>
      <p>Runs: {runs}</p>
    </div>
  )

}


export default App
