import React from 'react';

function ContactUs() {
  return (
    <div className="container mt-5">
      <div className="card p-4 shadow-sm">
        <h2>Contact Us</h2>
        <p>Feel free to reach out to us via:</p>
        <ul className="list-group list-group-flush">
          <li className="list-group-item">Email: <a href="mailto:info@example.com">info@example.com</a></li>
          <li className="list-group-item">Phone: +123-456-7890</li>
        </ul>
      </div>
    </div>
  );
}

export default ContactUs;
