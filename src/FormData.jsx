import React from 'react';
import { useState } from 'react';
import './formData.css';

const FormData = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [mobile, setMobile] = useState('');
    const [age, setAge] = useState(18);

    const isAgeValid = age >= 18 && age <= 100;

    const onSubmitHandler = (event) => {
        event.preventDefault();
        alert(`Name: ${name}, Email: ${email}, Mobile: ${mobile}, Age: ${age}`);
    };

    return (
        <form onSubmit={onSubmitHandler}>
            <label>Name:</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            <br />

            <label>Email:</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <br />

            <label>Mobile:</label>
            <input type="tel" value={mobile} onChange={(e) => setMobile(e.target.value)} />
            <br />

            <label>Age:</label>
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} />
            <br />

            {isAgeValid ? (
                <button type="submit">Submit</button>
            ) : (
                <p>Age must be between 18 and 100</p>
            )}
        </form>
    );
};

export default FormData;
