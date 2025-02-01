import React, { useEffect, useState } from 'react';
function AnswerOption({ option, handleSelectedOption, index }) {

    return (
        <div>
            <ul>
                <li> <input onChange={(event) => handleSelectedOption(event.target.value)} type="radio" name={index + 'option'} value={option} /> {option}</li>
            </ul>
        </div>

    );
}

export default AnswerOption;

