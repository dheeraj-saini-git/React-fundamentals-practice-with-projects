import React from "react";

const UserInput = ({ userInput, onChange }) => {
  return (
    <div id="user-input">
      <form onSubmit={(e) => e.preventDefault()} >
          <div>
            <label htmlFor="initialInvestment">INITIAL INVESTMENT</label>
            <input
              id="initialInvestment"
              type="number"
              name="initialInvestment"
              onChange={onChange}
              value={userInput.initialInvestment}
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
            <label htmlFor="expectedReturn">EXPECTED RETURN (%)</label>
            <input
              id="expectedReturn"
              type="number"
              name="expectedReturn"
              onChange={onChange}
              value={userInput.expectedReturn}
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
