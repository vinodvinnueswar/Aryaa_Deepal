import React from "react";

const Events = () => {
  return (
    <section className="eventsSection">

      <h2 className="eventsTitle">Wedding Celebrations</h2>

      <div className="eventsContainer">

        {/* EVENT 1 */}
        <div className="eventCard">
          <h3 className="eventName">Haldi Ceremony</h3>
          <p className="eventDate">10 December 2026</p>
          <p className="eventTime">10:00 AM</p>
          <p className="eventDesc">
            A joyful ritual filled with turmeric, laughter, and blessings.
          </p>
        </div>

        {/* EVENT 2 */}
        <div className="eventCard">
          <h3 className="eventName">Mehendi</h3>
          <p className="eventDate">11 December 2026</p>
          <p className="eventTime">4:00 PM</p>
          <p className="eventDesc">
            Celebrate love with vibrant colors, music, and beautiful henna.
          </p>
        </div>

        {/* EVENT 3 */}
        <div className="eventCard highlight">
          <h3 className="eventName">Wedding Ceremony</h3>
          <p className="eventDate">12 December 2026</p>
          <p className="eventTime">6:30 PM</p>
          <p className="eventDesc">
            The sacred union of two hearts, surrounded by love and blessings.
          </p>
        </div>

      </div>

    </section>
  );
};

export default Events;