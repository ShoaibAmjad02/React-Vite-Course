import "./cards.css"

function cards(){
    return(
        <>
        <div className="container">
          <div className="cards">
            <div className="card1">
                <h2>Card 1</h2>
                <img src="https://thumbs.dreamstime.com/b/idyllic-summer-landscape-clear-mountain-lake-alps-45054687.jpg" alt="" />
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad dolore est similique quae adipis</p>
            </div>
          </div>
          <div className="cards">
            <div className="card1">
                <h2>Card 2</h2>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad dolore est similique quae adipis</p>
            </div>
          </div>
          <div className="cards">
            <div className="card1">
                <h2>Card 3</h2>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ad dolore est similique quae adipis</p>
            </div>
          </div>
          </div>
        </>
    )
}

export default cards