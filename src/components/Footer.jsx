import React from 'react'
import sty_last from "./Footer.module.css"
import logo from "../assets/Dinaaz-Hair-Skin-logo-vertical.png.svg"
import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <div>
      <footer className={sty_last.footer}>
        <div className={sty_last.footer_container}>

          {/* LEFT SECTION */}
          <div className={sty_last.footer_left}>
            <div className={sty_last.logo_box}>
              <img
                src={logo}
                alt="Logo"
                height="200px"
                loading="lazy"
              />
            </div>
            <p className={sty_last.description}>
              Whether you're looking for hair restoration or rejuvenating skin
              treatments, we are dedicated to helping you achieve a youthful
              and confident look.
            </p>
          </div>
          <div className={sty_last.footer_right}>

            {/* QUICK LINKS */}
            {/* <div className={sty_last.footer_links}>
              <h4>Quick Links</h4>
              <ul>
                <li>Home</li>
                <li>About</li>
                <li>Skin Treatments</li>
                <li>Results</li>
                <li>Blog</li>
                <li>Contact Us</li>
              </ul>
            </div> */}

            {/* USEFUL LINKS */}
            {/* <div className={sty_last.footer_links}>
              <h4>Useful Links</h4>
              <ul>
                <li>Hair Fixing</li>
                <li>Hair Transplant</li>
                <li>Hair PRP Plus</li>
                <li>Dinaaz Regrow</li>
                <li>Dinaaz ST Plus</li>
                <li>Dinaaz Cover</li>
                <li>QR 678 Hair Therapy</li>
                <li>Stem Cell Hair Therapy</li>
              </ul>
            </div> */}

            {/* CONTACT */}
            <div className={sty_last.footer_links} >
              <h4>Contact</h4>
              <p>7338422548, 9535399710</p>
              <p className={sty_last.footer_links_des} >
                Dinaaz Hair & Skin #1, Sai LCM Tower, 2nd Floor,
                9th Cross Rd, Nagarbhavi 1st Stage,
                Phase 3, Chandra Layout, Bengaluru,
                Karnataka 560040
              </p>
              <p>info@dhswellness.com</p>

              <div className={sty_last.svg_container}>

                <a
                  href="https://www.facebook.com/Dinaazhairandskin"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Dinaaz Hair & Skin on Facebook"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-facebook" viewBox="0 0 16 16">
                    <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951" />
                  </svg>
                </a>

                <a
                  href="https://www.instagram.com/dinaazhairandskin/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Dinaaz Hair & Skin on Instagram"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-instagram" viewBox="0 0 16 16">
                    <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.598.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.5 2.5 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.5 2.5 0 0 1-.92-.598 2.5 2.5 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233s.008-2.388.046-3.231c.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92s.546-.453.92-.598c.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92m-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217m0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334" />
                  </svg>

                </a>

                <a
                  href="https://www.youtube.com/@dinaazhairandskin"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Dinaaz Hair & Skin on YouTube"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-youtube" viewBox="0 0 16 16">
                    <path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.01 2.01 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.01 2.01 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31 31 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.01 2.01 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A100 100 0 0 1 7.858 2zM6.4 5.209v4.818l4.157-2.408z" />
                  </svg>
                </a>
              </div>

            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className={sty_last.footer_bottom}>
          <div>
            <Link to="/privacy-policy" className={sty_last.privacy_link}>
              <span>PRIVACY POLICY</span>
            </Link>
            <span className={sty_last.divider}>|</span>
            <Link to="/Terms-and-condition" className={sty_last.Terms}>   <span>DISCLAIMER
</span>
            </Link>
          </div>
          <p className={sty_last.copyright}>©Copyright 2026 Dinaaz Hair and Skin. All rights reserved.</p>
        </div>

        <div className={sty_last.developer_bar}>
          DESIGN AND DEVELOPED BY PYUSH ANAND
        </div>
      </footer>
    </div>
  )
}

export default Footer