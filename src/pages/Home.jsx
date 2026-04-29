import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button, Card } from '../components/common/Button';
import { useAuthStore } from '../store/store';

export const Home = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (isAuthenticated) {
    // Redirect to dashboard if authenticated
    window.location.href = '/';
    return null;
  }

  const features = [
    {
      icon: '💪',
      title: 'Workout Tracking',
      description: 'Log your workouts with detailed exercise information and progress tracking',
    },
    {
      icon: '🍎',
      title: 'Nutrition Tracking',
      description: 'Monitor your daily meals and macronutrients to reach your goals',
    },
    {
      icon: '📊',
      title: 'Progress Charts',
      description: 'Visualize your progress with detailed charts and statistics',
    },
    {
      icon: '🏆',
      title: 'Achievements',
      description: 'Earn badges and maintain streaks to stay motivated',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-accent dark:from-dark-900 dark:to-dark-800">
      {/* Navigation */}
      <nav className="bg-white/10 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-white text-2xl font-bold">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              ⚡
            </div>
            FitLife
          </Link>
          <div className="flex gap-4">
            <Link to="/login">
              <Button variant="ghost" className="text-white hover:bg-white/20">
                Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-white text-primary hover:bg-gray-100">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-white mb-16"
        >
          <h1 className="text-6xl font-bold mb-6 leading-tight">
            Your Fitness Journey Starts Here
          </h1>
          <p className="text-2xl text-white/80 mb-8 max-w-2xl mx-auto">
            Track workouts, monitor nutrition, and achieve your fitness goals with FitLife
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                Get Started
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white/10"
            >
              Learn More
            </Button>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover">
                <span className="text-5xl block mb-4">{feature.icon}</span>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-white/80">{feature.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-white/10 backdrop-blur-md border-t border-white/20 mt-20">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <h2 className="text-4xl font-bold text-white mb-4">Ready to transform your life?</h2>
            <p className="text-xl text-white/80 mb-8">
              Join thousands of users already achieving their fitness goals
            </p>
            <Link to="/signup">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
                Sign Up Now
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Home;
