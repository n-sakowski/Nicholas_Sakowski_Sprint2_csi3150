import { useNavigate } from "react-router-dom";

function ScheduleSummary({
  selectedCourses,
  onRemoveCourse,
}) {

  //following return statement is nonfunctional but should generally do the following:

  return(
    <>
    <div>
      {selectedCourses.length === 0 ? (
        <p>No courses selected yet.</p>
    ) : (
      <ul className="course-list">
        {selectedCourses.map((item) => (
          <li className="cart-item-info">
            <h4>{course.code}</h4>
            <h4>{course.title}</h4>
            <h4>{course.credits}</h4>
            <button className="btn-secondary"
            onClick={() => onRemoveCourse(course.id)}>
              Remove
            </button>
          </li>
            //  This would return something based on if there are 0 courses selected or not 0 selected.
            // remove button functionality would be implemented as hinted in App.jsx
        ))}
      </ul>
      )}
      {/* would show the total number of credits stored in a variable based on the count of all courses in the schedule */}
      <h2>
        Total Credits: {selectedCourses.credits}
      </h2>
      {/* would only display if there are too many credits: */}
      {selectedCourses.credits > 16 ? (
        <p>Warning: Credit overload (exceeds 16 credits)</p>
      )}
    </div>
     </>



    
  // )
}