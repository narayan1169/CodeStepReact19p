import React, { useState } from 'react';
import AnswerOption from './AnswerOption';
function Question({ question, index }) {

    const [selectedOption, setSelectedOption] = useState();
    const [answer, setAnswer] = useState();

    const handleSelectedOption = (val) => {
        setSelectedOption(val)
        setAnswer()
    }

    const checkAnswer = (answer) => {
        if (answer == selectedOption) {
            setAnswer(true)
        } else {
            setAnswer(false)
        }
    }

    return (
        <div>
            <h1>{question.question}</h1>
            {question.options.map((option, index) => (
                <div key={index}> <AnswerOption option={option} index={index} handleSelectedOption={handleSelectedOption} /></div>
            ))}
            <button onClick={() => checkAnswer(question.answer)} > Check Answer </button>
            {
                selectedOption && answer !== undefined ? answer ? <span>Right ! {selectedOption} is Right Answer</span> : <span>Wrong ! {question.answer} is correct</span> : ''
            }
        </div>


    );
}

export default Question;

