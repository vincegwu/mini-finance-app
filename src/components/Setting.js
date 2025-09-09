// src/components/Setting.js
import React, { useEffect } from "react";

const Setting = () => {
  useEffect(() => {
    // Set deployment date dynamically
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const now = new Date();
    const day = String(now.getDate()).padStart(2, "0");
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    const deployDate = document.getElementById("deploy-date");
    if (deployDate) {
      deployDate.textContent = `${day} ${month} ${year}`;
    }
  }, []);

  return (
    <main className="main-wrapper col-md-9 ms-sm-auto py-4 col-lg-9 px-md-4 border-start">
      <div className="title-group mb-3">
        <h1 className="h2 mb-0">Settings</h1>
      </div>

      <div className="row my-4">
        <div className="col-lg-7 col-12">
          <div className="custom-block bg-white">
            {/* Tabs Navigation */}
            <ul className="nav nav-tabs" id="myTab" role="tablist">
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link active"
                  id="profile-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#profile-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="profile-tab-pane"
                  aria-selected="true"
                >
                  Profile
                </button>
              </li>

              <li className="nav-item" role="presentation">
                <button
                  className="nav-link"
                  id="password-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#password-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="password-tab-pane"
                  aria-selected="false"
                >
                  Password
                </button>
              </li>

              <li className="nav-item" role="presentation">
                <button
                  className="nav-link"
                  id="notification-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#notification-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="notification-tab-pane"
                  aria-selected="false"
                >
                  Notification
                </button>
              </li>
            </ul>

            {/* Tabs Content */}
            <div className="tab-content" id="myTabContent">
              {/* Profile Tab */}
              <div
                className="tab-pane fade show active"
                id="profile-tab-pane"
                role="tabpanel"
                aria-labelledby="profile-tab"
                tabIndex="0"
              >
                <h6 className="mb-4">User Profile</h6>
                <form className="custom-form profile-form" action="#" method="post" role="form">
                  <input className="form-control" type="text" name="profile-name" id="profile-name" placeholder="John Doe" />

                  <input className="form-control" type="email" name="profile-email" id="profile-email" placeholder="Johndoe@gmail.com" />

                  <div className="input-group mb-1">
                    <img
                      src="images/profile/senior-man-white-sweater-eyeglasses.jpg"
                      className="profile-image img-fluid"
                      alt=""
                    />
                    <input type="file" className="form-control" id="inputGroupFile02" />
                  </div>

                  <div className="d-flex">
                    <button type="button" className="form-control me-3">
                      Reset
                    </button>
                    <button type="submit" className="form-control ms-2">
                      Update
                    </button>
                  </div>
                </form>
              </div>

              {/* Password Tab */}
              <div
                className="tab-pane fade"
                id="password-tab-pane"
                role="tabpanel"
                aria-labelledby="password-tab"
                tabIndex="0"
              >
                <h6 className="mb-4">Password</h6>
                <form className="custom-form password-form" action="#" method="post" role="form">
                  <input
                    type="password"
                    name="password"
                    id="password"
                    pattern="[0-9a-zA-Z]{4,10}"
                    className="form-control"
                    placeholder="Current Password"
                    required
                  />
                  <input
                    type="password"
                    name="new_password"
                    id="new_password"
                    pattern="[0-9a-zA-Z]{4,10}"
                    className="form-control"
                    placeholder="New Password"
                    required
                  />
                  <input
                    type="password"
                    name="confirm_password"
                    id="confirm_password"
                    pattern="[0-9a-zA-Z]{4,10}"
                    className="form-control"
                    placeholder="Confirm Password"
                    required
                  />

                  <div className="d-flex">
                    <button type="button" className="form-control me-3">
                      Reset
                    </button>
                    <button type="submit" className="form-control ms-2">
                      Update Password
                    </button>
                  </div>
                </form>
              </div>

              {/* Notification Tab */}
              <div
                className="tab-pane fade"
                id="notification-tab-pane"
                role="tabpanel"
                aria-labelledby="notification-tab"
                tabIndex="0"
              >
                <h6 className="mb-4">Notification</h6>
                <form className="custom-form notification-form" action="#" method="post" role="form">
                  <div className="form-check form-switch d-flex mb-3 ps-0">
                    <label className="form-check-label" htmlFor="flexSwitchCheckCheckedOne">
                      Account activity
                    </label>
                    <input
                      className="form-check-input ms-auto"
                      type="checkbox"
                      role="switch"
                      id="flexSwitchCheckCheckedOne"
                      defaultChecked
                    />
                  </div>

                  <div className="form-check form-switch d-flex mb-3 ps-0">
                    <label className="form-check-label" htmlFor="flexSwitchCheckCheckedTwo">
                      Payment updated
                    </label>
                    <input
                      className="form-check-input ms-auto"
                      type="checkbox"
                      role="switch"
                      id="flexSwitchCheckCheckedTwo"
                      defaultChecked
                    />
                  </div>

                  <div className="d-flex mt-4">
                    <button type="button" className="form-control me-3">
                      Reset
                    </button>
                    <button type="submit" className="form-control ms-2">
                      Update Password
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Right side help section */}
        <div className="col-lg-5 col-12">
          <div className="custom-block custom-block-contact">
            <h6 className="mb-4">Still can’t find what you looking for?</h6>
            <p>
              <strong>Call us:</strong>
              <a href="tel:305-240-9671" className="ms-2">
                (60) 305-240-9671
              </a>
            </p>
            <a href="#" className="btn custom-btn custom-btn-bg-white mt-3">
              Chat with us
            </a>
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
  );
};

export default Setting;
