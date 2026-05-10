import React from "react";
import Layout from "../Layout/Layout";
import { TiHome } from "react-icons/ti";
import { PiWarningCircle } from "react-icons/pi";
import Chart from 'react-apexcharts'

const Dashboard = () => {
  return (
    <>
      <Layout>
        <div className="container-fluid" style={{ background: "#e8dfea" }}>
          <div className="row">
            <div className="col-sm-12" >
              <div className="col-sm-11 box">
                <div className="row">
                  <div className="col-sm-10">
                    <TiHome className="home text-light ms-3 fs-4" />{" "}
                    <b className="dash">Dashboard</b>
                  </div>
                  <div className="col-sm-2">
                    <span className="test">Overview</span>{" "}
                    <PiWarningCircle className="icon fs-5" />
                  </div>
                </div>
                <div className="row">
                  {/* start */}
                  <div className="col-sm-4 mt-4">
                    <div class="sales-card">
                      <div class="card-content">
                        <div class="header-section">
                          <h3 class="title">Weekly Sales</h3>
                          <div class="icon-box">
                            <svg
                              viewBox="0 0 24 24"
                              width="24"
                              height="24"
                              stroke="currentColor"
                              stroke-width="2"
                              fill="none"
                            >
                              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                            </svg>
                          </div>
                        </div>

                        <h1 class="amount">$ 15,0000</h1>
                        <p class="stats">Increased by 60%</p>
                      </div>

                      <div class="circle circle-1"></div>
                      <div class="circle circle-2"></div>
                    </div>
                  </div>
                  {/* end */}
                  <div className="col-sm-4 mt-4 box3">
                    {/* <p>Weakly sales</p>
                        <h3>$ 15,0000</h3>
                        <p className="para">Increased by 60%</p> */}

                    <div class="orders-card">
                      <div class="card-content">
                        <div class="header">
                          <h3 class="title">Weekly Orders</h3>
                          <svg
                            class="icon"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                          >
                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                          </svg>
                        </div>

                        <h1 class="count">45,6334</h1>
                        <p class="status">Decreased by 10%</p>
                      </div>

                      <div class="shape shape-1"></div>
                      <div class="shape shape-2"></div>
                    </div>
                  </div>
                  <div className="col-sm-4 mt-4">
                   <div class="orders-card">
                      <div class="card-content">
                        <div class="header">
                          <h3 class="title">Weekly Orders</h3>
                          <svg
                            class="icon"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                          >
                            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                          </svg>
                        </div>

                        <h1 class="count">45,6334</h1>
                        <p class="status">Decreased by 10%</p>
                      </div>

                      <div class="shape shape-1"></div>
                      <div class="shape shape-2"></div>
                    </div>
                  </div>
                  {/* </div> */}
                </div>
              </div>
            </div>
          </div>
          <div className="row">
          <div className="col-sm-12">
            <div className="row">
              <div className="col-sm-11 mt-4 box">
                <div className="row">
                  <div className="col-sm-8 bg-light">
                    <div className="row">
                      <div className="col-sm-6"><h6 className="ps-2 mt-5 heading">Visit And Sales Statistics</h6></div>
                      <div className="col-sm-6 ps-5 mt-5">
                        <div className="ring"><span className="ps-4">CHN</span></div>
                        <div className="ring2"><span className="ps-4 ">USA</span></div>
                        <div className="ring3"><span className="ps-4 ">UK</span></div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-sm-12">
                        <Chart 
    type="bar"
    height={370} // Stick ko 'long' karne ke liye height badhayi hai
    series={[
      { data: [10, 18, 7, 15, 11, 22, 14, 9] }, // Purple
      { data: [18, 14, 14, 7, 23, 7, 16, 18] }, // Pink
      { data: [35, 5, 15, 18, 11, 22, 7, 14] }  // Blue (JAN stick ko long kiya hai)
    ]}
    options={{
      colors: ['#9b51e0', '#ffa3a3', '#7dd3fc'],
      plotOptions: { bar: { columnWidth: '20%' } }, // Isse sticks ekdum 'thin' ho jayengi
      chart: { toolbar: { show: false } },
      dataLabels: { enabled: false },
      grid: { show: false },
      yaxis: { show: false },
      xaxis: { categories: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG'] }
    }}
  />
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-4 bg-light"><b className="mt-5 d-block">Traffic Source</b>
                    <Chart 
    type="donut"
    width={380}
    series={[44, 55, 41]} // Data values
    options={{
      colors: [ '#48dbfb', '#1dd1a1', '#ff7979'], // Pink, Blue, Teal colors
      labels: ['Category A',  'Category B', 'Category C'],
      legend: { position: 'bottom' },
      dataLabels: { enabled: false },
      plotOptions: { pie: { donut: { size: '65%' } } } // Donut hole size
    }}
  />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-sm-12 mb-4">
            <div className="col-sm-11 bg-light box-4 ">
               <div className="row">
            <div className="col-sm-12  mx-auto">
              <b className="pt-4 ps-1 d-block">Recent Tickets</b>
              <table className="table my-4">
                <thead className="table">
                  <tr>
                    <th>Assignee.</th>
                    <th>Subject</th>
                    <th>Status</th>
                    <th>Last Update</th>
                    <th>Tracking ID</th>
                  </tr>
                </thead>
                <tbody >
                  <tr>
                    <td><img src="/face1.jpg" className="face2" alt="" /><span className="ps-3">David Grey</span></td>
                    <td>Fund is not recieved</td>
                    <td><div className="name">Done</div></td>
                    <td>Dec 5, 2017</td>
                    <td>WD-12345</td>
                  </tr>
                   <tr>
                    <td><img src="/face1.jpg" className="face2" alt="" /><span className="ps-3">David Grey</span></td>
                    <td>Fund is not recieved</td>
                    <td><div className="name2">Done</div></td>
                    <td>Dec 5, 2017</td>
                    <td>WD-12345</td>
                  </tr>
                   <tr>
                    <td><img src="/face1.jpg" className="face2" alt="" /><span className="ps-3">David Grey</span></td>
                    <td>Fund is not recieved</td>
                    <td><div className="name3">Done</div></td>
                    <td>Dec 5, 2017</td>
                    <td>WD-12345</td>
                  </tr>
                   <tr>
                    <td><img src="/face1.jpg" className="face2" alt="" /><span className="ps-3">David Grey</span></td>
                    <td>Fund is not recieved</td>
                    <td><div className="name4">Done</div></td>
                    <td>Dec 5, 2017</td>
                    <td>WD-12345</td>
                  </tr>
                  
                </tbody>
              </table>
          </div>
      </div>
            </div>
          </div>
        </div>
        </div>
      </Layout>
    </>
  );
};

export default Dashboard;
