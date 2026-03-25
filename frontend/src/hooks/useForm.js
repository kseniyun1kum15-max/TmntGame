import { useState } from 'react';

/**
 * Custom hook for form handling
 * @param {object} initialValues - Initial form values
 * @param {function} onSubmit - Submit handler
 * @param {function} validate - Validation function
 */
export const useForm = (initialValues, onSubmit, validate) => {
    const [values, setValues] = useState(initialValues);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues({
            ...values,
            [name]: value,
        });
        
        // Clear error for this field
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: null,
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrors({});

        // Validate if validation function provided
        if (validate) {
            const validation = validate(values);
            if (!validation.isValid) {
                setErrors(validation.errors);
                setLoading(false);
                return;
            }
        }

        try {
            await onSubmit(values);
        } catch (error) {
            setErrors({ submit: error.message });
        } finally {
            setLoading(false);
        }
    };

    const reset = () => {
        setValues(initialValues);
        setErrors({});
        setLoading(false);
    };

    return {
        values,
        errors,
        loading,
        handleChange,
        handleSubmit,
        reset,
        setErrors,
    };
};
