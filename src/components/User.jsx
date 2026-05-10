import React from 'react'
import Layout from '../Layout/Layout'

const User = () => {
  return (
    <>
    <Layout>
      <div className="row">
          <div className="row">
            <div className="col-sm-10 mt-2 mx-auto">
              <table className="table ">
                <thead className="table table-dark">
                      <tr>
                    <th>Username</th>
                    <th>Name</th>
                    <th>Contact</th>
                    <th>Email</th>
                    <th>Address</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><img src="/face1.jpg" className="face2" alt="" /><span className="ps-3">David Grey</span></td>
                    <td>Jhon Doe</td>
                    <td>1234567890</td>
                    <td>Istanbul</td>
                    <td>jhon@email.com</td>
                  </tr>
                  <tr>
                    <td><img src="/face1.jpg" className="face2" alt="" /><span className="ps-3">David Grey</span></td>
                    <td>Jhon Doe</td>
                    <td>1234567890</td>
                    <td>Istanbul</td>
                    <td>jhon@email.com</td>
                  </tr>
                  <tr>
                    <td><img src="/face1.jpg" className="face2" alt="" /><span className="ps-3">David Grey</span></td>
                    <td>Jhon Doe</td>
                    <td>1234567890</td>
                    <td>Istanbul</td>
                    <td>jhon@email.com</td>
                  </tr>
                  <tr>
                    <td><img src="/face1.jpg" className="face2" alt="" /><span className="ps-3">David Grey</span></td>
                    <td>Jhon Doe</td>
                    <td>1234567890</td>
                    <td>Istanbul</td>
                    <td>jhon@email.com</td>
                  </tr>
                  <tr><td><img src="/face1.jpg" className="face2" alt="" /><span className="ps-3">David Grey</span></td>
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
  )
}

export default User