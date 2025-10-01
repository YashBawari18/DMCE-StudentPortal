import React from "react";
import logo from "../assets/Csi Logo.png";
import ActivityLogo from "../assets/Activities.png";
import AdmissionLogo from "../assets/Admission.png";
import DashboardLogo from "../assets/Dashboard.png";
import InternshipLogo from "../assets/Internship.png";
import StudentsLogo from "../assets/Students.png";
import PlacementLogo from "../assets/Placement.png";
import AchievementLogo from "../assets/Achievement.png";

const AdminStudent = () => {
  return (
    <div className="w-screen h-screen bg-white fixed top-0 left-0 flex">
      <div className="side-bar w-[17%] h-screen bg-[#1D3EA1] flex flex-col justify-around items-center">
        <div className="logo h-[25%] w-full flex justify-center items-center">
          <img src={logo} alt="CSI Logo" className="h-[115px] w-[115px]" />
        </div>
        <div className="nav-links h-[75%] w-full flex flex-col items-center gap-4 py-10">
          <button className="bg-[#F8F5FF] text-black border border-black rounded-[10px] w-[80%] h-[40px] font-normal hover:font-bold cursor-pointer transition-all ease-in-out duration-300 hover:-translate-y-1 flex items-center justify-center gap-2">
            <img
              src={DashboardLogo}
              alt="Dashboard"
              className="h-[25px] w-[25px]"
            />
            <span>DashBoard</span>
          </button>
          <button className="bg-[#F8F5FF] text-black border border-black rounded-[10px] w-[80%] h-[40px] font-normal hover:font-bold cursor-pointer transition-all ease-in-out duration-300 hover:-translate-y-1 flex items-center justify-center gap-2">
            <img
              src={AdmissionLogo}
              alt="Admission"
              className="h-[25px] w-[25px]"
            />
            <span>Admission</span>
          </button>
          <button className="bg-[#F8F5FF] text-black border border-black rounded-[10px] w-[80%] h-[40px] font-normal hover:font-bold cursor-pointer transition-all ease-in-out duration-300 hover:-translate-y-1 flex items-center justify-center gap-2">
            <img
              src={StudentsLogo}
              alt="Students"
              className="h-[25px] w-[25px]"
            />
            <span>Students</span>
          </button>
          <button className="bg-[#F8F5FF] text-black border border-black rounded-[10px] w-[80%] h-[40px] font-normal hover:font-bold cursor-pointer transition-all ease-in-out duration-300 hover:-translate-y-1 flex items-center justify-center gap-2">
            <img
              src={ActivityLogo}
              alt="Activities"
              className="h-[25px] w-[25px]"
            />
            <span>Activities</span>
          </button>
          <button className="bg-[#F8F5FF] text-black border border-black rounded-[10px] w-[80%] h-[40px] font-normal hover:font-bold cursor-pointer transition-all ease-in-out duration-300 hover:-translate-y-1 flex items-center justify-center gap-2">
            <img
              src={AchievementLogo}
              alt="Achievements"
              className="h-[25px] w-[25px]"
            />
            <span>Achievements</span>
          </button>
          <button className="bg-[#F8F5FF] text-black border border-black rounded-[10px] w-[80%] h-[40px] font-normal hover:font-bold cursor-pointer transition-all ease-in-out duration-300 hover:-translate-y-1 flex items-center justify-center gap-2">
            <img
              src={InternshipLogo}
              alt="Internship"
              className="h-[25px] w-[25px]"
            />
            <span>Internship</span>
          </button>
          <button className="bg-[#F8F5FF] text-black border border-black rounded-[10px] w-[80%] h-[40px] font-normal hover:font-bold cursor-pointer transition-all ease-in-out duration-300 hover:-translate-y-1 flex items-center justify-center gap-2">
            <img
              src={PlacementLogo}
              alt="Placement"
              className="h-[25px] w-[25px]"
            />
            <span>Placement</span>
          </button>
        </div>
      </div>
      <div className="main w-[83%]"></div>
    </div>
  );
};

export default AdminStudent;
