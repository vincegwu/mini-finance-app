import { useEffect } from "react";
import ApexCharts from "apexcharts";

function Home() {
  useEffect(() => {
    // Set deploy date
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const now = new Date();
    const day = String(now.getDate()).padStart(2, "0");
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    document.getElementById("deploy-date").textContent = `${day} ${month} ${year}`;

    // Pie Chart
    const pieOptions = {
      series: [13, 43, 22],
      chart: { width: 380, type: "pie" },
      labels: ["Balance", "Expense", "Credit Loan"],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: { width: 200 },
            legend: { position: "bottom" },
          },
        },
      ],
    };
    const pieChart = new ApexCharts(document.querySelector("#pie-chart"), pieOptions);
    pieChart.render();

    // Bar Chart
    const barOptions = {
      series: [
        { name: "Income", data: [44, 55, 57, 56, 61, 58, 63, 60, 66] },
        { name: "Expense", data: [76, 85, 101, 98, 87, 105, 91, 114, 94] },
        { name: "Transfer", data: [35, 41, 36, 26, 45, 48, 52, 53, 41] },
      ],
      chart: { type: "bar", height: 350 },
      plotOptions: { bar: { horizontal: false, columnWidth: "55%", endingShape: "rounded" } },
      dataLabels: { enabled: false },
      stroke: { show: true, width: 2, colors: ["transparent"] },
      xaxis: { categories: ["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"] },
      yaxis: { title: { text: "$ (thousands)" } },
      fill: { opacity: 1 },
      tooltip: {
        y: { formatter: (val) => "$ " + val + " thousands" },
      },
    };
    const barChart = new ApexCharts(document.querySelector("#chart"), barOptions);
    barChart.render();

    // Cleanup on unmount
    return () => {
      pieChart.destroy();
      barChart.destroy();
    };
  }, []);

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <nav id="sidebarMenu" className="col-md-3 col-lg-3 d-md-block sidebar collapse">
          <div className="position-sticky py-4 px-3 sidebar-sticky">
            <ul className="nav flex-column h-100">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="/">
                  <i className="bi-house-fill me-2"></i> Overview
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/wallet">
                  <i className="bi-wallet me-2"></i> My Wallet
                </a>
              </li>
              {/* Add other links as needed */}
            </ul>
          </div>
        </nav>

        {/* Main Content */}
        <main className="main-wrapper col-md-9 ms-sm-auto py-4 col-lg-9 px-md-4 border-start">
          <div className="title-group mb-3">
            <h1 className="h2 mb-0">Overview</h1>
            <small className="text-muted">Hello Thomas, welcome back!</small>
          </div>

          {/* Charts */}
          <div className="row my-4">
            <div className="col-lg-7 col-12">
              <div className="custom-block custom-block-balance">
                <small>Your Balance</small>
                <h2 className="mt-2 mb-3">$254,800</h2>
              </div>

              <div className="custom-block bg-white">
                <h5 className="mb-4">History</h5>
                <div id="pie-chart"></div>
              </div>

              <div className="custom-block bg-white">
                <div id="chart"></div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="site-footer">
            <div className="container">
              <div className="row">
                <div className="col-lg-12 col-12">
                  <p className="copyright-text">
                    Mini Finance v1.0 — Deployed on <span id="deploy-date"></span> — rev:{" "}
                    <span id="commit-hash">d20bde5</span> — By Egwu Vincent Oko
                  </p>
                </div>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default Home;
