import Card from './card.jsx'; //import card component 
import useFetch from './../useFetch';

function ProductCards() {
    const {data,error,loading}=useFetch("https://fakestoreapi.com/products")
    if(loading){
        console.log("loading...");
       return <p>loading....</p> 
    }
    if(error){
        console.log(error);
        return <p>error</p>;
    }
     return ( 
    <div className="cards">
        {
            data.map(({id,title,category,price,image})=>{ //using map() method to render a list of cards components 
               return <Card id={id} title={title} category={category} price={price} image={image}/> //(id={id} , title={title} ,...etc ) pass the product data as props
            })
        }
    </div>
     );
}

export default ProductCards;