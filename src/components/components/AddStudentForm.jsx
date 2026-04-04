import { useState } from 'react';
import Button from '../atoms/Button/Button';
import Input from '../atoms/Input/Input';

const validate = (values) => {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Ім'я є обов'язковим для заповнення";
  } else if (values.name.trim().length < 2) {
    errors.name = "Ім'я повинно містити принаймні 2 символи";
  }

  if (values.score === null) {
    errors.score = "Будь ласка, введіть бал";
  } else if (isNaN(values.score) || values.score < 0 || values.score > 100) {
    errors.score = "Бал повинен бути числом від 0 до 100";
  }

  return errors;
};

const AddStudentForm = ({ onAddStudent }) => {
  const [formData, setFormData] = useState({ name: '', score: '' });
  const [errors, setErrors] = useState({});

const handleChange = (e) => {
  const { name, value } = e.target;

  if (name === 'score') {
    if (value === '' || /^[0-9\b]+$/.test(value)) {
      setFormData({ ...formData, [name]: value });
    }
    return;
  }

  setFormData({ ...formData, [name]: value });
};
const isFormValid =
  formData.name.trim().length >= 2 &&
  formData.score !== '' &&
  !isNaN(Number(formData.score)) &&
  Number(formData.score) >= 0 &&
  Number(formData.score) <= 100;

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate(formData);

    if (Object.keys(validationErrors).length === 0) {
      onAddStudent({
        id: Date.now(),
        name: formData.name.trim(),
        score: Number(formData.score)
      });

      setFormData({ name: '', score: '' });
      setErrors({});
    } else {
      setErrors(validationErrors); 
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
      <Input
        label="Прізвище та ім'я:"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Введіть ПІБ"
      />
      {errors.name && <p style={{ color: 'red', marginTop: '-8px', marginBottom: '8px' }}>{errors.name}</p>}

      <Input
        label="Бал студента:"
        name="score"
        type="number"
        value={formData.score}
        onChange={handleChange}
        placeholder="0-100"
      />
      {errors.score && <p style={{ color: 'red', marginTop: '-8px', marginBottom: '8px' }}>{errors.score}</p>}

      <Button type="submit" disabled={!isFormValid}>
        Додати студента
      </Button>
    </form>
  );
};

export default AddStudentForm;