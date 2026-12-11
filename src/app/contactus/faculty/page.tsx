import FacultyProfile from "./FacultyProfile";

export default function Faculty() {
  return (
    <div className=" flex flex-col gap-10">
      <div className="header2" style={{ textAlign: "center", paddingTop: "2rem" }}>
        Faculty
      </div>
      <FacultyProfile></FacultyProfile>
    </div>
  );
}
