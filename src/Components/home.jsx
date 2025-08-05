import '../css/home.css'
import Header from '../Components/header';
import lins from '../imgs/Group 236.png';
import vatar from '../imgs/image-uM5ZOTW7R-transformed 1.png';
import c1 from '../imgs/Ellipse 67.png';
import c2 from '../imgs/Ellipse 68.png';
import c3 from '../imgs/Ellipse 69.png';
import more from '../imgs/Group 10.png';
import calender from '../imgs/calendar 1.png';
import icon from '../imgs/Group 9.png';
function Home() {
    return (
        <div className="Home">
            <div className='lins'><img src={lins} alt="" /></div>
            <Header />
            <div className="container">
                <div className="content d-flex justify-content-between align-items-center">
                    <div className="assisted d-flex justify-content-between align-items-center">
                        <div className="calenderImg">
                            <img src={calender} alt="" />
                        </div>
                        <div className="text">
                            <span>250K</span>
                            <p>Assisted Student</p>
                        </div>
                    </div>
                    <img className='icon' src={icon} alt="" />
                    <div>
                        <div className='never ms-5'>Never stop learning</div>
                        <p className='title'>Grow up your skills by online courses with Onlearning</p>
                        <div className="imgs d-flex justify-content-center">
                            <div className='clints me-3'>
                                <img src={c1} alt="" />
                                <img src={c2} alt="" />
                                <img src={c3} alt="" />
                            </div>
                            <div className='rating'>
                                <div>
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star-half-stroke"></i>
                                </div>
                                <span>10k+ Reviews</span>
                            </div>
                        </div>
                    </div>
                    <div className='img'>
                        <img src={vatar} alt="" />
                    </div>
                </div>
            </div>
            <div className='circle'>
                <img src={more} alt="" />
            </div>
        </div>
    );
}
export default Home;