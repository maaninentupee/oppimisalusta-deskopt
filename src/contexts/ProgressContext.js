import React, { createContext, useContext, useState, useEffect } from 'react';

const ProgressContext = createContext();

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};

export const ProgressProvider = ({ children }) => {
  const [completedLessons, setCompletedLessons] = useState(() => {
    const saved = localStorage.getItem('completedLessons');
    return saved ? JSON.parse(saved) : [];
  });

  const [completedExercises, setCompletedExercises] = useState(() => {
    const saved = localStorage.getItem('completedExercises');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('completedLessons', JSON.stringify(completedLessons));
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem('completedExercises', JSON.stringify(completedExercises));
  }, [completedExercises]);

  const markLessonComplete = (courseId, chapterId, lessonId) => {
    const lessonKey = `${courseId}-${chapterId}-${lessonId}`;
    if (!completedLessons.includes(lessonKey)) {
      setCompletedLessons(prev => [...prev, lessonKey]);
    }
  };

  const markExerciseComplete = (courseId, chapterId, lessonId, exerciseId) => {
    const exerciseKey = `${courseId}-${chapterId}-${lessonId}-${exerciseId}`;
    if (!completedExercises.includes(exerciseKey)) {
      setCompletedExercises(prev => [...prev, exerciseKey]);
    }
  };

  const isLessonComplete = (courseId, chapterId, lessonId) => {
    const lessonKey = `${courseId}-${chapterId}-${lessonId}`;
    return completedLessons.includes(lessonKey);
  };

  const isExerciseComplete = (courseId, chapterId, lessonId, exerciseId) => {
    const exerciseKey = `${courseId}-${chapterId}-${lessonId}-${exerciseId}`;
    return completedExercises.includes(exerciseKey);
  };

  const getCourseProgress = (courseId, course) => {
    if (!course || !course.chapters) return 0;
    
    let totalLessons = 0;
    let completedCount = 0;

    course.chapters.forEach(chapter => {
      if (chapter.lessons) {
        chapter.lessons.forEach(lesson => {
          totalLessons++;
          if (isLessonComplete(courseId, chapter.id, lesson.id)) {
            completedCount++;
          }
        });
      }
    });

    return totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
  };

  const resetProgress = () => {
    setCompletedLessons([]);
    setCompletedExercises([]);
    localStorage.removeItem('completedLessons');
    localStorage.removeItem('completedExercises');
  };

  const value = {
    completedLessons,
    completedExercises,
    markLessonComplete,
    markExerciseComplete,
    isLessonComplete,
    isExerciseComplete,
    getCourseProgress,
    resetProgress
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
};
