import Course from './Course'
import img from './assets/hero.png'
import { useState } from 'react'

function CourseList() {

    const [Courses, setCourse] = useState([
        {
            id: 1,
            name: "HTML",
            price: 500,
            image: img
        },
        {
            id: 2,
            name: "CSS",
            price: 500,
            image: img
        },
        {
            id: 3,
            name: "JS",
            price: 2500,
            image: img
        }
    ])

    function deleteCourse(id) {
        const updatedList = Courses.filter((course) => course.id != id)
        setCourse(updatedList);
    }

    const list = Courses.map((course) => <Course key={course.id} name={course.name} price={course.price} img={course.image} delete={deleteCourse} id={course.id}/>)

    const SortList = Courses.sort((x,y) => y.price - x.price);
    const sort = SortList.map((course) => <Course key={course.id} name={course.name} price={course.price} img={course.image}/>)

    const filterList = Courses.filter((course) => course.price < 1000)
    const filter = filterList.map((course) => <Course key={course.id} name={course.name} price={course.price} img={course.image}/>)


    return(
        <>
            {list}
            <h2>After Sort in Desc</h2>
            {sort}
            <h2>After Filter less than 100</h2>
            {filter}
        </>
    );
}

export default CourseList