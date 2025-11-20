import { useState } from 'react';

function useInput(defaultValue = '') {
    const [value, setValue] = useState(defaultValue);

    const onValueChangeHandler = (event) => {
        setValue(event.target.value);
    };

    const clearValue = () => {
        setValue('');
    };

    return [value, onValueChangeHandler, clearValue];
}

export default useInput;