import React from 'react';
import { calculateInvestmentResults, formatter } from "../util/investment.js";


const Result = ({ input }) => {
  const resultData = calculateInvestmentResults(input)
  const initialInvestment =
    resultData[0].valueEndOfYear - resultData[0].interest - resultData[0].annualInvestment;

  return (
    <table className="result-table">
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {resultData.map(({ year, interest, valueEndOfYear, annualInvestment }) => {
          const totalInterest =
            valueEndOfYear - annualInvestment * year - initialInvestment;
          const totalAmountInvested = valueEndOfYear - totalInterest;
          return (
            <tr key={year} className="result-row">
              <td className="result-cell">{year}</td>
              <td className="result-cell">
                {formatter.format(valueEndOfYear)}
              </td>
              <td className="result-cell">{formatter.format(interest)}</td>
              <td className="result-cell">{formatter.format(totalInterest)}</td>
              <td className="result-cell">
                {formatter.format(totalAmountInvested)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default Result;
