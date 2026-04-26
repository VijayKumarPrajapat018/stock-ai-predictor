import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler,
  } from 'chart.js';
  import { Line } from 'react-chartjs-2';
  
  ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
  );
  
  function PriceChart({ prices }) {
    const labels = prices.map((p) => p.date.slice(5));
    const closePrices = prices.map((p) => p.close);
    const isPositive = closePrices[closePrices.length - 1] >= closePrices[0];
  
    const data = {
      labels,
      datasets: [
        {
          label: 'Close Price',
          data: closePrices,
          borderColor: isPositive ? '#16a34a' : '#dc2626',
          backgroundColor: isPositive ? 'rgba(22,163,74,0.1)' : 'rgba(220,38,38,0.1)',
          borderWidth: 2,
          pointRadius: 3,
          fill: true,
          tension: 0.4,
        },
      ],
    };
  
    const options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) => `$${ctx.parsed.y.toFixed(2)}`,
          },
        },
      },
      scales: {
        x: {
          ticks: { maxTicksLimit: 8, font: { size: 11 } },
          grid: { display: false },
        },
        y: {
          ticks: {
            callback: (val) => `$${val.toFixed(0)}`,
            font: { size: 11 },
          },
        },
      },
    };
  
    return (
      <div className="chart-container">
        <h3 className="chart-title">30-Day Price History</h3>
        <div style={{ height: '250px' }}>
          <Line data={data} options={options} />
        </div>
      </div>
    );
  }
  
  export default PriceChart;