import '../css/benefits.css'
import pic1 from "../imgs/pana.png"
import pic2 from '../imgs/Frame 237675.png'
import i1 from '../imgs/Group 237640.png'
import i2 from '../imgs/Group 237641.png'
import i3 from '../imgs/Group 237642.png'
function Benefits() {
    return (
        <div className="benefitsContent container d-flex justify-content-between flex-wrap">
            <div className="benefits text-start">
                <span className='fw-bold'>Benefits</span>
                <h2 className='fw-bold'>Get Student ID card</h2>
                <Info />
            </div>
            <div><img src={pic2} alt="" /></div>
            <div className='pt-5'><img src={pic1} alt="" /></div>
            <div className="training text-start">
                <span className='fw-bold'>Training</span>
                <h2 className='fw-bold'>Staff training</h2>
                <Info />
            </div>
        </div>
    );
}
function Info() {
    return (
        <div>
            <div className="d-flex justify-content-between">
                <div className="icon1"><img src={i1} alt="" /></div>
                <p>Teachers don’t get lost in the grid view and have a dedicated Podium space.</p>
            </div>
            <div className="d-flex justify-content-between">
                <div className="icon1"><img src={i2} alt="" /></div>
                <p>TA’s and presenters can be moved to the front of the class.</p>
            </div>
            <div className="d-flex justify-content-between">
                <div className="icon1"><img src={i3} alt="" /></div>
                <p>Teachers can easily see all students and class data at one time.</p>
            </div>
        </div>
    )
}
export default Benefits;