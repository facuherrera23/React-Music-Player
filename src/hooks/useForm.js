import { useState } from 'react';

export const useForm = (initialState = {}, validate) => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e, callback) => {
    e.preventDefault();
    setIsSubmitting(true);

    const validationErrors = validate ? validate(formData) : {};
    
    if (Object.keys(validationErrors).length === 0) {
      callback(formData);
    } else {
      setErrors(validationErrors);
    }
    
    setIsSubmitting(false);
  };

  const resetForm = () => {
    setFormData(initialState);
    setErrors({});
  };

  return {
    formData,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm,
    setFormData
  };
};