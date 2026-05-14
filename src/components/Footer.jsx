import React from "react";
function Footer() {
  return (
    <footer className="w-full  bg-[#020617] text-gray-300  ">
      <div className="mx-auto grid md:grid-cols-4 gap-6 py-10 text-left justify-items-center">
        <div className="text-left max-w-xs">
          <div className="footer-widget footer-about-widget px-4">
            <h4 className="footer-title text-2xl font-bold ">Contact Us</h4>
            <p classNameName="mb-4 font-bold"> Bizupon Co. Ltd.</p>
            <p>3-1, CHIGASAKI CHUO TSUZUKI - KU,YOKOHAMA 〒 224-0032 JAPAN</p>
            <div className="footer-address">
              <ul>
                <li>
                  <div className="footer-address-icon">
                    <i className="icon-placeholder"></i>
                  </div>
                  <div className="footer-address-info">
                    <p>Fax No. 045-507-8364 </p>
                  </div>
                </li>
                <li>
                  <div className="footer-address-icon">
                    <i className="icon-call"></i>
                  </div>
                  <div className="footer-address-info">
                    <p>
                      <a href="tel:045-507-8363">Call : 045-507-8363</a>
                    </p>
                  </div>
                </li>
                <li>
                  <div className="footer-address-icon">
                    <i className="icon-mail"></i>
                  </div>
                  <div className="footer-address-info">
                    <p>
                      <a href="mailto:admin@bizupon.com">admin@bizupon.com</a>
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="ltn__social-media mt-20">
              <ul class="flex items-center gap-4">
                <li>
                  <a href="https://www.bizupon.com/used-car-sales-kenya">
                    <img
                      src="https://www.bizupon.com/images/kenya.webp"
                      alt="kenya"
                      class="w-8 h-8 object-contain"
                    />
                  </a>
                </li>

                <li>
                  <a href="https://www.bizupon.com/used-car-sales-new-zealand">
                    <img
                      src="https://www.bizupon.com/images/new_zealand.webp"
                      alt="new_zealand"
                      class="w-8 h-8 object-contain"
                    />
                  </a>
                </li>

                <li>
                  <a href="https://www.bizupon.com/used-car-sales-Russia">
                    <img
                      src="https://www.bizupon.com/images/russia.webp"
                      alt="russia"
                      class="w-8 h-8 object-contain"
                    />
                  </a>
                </li>

                <li>
                  <a href="https://www.bizupon.com/">
                    <img
                      src="https://www.bizupon.com/images/japan.webp"
                      alt="japan"
                      class="w-8 h-8 object-contain"
                    />
                  </a>
                </li>

                <li>
                  <a href="https://www.bizupon.com/japan-used-cars-in-philippines">
                    <img
                      src="https://www.bizupon.com/images/philippine.webp"
                      alt="philippine"
                      class="w-8 h-8 object-contain"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.jumvea.or.jp/members/UkCorporation-582"
                    target="_blank"
                  >
                    <img
                      src="https://www.bizupon.com/images/jumvea.webp"
                      alt="jumvea"
                      class="w-10 h-8 object-contain"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
         <div className="text-left max-w-xs">
          <div className="col-xl-2 col-md-6 col-sm-6 col-12">
            <div className="footer-widget footer-menu-widget clearfix">
              <h4 className="footer-title text-2xl font-bold">Company</h4>
              <div className="footer-menu">
                <ul>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="https://www.bizupon.com/">Home </a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/about-bizupon">About Us </a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/contact">Contact Us</a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/How-to-Buy">How To Buy</a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/services">Services </a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/payment-policy">Payment Policy</a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/blog">Blog</a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/faq">FAQ </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
         <div className="text-left max-w-xs">
          <div className="col-xl-3 col-md-6 col-sm-6 col-12">
            <div className="footer-widget footer-menu-widget clearfix">
              <h4 className="footer-title text-2xl font-bold">Useful Links</h4>
              <div className="footer-menu">
                <ul>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/place-an-order">Place An Order </a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/used-car-sales-kenya">Used Car Sales Kenya</a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/used-car-sales-new-zealand">
                      Used Car Sales New Zealand
                    </a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/used-car-sales-Russia">Used Car Sales Russia</a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/used-car-sales-south-korea">
                      Used Car Sales South Korea
                    </a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/used-car-sales-mongolia">
                      Used Car Sales Mongolia
                    </a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/used-car-sales-armenia">Used Car Sales Armenia</a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/used-car-sales-georgia">Used Car Sales Georgia</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
         <div className="text-left max-w-xs">
          <div className="col-xl-3 col-md-6 col-sm-6 col-12">
            <div className="footer-widget footer-menu-widget clearfix">
              <h4 className="footer-title text-2xl font-bold">Other Links</h4>
              <div className="footer-menu">
                <ul>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/japanese-used-cars-for-sale">
                      Japanese Used Cars For Sale
                    </a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/japan-used-cars-in-philippines">
                      Japanese Used Cars In Philippines
                    </a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/japan-used-cars-in-UAE-dubai">
                      Japanese Used Cars In Dubai
                    </a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/used-car-sales-tanzania">
                      Used Car Sales Tanzania
                    </a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/used-car-sales-abkhazia">
                      Used Car Sales Abkhazia
                    </a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/used-car-sales-azerbaijan">
                      Used Car Sales Azerbaijan
                    </a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/used-car-sales-uzbekistan">
                      Used Car Sales Uzbekistan
                    </a>
                  </li>
                  <li className="hover:text-green-400 cursor-pointer  py-2">
                    <a href="/used-car-sales-Kazakhstan">
                      Used Car Sales Kazakhstan
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#060b1f] text-gray-400 py-4">
        <div className="max-w-9xl mx-auto px-8 py-4  flex flex-col md:flex-row justify-between items-center ">
          {/* Left */}
          <p className="text-m font-bold">All rights reserved @ Bizupon 2026</p>

          {/* Right */}
          <div className="flex gap-6 text-m font-bold mt-2 md:mt-0">
            <a href="/terms-and-condition" className="hover:text-white">
              Terms and Conditions
            </a>
            <a href="/disclamer" className="hover:text-white">
              Disclaimer
            </a>
            <a href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
