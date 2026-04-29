import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button, Card, Badge, Input } from '../components/common/Button';
import { MealCard, StatCard } from '../components/common/Cards';
import { Modal } from '../components/common/Modal';
import { foodData } from '../data/mockData';
import { Plus } from 'lucide-react';

export const Nutrition = () => {
  const [loggedMeals, setLoggedMeals] = useState([
    { ...foodData[0], timestamp: new Date() },
    { ...foodData[1], timestamp: new Date() },
  ]);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const totalCalories = loggedMeals.reduce((sum, meal) => sum + meal.calories, 0);
  const totalProtein = loggedMeals.reduce((sum, meal) => sum + meal.protein, 0);
  const totalCarbs = loggedMeals.reduce((sum, meal) => sum + meal.carbs, 0);
  const totalFat = loggedMeals.reduce((sum, meal) => sum + meal.fat, 0);

  const caloryGoal = 2500;
  const proteinGoal = 150;
  const carbsGoal = 300;
  const fatGoal = 70;

  const handleLogMeal = (meal) => {
    setLoggedMeals([...loggedMeals, { ...meal, timestamp: new Date() }]);
    setAddModalOpen(false);
  };

  const handleRemoveMeal = (index) => {
    setLoggedMeals(loggedMeals.filter((_, i) => i !== index));
  };

  const filteredFoods = foodData.filter((food) =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold mb-2">Nutrition Tracker</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track your daily meals and macronutrients
        </p>
      </motion.div>

      {/* Daily Summary */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <StatCard
          label="Calories"
          value={totalCalories}
          goal={caloryGoal}
          unit="kcal"
        />
        <StatCard
          label="Protein"
          value={totalProtein.toFixed(1)}
          goal={proteinGoal}
          unit="g"
        />
        <StatCard
          label="Carbs"
          value={totalCarbs.toFixed(1)}
          goal={carbsGoal}
          unit="g"
        />
        <StatCard
          label="Fats"
          value={totalFat.toFixed(1)}
          goal={fatGoal}
          unit="g"
        />
      </motion.div>

      {/* Actions */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <Button
          variant="primary"
          size="lg"
          onClick={() => setAddModalOpen(true)}
          className="flex items-center gap-2"
        >
          <Plus size={20} />
          Add Meal
        </Button>
      </motion.div>

      {/* Logged Meals */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <Card>
          <h3 className="text-2xl font-bold mb-6">Today's Meals</h3>

          {loggedMeals.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600 dark:text-gray-400 mb-4">No meals logged yet</p>
              <Button variant="primary" onClick={() => setAddModalOpen(true)}>
                Log Your First Meal
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {loggedMeals.map((meal, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-dark-700 rounded-lg"
                >
                  <div className="flex-1">
                    <h4 className="font-bold">{meal.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {meal.timestamp.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <Badge variant="success">{meal.calories} cal</Badge>
                      <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                        P: {meal.protein}g | C: {meal.carbs}g | F: {meal.fat}g
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveMeal(idx)}
                    >
                      ✕
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </Card>
      </motion.div>

      {/* Add Meal Modal */}
      <Modal isOpen={addModalOpen} onClose={() => setAddModalOpen(false)} title="Add Meal" size="lg">
        <div className="space-y-4">
          <Input
            label="Search Food"
            type="text"
            placeholder="Search for a food..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFoods.map((food) => (
              <MealCard
                key={food.id}
                meal={food}
                onSelect={() => handleLogMeal(food)}
              />
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Nutrition;
