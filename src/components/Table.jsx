import React, { useState } from "react";
import Layout from "../Layout/Layout";

const Table = () => {
  
  return (
    <>
    <Layout>
      <div className="row">
          <div className="row">
            <div className="col-sm-10 mt-2 mx-auto">
              <table className="table ">
                <thead className="table table-dark">
                      <tr>
                    <th>Sr.No.</th>
                    <th>Name</th>
                    <th>Contact</th>
                    <th>Email</th>
                    <th>Address</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>Jhon Doe</td>
                    <td>1234567890</td>
                    <td>Istanbul</td>
                    <td>jhon@email.com</td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td>Jhon Doe</td>
                    <td>1234567890</td>
                    <td>Istanbul</td>
                    <td>jhon@email.com</td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td>Jhon Doe</td>
                    <td>1234567890</td>
                    <td>Istanbul</td>
                    <td>jhon@email.com</td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td>Jhon Doe</td>
                    <td>1234567890</td>
                    <td>Istanbul</td>
                    <td>jhon@email.com</td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td>Jhon Doe</td>
                    <td>1234567890</td>
                    <td>Istanbul</td>
                    <td>jhon@email.com</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
      </div>
    </Layout>
    </>
  );
};

export default Table;
