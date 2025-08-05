import line from '../imgs/Vector 9.png'
function blueTitle({ myTitle }) {
    return (
        <div className="container">
            <h1 className='blueTitle'>{myTitle}!</h1>
            <img src={line} alt="" />
        </div>
    );
}

export default blueTitle;