/**
 * COMPONENT: App.jsx (Main Parent Component)
 * ------------------------------------------
 * This is the main component of the app.
 * It stores the `selectedCourses` state (the courses the user has added).
 * It passes data and functions down to child components.
 */
import { useState } from "react";
import { COURSES } from "./courses";
import CourseList from "./CourseList";

function App() {
  const [selectedCourses, setSelectedCourses] = useState([]);

  // Adds a course to selectedCourses if it is not already in the list
  function handleAddCourse(course) {
    // .some() checks if at least one course in selectedCourses already has the same id (returns true or false)
    const alreadyAdded = selectedCourses.some((item) => item.id === course.id);
    if (alreadyAdded) return;

    selectedCourses.push(course);
    setSelectedCourses(selectedCourses);
  }

  function handleRemoveCourse(courseId) {
    // this function would be able to remove a course when the remove button is pressed for a specific course, if implemented.
    // using .filter is highly important to make this functional
  }

  return (
    <main>
      <h1>OU CSE Semester Course Planner</h1>
      <p>Selected Courses: {selectedCourses.length}</p>

      <CourseList courses={COURSES} onAddCourse={handleAddCourse} />

      <hr />
      {/* TICKET 2: Render your ScheduleSummary component below this line */}
      {/* 
        App.jsx should pull the information in ScheduleSummary.jsx here in order to display the html as requested
      */}
    </main>
  );
}

export default App;
