export default function Course(info) {
  return <div className="course-card">
    <h5>{info.title}</h5>
    <div>Duration : {info.duration} Hours</div>
    <div>Fees : {info.fees}/-</div>
  </div>
}