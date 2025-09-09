import { useEffect } from "react";

function Profile() {
  useEffect(() => {
    // Dynamically set deployment date in DD Mon YYYY format
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const now = new Date();
    const day = String(now.getDate()).padStart(2, "0");
    const month = months[now.getMonth()];
    const year = now.getFullYear();
    const el = document.getElementById("deploy-date");
    if (el) {
      el.textContent = `${day} ${month} ${year}`;
    }
  }, []);

  return (
    <>
      {/* Header */}
      <header className="navbar sticky-top flex-md-nowrap">
        <div className="col-md-3 col-lg-3 me-0 px-3 fs-6">
          <a className="navbar-brand" href="/">
            <i className="bi-box"></i>
            Mini Finance
          </a>
        </div>

        <button
          className="navbar-toggler position-absolute d-md-none collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#sidebarMenu"
          aria-controls="sidebarMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <form
          className="custom-form header-form ms-lg-3 ms-md-3 me-lg-auto me-md-auto order-2 order-lg-0 order-md-0"
          action="#"
          method="get"
          role="form"
        >
          <input className="form-control" name="search" type="text" placeholder="Search" aria-label="Search" />
        </form>

        <div className="navbar-nav me-lg-2">
          <div className="nav-item text-nowrap d-flex align-items-center">
            {/* Notifications Dropdown */}
            <div className="dropdown ps-3">
              <a className="nav-link dropdown-toggle text-center" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                <i className="bi-bell"></i>
                <span className="position-absolute start-100 translate-middle p-1 bg-danger border border-light rounded-circle">
                  <span className="visually-hidden">New alerts</span>
                </span>
              </a>

              <ul className="dropdown-menu notifications-block-wrap bg-white shadow">
                <small>Notifications</small>

                <li className="notifications-block border-bottom pb-2 mb-2">
                  <a className="dropdown-item d-flex align-items-center" href="#">
                    <div className="notifications-icon-wrap bg-success">
                      <i className="notifications-icon bi-check-circle-fill"></i>
                    </div>
                    <div>
                      <span>Your account has been created successfully.</span>
                      <p>12 days ago</p>
                    </div>
                  </a>
                </li>

                <li className="notifications-block border-bottom pb-2 mb-2">
                  <a className="dropdown-item d-flex align-items-center" href="#">
                    <div className="notifications-icon-wrap bg-info">
                      <i className="notifications-icon bi-folder"></i>
                    </div>
                    <div>
                      <span>Please check. We have sent a Daily report.</span>
                      <p>10 days ago</p>
                    </div>
                  </a>
                </li>

                <li className="notifications-block">
                  <a className="dropdown-item d-flex align-items-center" href="#">
                    <div className="notifications-icon-wrap bg-danger">
                      <i className="notifications-icon bi-question-circle"></i>
                    </div>
                    <div>
                      <span>Account verification failed.</span>
                      <p>1 hour ago</p>
                    </div>
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Dropdown */}
            <div className="dropdown ps-1">
              <a className="nav-link dropdown-toggle text-center" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                <i className="bi-three-dots-vertical"></i>
              </a>

              <div className="dropdown-menu dropdown-menu-social bg-white shadow">
                <div className="container">
                  <div className="row">
                    {["google", "spotify", "telegram", "snapchat", "tiktok", "youtube"].map((site) => (
                      <div key={site} className="col-lg-4 col-md-4 col-4">
                        <a className="dropdown-item text-center" href="#">
                          <img src={`images/social/${site}.png`} className="profile-image img-fluid" alt={site} />
                          <span className="d-block">{site.charAt(0).toUpperCase() + site.slice(1)}</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Dropdown */}
            <div className="dropdown px-3">
              <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                <img src="images/medium-shot-happy-man-smiling.jpg" className="profile-image img-fluid" alt="profile" />
              </a>
              <ul className="dropdown-menu bg-white shadow">
                <li>
                  <div className="dropdown-menu-profile-thumb d-flex">
                    <img src="images/medium-shot-happy-man-smiling.jpg" className="profile-image img-fluid me-3" alt="profile" />
                    <div className="d-flex flex-column">
                      <small>Thomas</small>
                      <a href="mailto:thomas@site.com">thomas@site.com</a>
                    </div>
                  </div>
                </li>
                <li>
                  <a className="dropdown-item" href="/profile">
                    <i className="bi-person me-2"></i> Profile
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="/setting">
                    <i className="bi-gear me-2"></i> Settings
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="/help-center">
                    <i className="bi-question-circle me-2"></i> Help
                  </a>
                </li>
                <li className="border-top mt-3 pt-2 mx-4">
                  <a className="dropdown-item ms-0 me-0" href="#">
                    <i className="bi-box-arrow-left me-2"></i> Logout
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </header>

      {/* Layout */}
      <div className="container-fluid">
        <div className="row">
          {/* Sidebar */}
          <nav id="sidebarMenu" className="col-md-3 col-lg-3 d-md-block sidebar collapse">
            <div className="position-sticky py-4 px-3 sidebar-sticky">
              <ul className="nav flex-column h-100">
                <li className="nav-item">
                  <a className="nav-link" href="/">
                    <i className="bi-house-fill me-2"></i> Overview
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/wallet">
                    <i className="bi-wallet me-2"></i> My Wallet
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link active" href="/profile">
                    <i className="bi-person me-2"></i> Profile
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/setting">
                    <i className="bi-gear me-2"></i> Settings
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/help-center">
                    <i className="bi-question-circle me-2"></i> Help Center
                  </a>
                </li>
                <li className="nav-item featured-box mt-lg-5 mt-4 mb-4">
                  <img src="images/credit-card.png" className="img-fluid" alt="credit-card" />
                  <a className="btn custom-btn" href="#">Upgrade</a>
                </li>
                <li className="nav-item border-top mt-auto pt-2">
                  <a className="nav-link" href="#">
                    <i className="bi-box-arrow-left me-2"></i> Logout
                  </a>
                </li>
              </ul>
            </div>
          </nav>

          {/* Main */}
          <main className="main-wrapper col-md-9 ms-sm-auto py-4 col-lg-9 px-md-4 border-start">
            <div className="title-group mb-3">
              <h1 className="h2 mb-0">Profile</h1>
            </div>

            <div className="row my-4">
              <div className="col-lg-7 col-12">
                {/* General Info */}
                <div className="custom-block custom-block-profile">
                  <div className="row">
                    <div className="col-lg-12 col-12 mb-3">
                      <h6>General</h6>
                    </div>

                    <div className="col-lg-3 col-12 mb-4 mb-lg-0">
                      <div className="custom-block-profile-image-wrap">
                        <img
                          src="images/medium-shot-happy-man-smiling.jpg"
                          className="custom-block-profile-image img-fluid"
                          alt="profile"
                        />
                        <a href="/setting" className="bi-pencil-square custom-block-edit-icon"></a>
                      </div>
                    </div>

                    <div className="col-lg-9 col-12">
                      <p className="d-flex flex-wrap mb-2">
                        <strong>Name:</strong>
                        <span>Thomas Edison</span>
                      </p>
                      <p className="d-flex flex-wrap mb-2">
                        <strong>Email:</strong>
                        <a href="mailto:thomas@site.com">thomas@site.com</a>
                      </p>
                      <p className="d-flex flex-wrap mb-2">
                        <strong>Phone:</strong>
                        <a href="tel:+60123456789">(60) 12 345 6789</a>
                      </p>
                      <p className="d-flex flex-wrap mb-2">
                        <strong>Birthday:</strong>
                        <span>March 5, 1992</span>
                      </p>
                      <p className="d-flex flex-wrap">
                        <strong>Address:</strong>
                        <span>551 Swanston Street, Melbourne</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Info */}
                <div className="custom-block custom-block-profile bg-white">
                  <h6 className="mb-4">Card Information</h6>
                  <p className="d-flex flex-wrap mb-2">
                    <strong>User ID:</strong> <span>012 395 8647</span>
                  </p>
                  <p className="d-flex flex-wrap mb-2">
                    <strong>Type:</strong> <span>Personal</span>
                  </p>
                  <p className="d-flex flex-wrap mb-2">
                    <strong>Created:</strong> <span>July 19, 2020</span>
                  </p>
                  <p className="d-flex flex-wrap mb-2">
                    <strong>Valid Date:</strong> <span>July 18, 2032</span>
                  </p>
                </div>
              </div>

              {/* Contact Block */}
              <div className="col-lg-5 col-12">
                <div className="custom-block custom-block-contact">
                  <h6 className="mb-4">Still can’t find what you looking for?</h6>
                  <p>
                    <strong>Call us:</strong>
                    <a href="tel:305-240-9671" className="ms-2">(60) 305-240-9671</a>
                  </p>
                  <a href="#" className="btn custom-btn custom-btn-bg-white mt-3">Chat with us</a>
                </div>
              </div>
            </div>

            {/* Footer */}
            <footer className="site-footer">
              <div className="container">
                <div className="row">
                  <div className="col-lg-12 col-12">
                    <p className="copyright-text">
                      Mini Finance v1.0 — Deployed on <span id="deploy-date"></span> — rev: <span id="commit-hash">d20bde5</span> — By Egwu Vincent Oko
                    </p>
                  </div>
                </div>
              </div>
            </footer>
          </main>
        </div>
      </div>
    </>
  );
}

export default Profile;
