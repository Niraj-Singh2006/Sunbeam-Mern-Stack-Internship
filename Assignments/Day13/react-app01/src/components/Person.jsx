import personImg from '../assets/pf.png'
import Course from './Course'

export default function Person() {
  const name = "Niraj Singh"
  const age = 20
  const addr = "Pune"
  return <div>
    <div> 
      <img src={personImg} width={120} />
      <h4>{name.toUpperCase()}</h4>
      Age:{age + 1} <br />
      Address:{addr}
      <hr />
      <Course title="MERN Full Stack" duration={80} fees={14000.0} />
      <Course title="Java Full Stack" duration={120} fees={18000.0} />
      <Course title="Data Structure and Algorithms" duration={40} fees={10000.0} />
    </div>
  </div>
}