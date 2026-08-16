import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<p>Landing Page</p>} />
        <Route path="/courses" element={<p>Courses</p>} />
        <Route path="/courses/:courseId" element={<p>Course Details</p>} />
        <Route path="/learn/:courseId" element={<p>Course Player</p>} />
        <Route path="/learn/:courseId/quiz/:quizId" element={<p>Quiz</p>} />

        <Route path="/my-learning" element={<p>My Learning</p>} />
        <Route path="/profile" element={<p>Profile</p>} />
        <Route path="/instructor" element={<p>Instructor</p>} />
        <Route path="/instructor/courses" element={<p>Instructor Courses</p>} />
        <Route path="/instructor/courses/new" element={<p>Course Editor</p>} />
      </Routes>
    </Router>
  );
};
export default AppRouter;
