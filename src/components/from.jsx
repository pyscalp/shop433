// src/components/FormField.jsx
import React from 'react';

/**
 * @typedef {object} FormFieldProps
 * @property {string} label - The label for the form field.
 * @property {string} name - The name attribute for the input/textarea.
 * @property {string} type - The type of the input (e.g., 'text', 'email', 'password'). Use 'textarea' for textarea.
 * @property {object} register - The register function from react-hook-form.
 * @property {object} errors - The errors object from react-hook-form.
 * @property {string} [placeholder=''] - Placeholder text for the input.
 */
function FormField({ label, name, type, register, errors, placeholder = '' }) {
  const inputClasses = `w-full p-3 border rounded-md focus:outline-none focus:ring-2 ${
    errors[name] ? 'border-red-500 focus:ring-red-300' : 'border-gray-300 focus:ring-primary/50'
  }`;

  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-dark text-sm font-semibold mb-2">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          {...register(name)}
          placeholder={placeholder}
          className={`${inputClasses} h-32 resize-y`}
        ></textarea>
      ) : (
        <input
          id={name}
          type={type}
          {...register(name)}
          placeholder={placeholder}
          className={inputClasses}
        />
      )}
      {errors[name] && (
        <p className="text-red-500 text-xs mt-1">{errors[name].message}</p>
      )}
    </div>
  );
}

export default FormField;