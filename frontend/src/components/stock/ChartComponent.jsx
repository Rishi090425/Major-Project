import { useEffect, useRef } from 'react';
import './ChartComponent.css';

const ChartComponent = ({ data, symbol }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!data || data.length === 0) return;

    drawChart();
  }, [data]);

  const drawChart = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;

    // Clear canvas
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, width, height);

    // Get min and max prices
    const prices = data.map((d) => d.close);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const priceRange = maxPrice - minPrice;

    const chartWidth = width - 2 * padding;
    const chartHeight = height - 2 * padding;

    // Draw grid and axes
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;

    // Y-axis
    ctx.strokeStyle = '#333';
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.stroke();

    // X-axis
    ctx.beginPath();
    ctx.moveTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw price line
    ctx.strokeStyle = '#007bff';
    ctx.lineWidth = 2;
    ctx.beginPath();

    data.forEach((point, index) => {
      const x = padding + (index / (data.length - 1)) * chartWidth;
      const y =
        height - padding - ((point.close - minPrice) / priceRange) * chartHeight;

      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.stroke();

    // Draw labels
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';

    // Y-axis labels
    for (let i = 0; i <= 4; i++) {
      const price = minPrice + (i / 4) * priceRange;
      const y = height - padding - (i / 4) * chartHeight;
      ctx.fillText('$' + price.toFixed(0), padding - 25, y + 4);
    }

    // X-axis labels (first, middle, and last date)
    ctx.textAlign = 'center';
    ctx.fillText(data[0].date, padding, height - padding + 20);
    const middleIndex = Math.floor((data.length - 1) / 2);
    ctx.fillText(
      data[middleIndex].date,
      padding + (chartWidth / 2),
      height - padding + 20
    );
    ctx.fillText(
      data[data.length - 1].date,
      width - padding,
      height - padding + 20
    );
  };

  return (
    <div className="chart-container">
      <h3>Price Chart - {symbol}</h3>
      <canvas
        ref={canvasRef}
        width={600}
        height={400}
        className="chart-canvas"
      />
    </div>
  );
};

export default ChartComponent;
