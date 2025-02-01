import React, { useEffect, useState } from 'react';
import Question from './Question';
function Questions() {

    const [questions, setQuestions] = useState([])

    useEffect(() => {
        getQuestion()
    }, [])

    const getQuestion = async () => {
        let data = await fetch('http://localhost:3000/questions');
        data = await data.json();
        setQuestions(data)
    }
    return (
        <div>
            {
                questions.map((item,index) => (
                    <div key={index}><Question question={item} index={index} /></div>
                ))
            }
        </div>

    );
}

export default Questions;

