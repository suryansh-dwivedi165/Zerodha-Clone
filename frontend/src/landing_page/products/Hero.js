import React from "react";

function Hero() {
  return (
    <div class="container border-bottom mb-5">
      <div className="text-center mt-5">
        <h1>Technology</h1>
        <h3 className="text-muted mt-3 fs-4">Sleek, modern and intuitive trading platforms</h3>
        <p className="mt-3 mb-5">Check out our {" "}
        <a href="https://zerodha.com/investment-products/" style={{textDecoration:"none"}}>
          investment Offerings{" "}
          <i className="fa-solid fa-right-long"></i>
          </a>
        </p>
    </div>
  </div>
  );
}

export default Hero; 