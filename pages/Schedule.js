import { useState } from "react";
import { scheduleData } from "../data/mockData";
import AddScheduleModal from "../components/AddScheduleModal";
import "./Schedule.css";

const days = [
  { key: "mon", label: "Monday" },
  { key: "tue", label: "Tuesday" },
  { key: "wed", label: "Wednesday" },
  { key: "thu", label: "Thursday" },
  { key: "fri", label: "Friday" },
];

function Schedule() {
  const [modalOpen, setModalOpen] = useState(false);
  const [schedules, setSchedules] = useState(scheduleData);

  const handleAddSchedule = (formData) => {
    console.log("New schedule added:", formData);
    // Here you can add logic to append the new schedule to the schedule data
    setModalOpen(false);
  };

  const leftDays = days.slice(0, 3);
  const rightDays = days.slice(3);

  return (
    <div className="page-enter">
      <div className="page-header">
        <div>
          <div className="page-title">Doctor Schedule</div>
          <div className="page-sub">Weekly overview · April 25–30, 2026</div>
        </div>
        <button className="btn btn-primary" onClick={() => setModalOpen(true)}>+ Add Schedule</button>
      </div>

      <div className="two-col">
        <div>
          {leftDays.map(({ key, label }) => (
            <div className="schedule-day" key={key}>
              <div className="day-label">{label}</div>
              {schedules[key].map((slot, i) => (
                <div className="schedule-slot" key={i}>
                  <div className="slot-bar" style={{ background: slot.color }} />
                  <div className="slot-time">{slot.time}</div>
                  <div className="slot-info">
                    <div className="slot-doctor">{slot.doctor}</div>
                    <div className="slot-spec">{slot.spec}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div>
          {rightDays.map(({ key, label }) => (
            <div className="schedule-day" key={key}>
              <div className="day-label">{label}</div>
              {schedules[key].map((slot, i) => (
                <div className="schedule-slot" key={i}>
                  <div className="slot-bar" style={{ background: slot.color }} />
                  <div className="slot-time">{slot.time}</div>
                  <div className="slot-info">
                    <div className="slot-doctor">{slot.doctor}</div>
                    <div className="slot-spec">{slot.spec}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}

          <div className="card" style={{ marginTop: 20 }}>
            <div className="card-header">
              <div className="card-title">Schedule Summary</div>
            </div>
            <div className="schedule-summary">
              <div>Total slots this week: <strong>42</strong></div>
              <div>Doctors scheduled: <strong>12</strong></div>
              <div>Peak day: <strong>Wednesday</strong></div>
              <div>Available slots: <strong style={{ color: "var(--emerald)" }}>18</strong></div>
            </div>
          </div>
        </div>
      </div>

      <AddScheduleModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onAdd={handleAddSchedule} />
    </div>
  );
}

export default Schedule;
