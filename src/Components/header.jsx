
import logo from '../imgs/logo.png';

function Header() {
    return (
        <div className="container">
            <nav class="navbar navbar-expand-lg">
                <div class="container-fluid">
                    <div className='logoContainer'><img src={logo} alt="" /></div>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarNav">
                        <ul class="navbar-nav">
                            <li class="nav-item m-4">
                                <a class="nav-link active" aria-current="page" href="#">Home</a>
                            </li>
                            <li class="nav-item m-4">
                                <a class="nav-link" href="#">Careers</a>
                            </li>
                            <li class="nav-item m-4 ">
                                <a class="nav-link" href="#">Blog</a>
                            </li>
                            <li class="nav-item m-4 ">
                                <a class="nav-link" href="#">About Us</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    );
}

export default Header;
