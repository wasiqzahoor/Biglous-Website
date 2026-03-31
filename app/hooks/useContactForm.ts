// hooks/useContactForm.ts
import { useState } from 'react';

export function useContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', hwid: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData,[e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      // Yahan Model (API) ko call ja rahi hai
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', hwid: '', message: '' }); // Clear form
      } else {
        setStatus('error');
        setErrorMsg('Failed to send message. Try Discord.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg('Network error.');
    }
  };

  return { formData, status, errorMsg, handleChange, handleSubmit };
}