import line from '../imgs/Vector 1 (2).png'
function OrangeTitle({ myTitle }) {
    return (
        <div className="container">
            <h1 className='orangeTitle'>{myTitle}!</h1>
            <img src={line} alt="" />
        </div>
    );
}

export default OrangeTitle;
