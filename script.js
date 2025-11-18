// Chart.js configuration for Today's trends
document.addEventListener("DOMContentLoaded", function () {
  const ctx = document.getElementById("trendsChart");

  if (ctx) {
    new Chart(ctx, {
      type: "line",
      data: {
        labels: ["", "", "", "", "", "", "", "", "", "", "", ""],
        datasets: [
          {
            label: "Trends",
            data: [200, 280, 250, 320, 380, 420, 350, 280, 320, 380, 350, 300],
            borderColor: "#3751ff",
            backgroundColor: "rgba(55, 81, 255, 0.1)",
            fill: true,
            tension: 0.4,
            borderWidth: 2,
            pointRadius: 0,
            pointHoverRadius: 6,
            pointHoverBackgroundColor: "#3751ff",
            pointHoverBorderColor: "#fff",
            pointHoverBorderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        aspectRatio: 2,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            mode: "index",
            intersect: false,
            backgroundColor: "#252733",
            padding: 12,
            cornerRadius: 8,
            titleColor: "#fff",
            bodyColor: "#fff",
            displayColors: false,
          },
        },
        scales: {
          x: {
            grid: {
              display: false,
              drawBorder: false,
            },
            ticks: {
              display: false,
            },
          },
          y: {
            beginAtZero: true,
            grid: {
              color: "#f0f0f0",
              drawBorder: false,
            },
            ticks: {
              display: false,
            },
          },
        },
        interaction: {
          mode: "nearest",
          axis: "x",
          intersect: false,
        },
      },
    });
  }
});
