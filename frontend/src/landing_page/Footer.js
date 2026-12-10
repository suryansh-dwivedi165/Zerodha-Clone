import React from 'react';
import './Footer.css';

function Footer() {
    return ( 
        <footer>
        <div className='container-fluid border-top mt-5' style={{backgroundColor:"rgb(250, 250, 250)"}}>
            <div className='container'>
            <div className='row mt-5'>
                <div className='col'>
                    <img src="media/images/logo.svg" alt="Zerodha" style={{width:"50%"}}/>
                    <p>
                        &copy; 2010 - 2024, Not Zerodha Broking Ltd. All rights reserved
                    </p>
            <div className="icon">
                <div className='mt-3'>
                <i className="fa-brands fs-5 mt-2 mx-2 fa-twitter"></i>
                <i className="fa-brands fs-5 mt-2 mx-2 fa-facebook"></i>
                <i className="fa-brands fs-5 mt-2 mx-2 fa-instagram"></i>
                <i className="fa-brands fs-5 mt-2 mx-2 fa-linkedin"></i>
                </div> 
                <div className='hr'></div>
                <div className='mt-3'>
                <i class="fa-brands fs-5 mt-2 mx-2 fa-youtube"></i>
                <i class="fa-brands fs-5 mt-2 mx-2 fa-whatsapp"></i>
                <i className="fa-brands fs-5 mt-2 mx-2 fa-telegram"></i>
                </div> 
            </div> 
                </div>
                
                <div className='col'>
                    <p className='mx-3'>Company</p>
                    <a href="/about">About</a><br/>
                    <a href="/product">Products</a><br/>
                    <a href="/pricing">Pricing</a><br/>
                    <a href="https://zerodha.com/referral/">Referal programme</a><br/>
                    <a href="https://zerodha.com/careers/">Carrers</a><br/>
                    <a href="https://zerodha.tech/">Zerodha.tech</a><br/>
                    <a href="https://zerodha.com/media/">Press & media</a><br/>
                    <a href="https://zerodha.com/csr/">Zerodha cares (CSR)</a><br/>
                </div>
                <div className='col'>
                    <p className='mx-3'>Support</p>
                    <a href="/support">contact</a><br/>
                    <a href="https://support.zerodha.com/">Support portal</a><br/>
                    <a href="https://zerodha.com/z-connect/">Z-contact blog</a><br/>
                    <a href="https://zerodha.com/charges/">List of Charges</a><br/>
                    <a href="https://zerodha.com/resources/">Downloads & resource</a><br/>
                </div>
                <div className='col'>
                    <p className='mx-3'>Account</p>
                    <a href="/signup">Open an account</a><br/>
                    <a href="https://support.zerodha.com/category/funds/adding-funds">Fund transfer</a><br/>
                    <a href="https://zerodha.com/60-day-challenge/">60 day challenge</a><br/>
                </div>
            </div>

            <div className="mt-5 text-small text-muted" style={{fontSize:"14px"}}>
            <p>
            Zerodha Broking Ltd.: Member of NSE​ &​ BSE – SEBI Registration no.:
            INZ000031633 CDSL: Depository services through Zerodha Securities
            Pvt. Ltd. – SEBI Registration no.: IN-DP-100-2015 Commodity Trading
            through Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration
            no.: INZ000038238 Registered Address: Zerodha Broking Ltd.,
            #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School,
            J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any
            complaints pertaining to securities broking please write to
            complaints@zerodha.com, for DP related to dp@zerodha.com. Please
            ensure you carefully read the Risk Disclosure Document as prescribed
            by SEBI | ICF
          </p>

          <p>
            Procedure to file a complaint on SEBI SCORES: Register on SCORES
            portal. Mandatory details for filing complaints on SCORES: Name,
            PAN, Address, Mobile Number, E-mail ID. Benefits: Effective
            Communication, Speedy redressal of the grievances
          </p>

          <p>
            Investments in securities market are subject to market risks; read
            all the related documents carefully before investing.
          </p>

          <p>
            "Prevent unauthorised transactions in your account. Update your
            mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange on your
            mobile/email at the end of the day. Issued in the interest of
            investors. KYC is one time exercise while dealing in securities
            markets - once KYC is done through a SEBI registered intermediary
            (broker, DP, Mutual Fund etc.), you need not undergo the same
            process again when you approach another intermediary." Dear
            Investor, if you are subscribing to an IPO, there is no need to
            issue a cheque. Please write the Bank account number and sign the
            IPO application form to authorize your bank to make payment in case
            of allotment. In case of non allotment the funds will remain in your
            bank account. As a business we don't give stock tips, and have not
            authorized anyone to trade on behalf of others. If you find anyone
            claiming to be part of Zerodha and offering such services, please
            create a ticket here.
          </p>
          </div>
        </div>
        
    <div className='footer-icon ml-3'> 
        <a href="https://www.nseindia.com/">NSE</a>
        <a href="https://www.bseindia.com/">BSE</a>
        <a href="https://www.mcxindia.com/">MCX</a>
        <a href="https://zerodha.com/terms-and-conditions/">Terms and conditions</a>
        <a href="https://zerodha.com/policies-and-procedures/">Policies and procedures</a>
        <a href="https://zerodha.com/privacy-policy/">privacy Policy</a>
        <a href="https://zerodha.com/disclosure/">Disclosure</a>
    </div>
    </div>
        </footer>
     );
} 

export default Footer; 