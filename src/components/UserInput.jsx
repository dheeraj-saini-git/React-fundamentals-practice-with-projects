import React from "react";

const UserInput = ({ userInput, onChange }) => {
  return (
    <div id="user-input">
      <form onSubmit={(e) => e.preventDefault()} >
          <div>
            <label htmlFor="initialValue">INITIAL INVESTMENT</label>
            <input
              id="initialValue"
              type="number"
              name="initialValue"
              onChange={onChange}
              value={userInput.initialValue}
            />
          </div>

          <div>
            <label htmlFor="annualInvestment">ANNUAL INVESTMENT</label>
            <input
              id="annualInvestment"
              type="number"
              name="annualInvestment"
              onChange={onChange}
              value={userInput.annualInvestment}
            />
          </div>

          <div>
            <label htmlFor="expectedDuration">EXPECTED RETURN (%)</label>
            <input
              id="expectedDuration"
              type="number"
              name="expectedDuration"
              onChange={onChange}
              value={userInput.expectedDuration}
            />
          </div>

          <div>
            <label htmlFor="duration">DURATION (years)</label>
            <input
              id="duration"
              type="number"
              name="duration"
              onChange={onChange}
              value={userInput.duration}
            />
          </div>
      </form>
    </div>
  );
};

export default UserInput;
