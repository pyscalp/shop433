import React from 'react';
import { useForm } from 'react-hook-form';
import FormField from './FormField'; // Assuming FormField component exists
import Button from './Button'; // Assuming Button component exists

/**
 * @typedef {object} ContactFormProps
 * @property {function} onSubmit - Function to call on form submission.
 */
function ContactForm({ onSubmit }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const handleFormSubmit = (data) => {
    onSubmit(data);
    reset(); // Reset form fields after submission
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="bg-white p-8 rounded-lg shadow-md">
      <h3 className="text-2xl font-bold text-dark mb-6 text-center">Kirim Pesan kepada Kami</h3>
      <FormField
        label="Nama Lengkap"
        name="name"
        type="text"
        register={register}
        errors={errors}
        placeholder="Masukkan nama lengkap Anda"
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        register={register}
        errors={errors}
        placeholder="Masukkan alamat email Anda"
      />
      <FormField
        label="Subjek"
        name="subject"
        type="text"
        register={register}
        errors={errors}
        placeholder="Subjek pesan Anda"
      />
      <FormField
        label="Pesan Anda"
        name="message"
        type="textarea"
        register={register}
        errors={errors}
        placeholder="Tulis pesan Anda di sini..."
      />
      <Button type="submit" variant="primary" className="w-full mt-4">
        Kirim Pesan
      </Button>
    </form>
  );
}

export default ContactForm;