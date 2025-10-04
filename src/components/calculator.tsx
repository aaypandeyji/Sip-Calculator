import { useMemo, useState } from "react";
import SliderInput from "./sliderInput";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const Calculator: React.FC = () => {
  const [monthly, setMonthly] = useState(25000);
  const [returnRate, setReturnRate] = useState(12);
  const [timePeriod, setTimePeriod] = useState(10);

  // Formula to calculate SIP
  const { futureValue, invested, profit } = useMemo(() => {
    let P = monthly; // monthly investment
    let r = returnRate / 100; // annual interest rate (in decimal)
    let n = 12; // Compounding periods per year (monthly)
    let t = timePeriod; // Time in years

    // Future Value formula
    let fv = P * ((Math.pow(1 + r / n, n * t) - 1) / (r / n)) * (1 + r / n);

    // Total invested amount
    let investedAmount = P * n * t;

    // Profit (returns)
    let profitAmount = fv - investedAmount;

    return {
      futureValue: Math.round(fv),
      invested: Math.round(investedAmount),
      profit: Math.round(profitAmount),
    };
  }, [monthly, returnRate, timePeriod]);

  //Doughnut chartData
  const chartData = useMemo(
    () => ({
      labels: ["Investment Amount", "Est. returns"],
      datasets: [
        {
          data: [invested, profit],
          backgroundColor: ["#34d399", "#60a5fa"],
          hoverBackgroundColor: ["#10b981", "#3b82f6"],
          borderWidth: 1,
        },
      ],
    }),
    [invested, profit]
  );

  const chartOptions = {
    plugins: {
      legend: {
        position: "top" as const,
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            return `₹ ${context.raw.toLocaleString()}`;
          },
        },
      },
    },
  };

  return (
    <div className="container max-w-6xl mx-auto p-10 shadow-lg rounded-xl bg-white">
      <h1 className="text-2xl font-semibold text-center mb-6">
        SIP Calculator
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-6">
          {/* Monthly investment */}
          <SliderInput
            title="Monthly Investment"
            type="₹"
            min={0}
            max={1000000}
            value={monthly === 0 ? 100 : monthly}
            setValue={setMonthly}
            step={500}
          />

          {/* Expected Return rate p.a */}
          <SliderInput
            title="Expected Return rate (p.a)"
            type="%"
            min={1}
            max={30}
            value={returnRate}
            setValue={setReturnRate}
            step={0.1}
          />

          {/* Time Period */}
          <SliderInput
            title="Time Period"
            type="Yr"
            min={1}
            max={40}
            value={timePeriod}
            setValue={setTimePeriod}
            step={1}
          />

          {/* Output Result */}
          <div>
            <span className="flex my-2">
              Invested Amount: ₹ {invested}
            </span>
            <span className="flex my-2">
              Est. returns: (Profit): ₹ {profit}
            </span>
            <span className="flex my-2">
              Total Value: ₹ {futureValue}
            </span>

            <button className="bg-green-500 hover:bg-green-600 text-white rounded-md ml-80 px-4 py-2 mt-4">
              INVEST NOW
            </button>
          </div>
        </div>

        {/* Doughnut */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full">
            <Doughnut data={chartData} options={chartOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
