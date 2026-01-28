<<<<<<< HEAD
import { useNavigate } from "react-router-dom";
import { logout } from "../../utils/auth";
export default function TrainerTopbar() {
  const navigate = useNavigate();
  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header
      style={{
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 18px",
        borderBottom: "1px solid #eee",
        background: "#fff",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <div>
        <h3 className="text-xl font-bold text-primary-600" style={{ margin: 0 }}>Trainer Dashboard</h3>
        <p className="text-sm text-gray-500" style={{ margin: 0, color: "#666", fontSize: 12 }}>
          Manage courses, students, tasks and feedback
        </p>
      </div>

      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button  style={btnStyle} onClick={() => navigate("/trainer/courses")} >+ Create Course</button>        
        <button style={btnStyle} onClick={() => navigate("/trainer/profile")}> Hi , Trainer</button>
        <button style={btnStyle} onClick={handleLogout}>Log Out</button>
=======
import { useNavigate } from 'react-router-dom';
import { logout } from '../../utils/auth';

export default function TrainerTopbar({ onMenuClick }) {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <header className="h-16 bg-white border-b border-gray-100 sticky top-0 z-20">
      <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onMenuClick}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-gray-200"
            aria-label="Open menu"
          >
            ☰
          </button>

          <div className="min-w-0">
            <h3 className="text-xl font-bold text-primary-600 m-0 truncate">Trainer Dashboard</h3>
            <p className="text-xs text-gray-500 truncate">Manage courses, students, tasks and feedback</p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-end">
          <button
            type="button"
            className="px-3 py-2 rounded-lg border border-gray-200 bg-primary-600 text-white font-semibold text-sm"
            onClick={() => navigate('/trainer/courses')}
          >
            + Create Course
          </button>

          <button
            type="button"
            className="px-3 py-2 rounded-lg border border-gray-200 bg-primary-600 text-white font-semibold text-sm"
            onClick={() => navigate('/trainer/profile')}
          >
            Hi, Trainer
          </button>

          <button
            type="button"
            className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-gray-900 font-semibold text-sm"
            onClick={handleLogout}
          >
            Log Out
          </button>
        </div>
>>>>>>> admin_side
      </div>
    </header>
  );
}
<<<<<<< HEAD
//<div style={{ fontWeight: 600 }}>Hi, Trainer</div>  /trainer/profile
 //<NavLink to="/trainer/students" style={linkStyle}>Student Page</NavLink>
const btnStyle = {
  padding: "8px 12px",
  borderRadius: 10,
  border: "1px solid #ddd",
  background: "#7c3aed",
  color: "#fff",
  cursor: "pointer",
};




  // return (
  //   <div style={topbar}>
  //     <div style={{ fontWeight: 900 }}>Trainer Panel</div>

  //     <button style={btnLogout} onClick={handleLogout}>
  //       Logout
  //     </button>
  //   </div>
=======
>>>>>>> admin_side
