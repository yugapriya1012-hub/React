import Course from './Course';
import html from '../assets/html.png'
import react from '../assets/react.png'

function CourseList(){
    const courses=[
        {
            id:1,
            name:"HTML",
            price:199,
            image:html,
            rating:5
        },
        {
            id:2,
            name:"React",
            price:499,
            image:react,
            rating:4
        }
    ]

    //To use sorted in descending order
    // courses.sort((x,y)=>y.price-x.price)

    //Use filter
    // const vfmCourses=courses.filter((course)=>course.price<200)
    
    // const CoursesList=vfmCourses.map(
    //     (courses)=>
    //     <Course 
    //     key={courses.id}
    //     name={courses.name}
    //     image={courses.image}
    //     price={courses.price}
    //     rating={courses.rating}/>)

    const CoursesList=courses.map(
        (courses)=>
        <Course 
        key={courses.id}
        name={courses.name}
        image={courses.image}
        price={courses.price}
        rating={courses.rating}/>)

    return (
        <>
        {CoursesList}
        </>
    )
}


export default CourseList