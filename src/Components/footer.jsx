import "../css/footer.css"
import logo from "../imgs/logo.png"

const Footer = () => {
    return (
        <footer className=" pt-5 pb-4">
            <div className="container text-md-left">
                <div className="row">

                    <div className="col-md-4 col-lg-4 col-xl-3 mx-auto mb-4">
                        <img src={logo} alt="Logo" style={{ height: "50px", marginBottom: "10px" }} />
                        <p>
                            Address:<br />
                            Example street and road, somewhere<br />
                            example@domain.com
                        </p>
                        <p>
                            Tel: +213 777 000 000<br />
                            Support: 8am to 6pm
                        </p>
                    </div>

                    <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
                        <h6 className="text-uppercase fw-bold mb-3">Categories</h6>
                        <p><a href="#!" className="text-reset text-decoration-none">Category 1</a></p>
                        <p><a href="#!" className="text-reset text-decoration-none">Category 2</a></p>
                        <p><a href="#!" className="text-reset text-decoration-none">Category 3</a></p>
                    </div>


                    <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mb-4">
                        <h6 className="text-uppercase fw-bold mb-3">Links</h6>
                        <p><a href="#!" className="text-reset text-decoration-none">About us</a></p>
                        <p><a href="#!" className="text-reset text-decoration-none">Help</a></p>
                    </div>


                    <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
                        <h6 className="text-uppercase fw-bold mb-3">Stay up to date</h6>
                        <form>
                            <div className="input-group mb-3">
                                <input type="email" className="form-control" placeholder="Email" />
                                <button className="btn btn-dark" type="submit">Send</button>
                            </div>
                        </form>
                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;
