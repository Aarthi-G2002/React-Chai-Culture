import React, { useState } from 'react';

const EmailSignup = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    //  email validation
    if (!email || !email.includes('@')) {
      setMessage('Please enter a valid email address');
      setIsSuccess(false);
      return;
    }
    
   
    setMessage('Thank you! We\'ll notify you when we launch.');
    setIsSuccess(true);
    setEmail('');
    
    // Clear message after 5 seconds
    setTimeout(() => {
      setMessage('');
    }, 3000);
  };

  return (
    <div className="email-signup">
      <h3>Be the First to Experience Royal Chai</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="email"
            className="email-input"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="submit-btn">
            Notify Me
          </button>
        </div>
      </form>
      <div className={`message ${isSuccess ? 'success' : 'error'}`}>
        {message}
      </div>
    </div>
  );
};

export default EmailSignup;