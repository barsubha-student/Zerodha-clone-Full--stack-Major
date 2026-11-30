import React from "react";
import "./Support.css";
function Hero() {
  return (
    <div className="container">
      <div className="row support-main">
        <div className="support-hero">
          <h1>Support Portal</h1>
          <button className="btn btn-primary">My Ticket</button>
        </div>

        <div className="input-group">
          <span className="input-group-text bg-white border-end-0">
            <i className="fa-solid fa-magnifying-glass"></i>
          </span>

          <input
            type="text"
            className="form-control border-start-0"
            placeholder="Eg: How do I open my account, How do I activate F&O"
          />
        </div>
      </div>
    </div>
  );
}

export default Hero;
