import '../css/popular.css'
import OrangeTitle from './orangeTitle'
import img1 from '../imgs/Rectangle 2749.png'
import img2 from '../imgs/Rectangle 2749 (1).png'
import img3 from '../imgs/Rectangle 2749 (2).png'
import img4 from '../imgs/Rectangle 2749 (3).png'
import p1 from '../imgs/Ander.png'
import p2 from '../imgs/Bartender.png'
import p3 from '../imgs/Big Bird.png'
import p4 from '../imgs/Bill.png'
import p5 from '../imgs/Blink.png'

function popular() {
    const Categories = ['all programme', 'ui/ux design', 'program  design', 'program  design', 'program  design'];
    const courses = [
        {
            id: 1, img: img1, students: '+40 students', date: '1 - 28 July 2022', title: 'Product Management Basic - Course', des: "Product Management Masterclass, you will learn with Sarah Johnson - Head of Product Customer Platform Gojek Indonesia."
            , price: '$ 500', newPrice: '$ 380'
        },
        {
            id: 2, img: img2, students: '+21 students', date: '1 - 28 July 2022', title: 'BM Data Science Professional Certificate', des: "Product Management Masterclass, you will learn with Sarah Johnson - Head of Product Customer Platform Gojek Indonesia."
            , price: '$ 700', newPrice: '$ 480'
        },
        {
            id: 3, img: img3, students: '+140 students', date: '1 - 28 July 2022', title: 'BM Data Science Professional Certificate', des: "Product Management Masterclass, you will learn with Sarah Johnson - Head of Product Customer Platform Gojek Indonesia."
            , price: '$ 640', newPrice: '$ 440'
        },
        {
            id: 4, img: img4, students: '+158 students', date: '1 - 28 July 2022', title: 'Python for Everybody Specialization', des: "Product Management Masterclass, you will learn with Sarah Johnson - Head of Product Customer Platform Gojek Indonesia."
            , price: '$ 620', newPrice: '$ 410'
        }
    ]
    return (
        <div className="popular container">
            <OrangeTitle myTitle='Popular Courses' />
            <ul className='categories'>
                {Categories.map((category, index) => (
                    <li key={index} className={index === 0 ? 'selected category' : 'category'}>{category}</li>
                ))}
            </ul>
            <div className="courses ">
                {courses.map((course, index) => (
                    <div className="course  " key={index}>
                        <img src={course.img} alt="" />
                        <div className="div">
                            <Students students={course.students} />
                        </div>
                        <div className="info">
                            <span className='date'>{course.date}</span>
                            <h2 className='title'>{course.title}</h2>
                            <p className='des'>{course.des}</p>
                            <div>
                                <div className='prices'>
                                    <span className='newPrice'>{course.newPrice}</span>
                                    <span className='price'>{course.price}</span>
                                </div>
                                <button>Enroll Now</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
function Students({ students }) {
    return (
        <div className="students d-flex justify-content-center">
            <div className='clints me-3'>
                <img src={p1} alt="" />
                <img src={p2} alt="" />
                <img src={p3} alt="" />
                <img src={p4} alt="" />
                <img src={p5} alt="" />
            </div>
            <span>{students}!</span>
        </div>
    )
}
export default popular;