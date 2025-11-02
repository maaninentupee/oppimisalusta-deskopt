import React from 'react';
import { Link } from 'react-router-dom';
import { getAllCourses } from '../data/courses';
import { useProgress } from '../contexts/ProgressContext';
import { Play, Clock, BarChart3, CheckCircle } from 'lucide-react';

const Home = () => {
  const courses = getAllCourses();
  const { getCourseProgress } = useProgress();

  const getColorClasses = (color) => {
    const colors = {
      yellow: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      orange: 'bg-orange-100 text-orange-800 border-orange-200',
      blue: 'bg-blue-100 text-blue-800 border-blue-200',
      green: 'bg-green-100 text-green-800 border-green-200',
      purple: 'bg-purple-100 text-purple-800 border-purple-200',
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Opi ohjelmointia 
          <span className="text-primary-600"> interaktiivisesti</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Moderni oppimisalusta, joka tekee ohjelmoinnin opiskelusta helppoa ja mielenkiintoista. 
          Harjoittele koodia reaaliajassa ja seuraa edistymistäsi.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4">
          <div className="flex items-center space-x-2 text-gray-600">
            <Play className="h-5 w-5 text-primary-600" />
            <span>Interaktiiviset harjoitukset</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <BarChart3 className="h-5 w-5 text-primary-600" />
            <span>Edistymisen seuranta</span>
          </div>
          <div className="flex items-center space-x-2 text-gray-600">
            <CheckCircle className="h-5 w-5 text-primary-600" />
            <span>Käytännön esimerkit</span>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Saatavilla olevat kurssit</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {courses.map((course) => {
            const progress = getCourseProgress(course.id, course);
            
            return (
              <Link
                key={course.id}
                to={`/course/${course.id}`}
                className="relative bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow duration-200 group h-[18rem] flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{course.icon}</div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                        {course.title}
                      </h3>
                      <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full border ${getColorClasses(course.color)}`}>
                        {course.difficulty}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex-1 flex flex-col">
                  <p className="text-gray-600 mb-4 text-sm">
                    {course.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.estimatedTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <BarChart3 className="h-4 w-4" />
                      <span>{progress}% valmis</span>
                    </div>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="absolute left-6 right-6 bottom-6 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Miksi valita meidän oppimisalustamme?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Play className="h-6 w-6 text-primary-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Interaktiivinen oppiminen</h3>
            <p className="text-gray-600 text-sm">
              Harjoittele koodia suoraan selaimessa ja näe tulokset välittömästi
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="h-6 w-6 text-primary-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Edistymisen seuranta</h3>
            <p className="text-gray-600 text-sm">
              Näe selkeästi mitä olet oppinut ja mitä on vielä edessä
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-primary-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-6 w-6 text-primary-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Käytännönläheisyys</h3>
            <p className="text-gray-600 text-sm">
              Opi tekemällä todellisia projekteja ja ratkaisemalla ongelmia
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
