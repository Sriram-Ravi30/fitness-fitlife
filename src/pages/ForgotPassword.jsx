import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button, Input, Card } from '../components/common/Button';
import { ArrowLeft, Check } from 'lucide-react';

export const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError('Please enter a valid email');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md"
    >
      <Card className="bg-white dark:bg-dark-800">
        {!submitted ? (
          <>
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold mb-2">Reset Password</h1>
              <p className="text-gray-600 dark:text-gray-400">
                Enter your email to receive reset instructions
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={error}
              />

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Reset Link'}
              </Button>
            </form>

            <div className="mt-6">
              <Link
                to="/login"
                className="flex items-center justify-center gap-2 text-primary hover:underline"
              >
                <ArrowLeft size={18} />
                Back to Login
              </Link>
            </div>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.6 }}
              className="flex justify-center mb-6"
            >
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                <Check size={32} className="text-white" />
              </div>
            </motion.div>

            <h2 className="text-2xl font-bold mb-2">Check Your Email</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              We've sent password reset instructions to {email}
            </p>

            <Button
              onClick={() => navigate('/login')}
              variant="primary"
              size="lg"
              className="w-full"
            >
              Back to Login
            </Button>
          </motion.div>
        )}
      </Card>
    </motion.div>
  );
};

export default ForgotPassword;
