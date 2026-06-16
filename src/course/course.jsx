import styles from './course.module.css'
import PropTypes from 'prop-types'
import {useState} from 'react';
// import HTML from '../assets/html.png'
// import React from '../assets/react.png'


// To learn props

function Course(props){
    //let purchased=false;
    const [purchased,setPurchased]=useState(false);

    function BuyProduct(discount){
        console.log(props.name,"Purchased with",discount,"% discount")
        setPurchased(true);
        console.log(purchased);
    }

    return (
       props.name && <div className={styles.card}>
        <img src={props.image} alt="{props.name}" />
        <h3>{props.name}</h3>
        <p>{props.price}</p>
        <p>{props.rating}</p>
        <button onClick={()=>BuyProduct(20)}>Buy Now</button>
        <p>{purchased ? "Already Purchased" :"Get it Now"}</p>
       </div>
    );
    }


Course.propTypes={
    name:PropTypes.string,
    rating:PropTypes.number,
    price:PropTypes.number,
    show:PropTypes.bool
}
// Course.defaultProps={
//     name:"Course",
//     price:450,
//     rating:"3.0"

// }
export default Course




