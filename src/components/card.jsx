
const cardStyle={ //object of styles 
     height: 500,
    backgroundColor: "white",
    boxShadow: "0 0 10px rgba(0, 0, 0, 0.2) ",
    display:" flex",
    flexDirection:" column",
    justifyContent: "space-around",
    padding: 20,
    borderRadius: 10,
}


function Card({id,title,category,price,image}) { //props using destructing object
    return ( 
    <div className="card" key={id} style={cardStyle}> {/*style={cardStyle}  add inline style using variable*/}
        <div className="imgs" style={{ //style{{}} inline styles
            objectFit: "cover",
            overflow: "hidden"
        }}>
          <img src={image} alt={title} style={{width: "100%", height: 230}}/>
        </div>
        <div className="content" width="100%">
            <p style={{fontSize: 18,fontWeight: 500}}>
            {category}
          </p>
          <p className="title" style={{fontSize: 20,fontWeight: 700,width: "100%"}}>{title.length>25 ?title.slice(0,25)+"...":title}</p>
         <p className="price" style={{fontSize: 18,fontWeight: 500}}>{price} $</p>
          
        </div>
    </div>
     );
}

export default Card;