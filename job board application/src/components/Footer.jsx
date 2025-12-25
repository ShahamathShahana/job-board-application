

         {/* <footer>
           <p>Contact: info@jobboard.com</p>
           <p>© 2025 JobBoard</p>
         </footer> */}




function Footer() {
  return (
    <div>
      <footer className="text-center bg-body-tertiary">
        <div className="container">
          <section className="mb-2">
            <a className="btn btn-link btn-floating btn-lg text-body m-1" href="#!">
              <i className="fab fa-facebook-f"></i>
            </a>

            <a className="btn btn-link btn-floating btn-lg text-body m-1" href="#!">
              <i className="fab fa-twitter"></i>
            </a>

            <a className="btn btn-link btn-floating btn-lg text-body m-1" href="#!">
              <i className="fab fa-google"></i>
            </a>

            <a className="btn btn-link btn-floating btn-lg text-body m-1" href="#!">
              <i className="fab fa-instagram"></i>
            </a>

            <a className="btn btn-link btn-floating btn-lg text-body m-1" href="#!">
              <i className="fab fa-linkedin"></i>
            </a>

            <a className="btn btn-link btn-floating btn-lg text-body m-1" href="#!">
              <i className="fab fa-github"></i>
            </a>
          </section>
        </div>

        <div
          className="text-center p-1"
          style={{ backgroundColor: "rgba(46, 79, 196, 0.45)" }}
        >
          Contact: info@jobboard.com
          <p className="text-body" href="#">
           © 2025 JobBoard
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
