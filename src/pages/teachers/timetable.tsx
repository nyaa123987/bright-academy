"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const sidebar = document.getElementById("sidebar");
    const toggleButton = document.getElementById("toggle-btn");

    if (!sidebar || !toggleButton) return;

    function toggleSubMenu(button: HTMLButtonElement) {
      button.nextElementSibling?.classList.toggle("show");
      button.classList.toggle("rotate");

      if (sidebar && toggleButton) {
        if (sidebar.classList.contains("close")) {
        sidebar.classList.toggle("close");
        toggleButton.classList.toggle("rotate");
        }
      }
    }

    function toggleSidebar() {
      if (!sidebar || !toggleButton) return;

      sidebar?.classList.toggle("close");
      toggleButton?.classList.toggle("rotate");

      const openMenus = Array.from(
        sidebar.getElementsByClassName("show")
      ) as HTMLElement[];

      openMenus.forEach((ul) => {
        ul.classList.remove("show");

        const prev = ul.previousElementSibling;
        if (prev instanceof HTMLButtonElement) {
          prev.classList.remove("rotate");
        }
      });
    }

    function handleDropdownClick(e: Event) {
      if (e.currentTarget instanceof HTMLButtonElement) {
        toggleSubMenu(e.currentTarget);
      }
    }

    toggleButton?.addEventListener("click", toggleSidebar);

    const dropdownButtons = document.querySelectorAll<HTMLButtonElement>(".dropdown-btn");
    dropdownButtons.forEach((btn) => btn.addEventListener("click", handleDropdownClick));

    return () => {
      toggleButton?.removeEventListener("click", toggleSidebar);
      dropdownButtons.forEach((btn) =>
        btn.removeEventListener("click", handleDropdownClick)
      );
    };
  }, []);

  return (
    <section className="grid grid-cols-[auto_1fr]">

      <nav id="sidebar">
        <ul>
          <li>
            <span className="logo">Academy</span>
            <button id="toggle-btn">
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M440-240 200-480l240-240 56 56-183 184 183 184-56 56Zm264 0L464-480l240-240 56 56-183 184 183 184-56 56Z"/></svg>
            </button>
          </li>
          <li>
            <Link href="/teachers/dashboard">
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M520-600v-240h320v240H520ZM120-440v-400h320v400H120Zm400 320v-400h320v400H520Zm-400 0v-240h320v240H120Zm80-400h160v-240H200v240Zm400 320h160v-240H600v240Zm0-480h160v-80H600v80ZM200-200h160v-80H200v80Zm160-320Zm240-160Zm0 240ZM360-280Z"/></svg>
              <span>Dashboard</span>
            </Link>
          </li>
          <li className="active">
            <Link href="/teachers/timetable">
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Zm280 240q-17 0-28.5-11.5T440-440q0-17 11.5-28.5T480-480q17 0 28.5 11.5T520-440q0 17-11.5 28.5T480-400Zm-160 0q-17 0-28.5-11.5T280-440q0-17 11.5-28.5T320-480q17 0 28.5 11.5T360-440q0 17-11.5 28.5T320-400Zm320 0q-17 0-28.5-11.5T600-440q0-17 11.5-28.5T640-480q17 0 28.5 11.5T680-440q0 17-11.5 28.5T640-400ZM480-240q-17 0-28.5-11.5T440-280q0-17 11.5-28.5T480-320q17 0 28.5 11.5T520-280q0 17-11.5 28.5T480-240Zm-160 0q-17 0-28.5-11.5T280-280q0-17 11.5-28.5T320-320q17 0 28.5 11.5T360-280q0 17-11.5 28.5T320-240Zm320 0q-17 0-28.5-11.5T600-280q0-17 11.5-28.5T640-320q17 0 28.5 11.5T680-280q0 17-11.5 28.5T640-240Z"/></svg>
              <span>Timetable</span>
            </Link>
          </li>
          <li>
            <button className="dropdown-btn">
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M480-120 200-272v-240L40-600l440-240 440 240v320h-80v-276l-80 44v240L480-120Zm0-332 274-148-274-148-274 148 274 148Zm0 241 200-108v-151L480-360 280-470v151l200 108Zm0-241Zm0 90Zm0 0Z"/></svg>
              <span>Classes</span>
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg>
            </button>
            <ul className="sub-menu">
              <div>
                <li><Link href="/teachers/2i">Form 2I</Link></li>
                <li><Link href="/teachers/4n">Form 4N</Link></li>
                <li><Link href="/teachers/4b">Form 4B</Link></li>
              </div>
            </ul>
          </li>
          <li>
            <button className="dropdown-btn">
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M222-200 80-342l56-56 85 85 170-170 56 57-225 226Zm0-320L80-662l56-56 85 85 170-170 56 57-225 226Zm298 240v-80h360v80H520Zm0-320v-80h360v80H520Z"/></svg>
              <span>Gradebook</span>
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/></svg>
            </button>
            <ul className="sub-menu">
              <div>
                <li><Link href="/teachers/2i-grades">Form 2I</Link></li>
                <li><Link href="/teachers/4n-grades">Form 4N</Link></li>
                <li><Link href="/teachers/4b-grades">Form 4B</Link></li>
              </div>
            </ul>
          </li>
          <li>
            <Link href="/teachers/lessons">
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M360-240v-80h480v80H360Zm0-200v-80h480v80H360ZM120-640v-80h720v80H120Z"/></svg>
              <span>Lesson Plans</span>
            </Link>
          </li>
          <li>
            <Link href="/teachers/assignments">
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q65 0 123 19t107 53l-58 59q-38-24-81-37.5T480-800q-133 0-226.5 93.5T160-480q0 133 93.5 226.5T480-160q133 0 226.5-93.5T800-480q0-18-2-36t-6-35l65-65q11 32 17 66t6 70q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm-56-216L254-466l56-56 114 114 400-401 56 56-456 457Z"/></svg>
              <span>Assignments</span>
            </Link>
          </li>
          <li>
            <Link href="/teachers/messaging">
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M240-400h320v-80H240v80Zm0-120h480v-80H240v80Zm0-120h480v-80H240v80ZM80-80v-720q0-33 23.5-56.5T160-880h640q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H240L80-80Zm126-240h594v-480H160v525l46-45Zm-46 0v-480 480Z"/></svg>
              <span>Messaging</span>
            </Link>
          </li>
          <li>
            <Link href="/teachers/profile">
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#1f1f1f"><path d="M480-480q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 66-47 113t-113 47ZM160-160v-112q0-34 17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Zm80-80h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 5-14.5 14t-5.5 20v32Zm240-320q33 0 56.5-23.5T560-640q0-33-23.5-56.5T480-720q-33 0-56.5 23.5T400-640q0 33 23.5 56.5T480-560Zm0-80Zm0 400Z"/></svg>
              <span>Profile</span>
            </Link>
          </li>
        </ul>
      </nav>

      <main className="main">

        <div className="container">
          <h2>Your Weekly Timetable</h2>
          <p>
            Below is your personal teaching schedule for the week. 
            You can view lessons by day, check classroom allocations, 
            and keep track of upcoming sessions for all your classes.
          </p>
        </div>

        <div className="container">
          <h2>How to Use This Page</h2>
          <p>
            • Click on any class to view lesson details or prepare teaching materials.<br />
            • Hover over a period to view the subject, class group, and room number.<br />
            • Use the sidebar to switch between classes, gradebooks, and lesson plans quickly.<br />
            • Timetable updates made by the administration will automatically reflect here.
          </p>
        </div>

        <div className="container">
          <h2>This Week at a Glance</h2>
          <p>
            • Total Lessons: 18<br />
            • Free Periods: 4<br />
            • Most Busy Day: Wednesday<br />
            • Next Upcoming Lesson: Form 4N — Mathematics (10:40 AM, Room 12)<br /><br />
            Make sure you have uploaded lesson plans for each scheduled session. 
            You can manage your lesson plans using the “Lesson Plans” page in the sidebar.
          </p>
        </div>

      </main>

    </section>
  );
}
