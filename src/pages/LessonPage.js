import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCourse } from '../data/courses';
import { useProgress } from '../contexts/ProgressContext';
import EditorFactory from '../components/editors/EditorFactory';
import AIChatV2 from '../components/AIChat_v2';
import { ArrowLeft, ArrowRight, CheckCircle, BookOpen, Code, Target, Download, Package } from 'lucide-react';
import JSZip from 'jszip';

  const getDefaultCode = (lang) => {
    if (lang === 'javascript') return '// Kirjoita koodisi tähän\nconsole.log("Hei maailma!");';
    if (lang === 'html') return '<!DOCTYPE html>\n<html lang="fi">\n<head>\n  <meta charset="UTF-8">\n  <title>Esikatselu</title>\n</head>\n<body>\n  <h1>Hei maailma!</h1>\n</body>\n</html>';
    if (lang === 'css') return 'body {\n  font-family: system-ui, sans-serif;\n  background: #f8fafc;\n}\nh1 { color: #2563eb; }';
    if (lang === 'python') return 'print("Hei maailma!")';
    if (lang === 'csharp') return 'using System;\nclass Program {\n  static void Main() {\n    Console.WriteLine("Hei maailma!");\n  }\n}';
    return '';
  };

const LessonPage = () => {
  const { courseId, chapterId, lessonId } = useParams();
  const course = getCourse(courseId);
  const { markLessonComplete, markExerciseComplete, isLessonComplete, isExerciseComplete } = useProgress();
  
  const [activeTab, setActiveTab] = useState('lesson');
  const [currentExercise, setCurrentExercise] = useState(0);
  const [userCode, setUserCode] = useState('');

  // Get course data
  const chapter = course?.chapters?.find(c => c.id === chapterId);
  const lesson = chapter?.lessons?.find(l => l.id === lessonId);
  const isComplete = lesson ? isLessonComplete(courseId, chapterId, lessonId) : false;
  const exercises = lesson?.exercises || [];
  const currentExerciseData = exercises[currentExercise];

  useEffect(() => {
    if (currentExerciseData) {
      setUserCode(currentExerciseData.starterCode || '');
    }
  }, [currentExercise, currentExerciseData]);

  // Aseta alkuperäinen koodi kun oppitunti latautuu
  useEffect(() => {
    if (lesson?.codeExample && !userCode) {
      setUserCode(lesson.codeExample);
    }
  }, [lesson, userCode]);

  // Lataa oppitunnin koodiesimerkki tiedostoksi
  const downloadLessonExample = () => {
    if (!lesson?.codeExample) {
      alert('Tässä oppitunnissa ei ole koodiesimerkki!');
      return;
    }

    const extMap = { javascript: 'js', html: 'html', css: 'css', python: 'py', csharp: 'cs' };
    const mimeMap = { javascript: 'text/javascript', html: 'text/html', css: 'text/css', python: 'text/plain', csharp: 'text/plain' };
    const ext = extMap[course.id] || 'txt';
    const mime = mimeMap[course.id] || 'text/plain';

    const filename = `${lesson.title.replace(/[^a-zA-Z0-9]/g, '_')}_esimerkki.${ext}`;
    const blob = new Blob([lesson.codeExample], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  // Lataa kaikki harjoitustehtävät zip-pakettina
  const downloadExercisesZip = async () => {
    if (!lesson?.exercises || lesson.exercises.length === 0) {
      alert('Tässä oppitunnissa ei ole harjoitustehtäviä!');
      return;
    }

    const zip = new JSZip();
    const exercisesFolder = zip.folder('harjoitustehtavat');
    const extMap = { javascript: 'js', html: 'html', css: 'css', python: 'py', csharp: 'cs' };
    const ext = extMap[course.id] || 'txt';
    
    // Lisää README-tiedosto
    const readmeContent = `# ${lesson.title} - Harjoitustehtävät

Tämä paketti sisältää kaikki oppitunnin harjoitustehtävät.

## Tehtävät:
${lesson.exercises.map((exercise, index) => 
  `${index + 1}. ${exercise.title}
   - Kuvaus: ${exercise.description}
   - Tiedosto: tehtava_${index + 1}.${ext}`
).join('\n\n')}

## Käyttöohjeet:
1. Avaa haluamasi tehtävätiedosto koodieditorissa
2. Lue tehtävänanto kommenteista
3. Kirjoita ratkaisusi
4. Testaa koodia

Onnea koodaamiseen! 🚀
`;
    
    exercisesFolder.file('README.md', readmeContent);
    
    // Lisää jokainen harjoitustehtävä omana tiedostona
    lesson.exercises.forEach((exercise, index) => {
      const exerciseContent = `// ${exercise.title}
// ${exercise.description}

${exercise.starterCode || '// Kirjoita ratkaisusi tähän'}

// Vinkkejä:
// - Muista käyttää console.log() tulostamiseen
// - Testaa koodiasi säännöllisesti
// - Kysy apua AI-opettajalta jos tarvitset!
`;
      
      exercisesFolder.file(`tehtava_${index + 1}.${ext}`, exerciseContent);
    });
    
    // Luo ja lataa zip-tiedosto
    try {
      const content = await zip.generateAsync({ type: 'blob' });
      const filename = `${lesson.title.replace(/[^a-zA-Z0-9]/g, '_')}_harjoitukset.zip`;
      
      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (error) {
      alert('Virhe zip-tiedoston luomisessa: ' + error.message);
    }
  };

  if (!course) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Kurssia ei löytynyt</h1>
        <Link to="/" className="text-primary-600 hover:text-primary-700">
          Palaa etusivulle
        </Link>
      </div>
    );
  }

  if (!chapter || !lesson) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Oppituntia ei löytynyt</h1>
        <Link to={`/course/${courseId}`} className="text-primary-600 hover:text-primary-700">
          Palaa kurssisivulle
        </Link>
      </div>
    );
  }

  const handleMarkComplete = () => {
    markLessonComplete(courseId, chapterId, lessonId);
  };

  const handleExerciseComplete = () => {
    if (currentExerciseData) {
      markExerciseComplete(courseId, chapterId, lessonId, currentExerciseData.id);
    }
  };

  const findNextLesson = () => {
    const chapterIndex = course.chapters.findIndex(c => c.id === chapterId);
    const lessonIndex = chapter.lessons.findIndex(l => l.id === lessonId);
    
    // Try next lesson in same chapter
    if (lessonIndex < chapter.lessons.length - 1) {
      return {
        courseId,
        chapterId,
        lessonId: chapter.lessons[lessonIndex + 1].id
      };
    }
    
    // Try first lesson of next chapter
    if (chapterIndex < course.chapters.length - 1) {
      const nextChapter = course.chapters[chapterIndex + 1];
      if (nextChapter.lessons && nextChapter.lessons.length > 0) {
        return {
          courseId,
          chapterId: nextChapter.id,
          lessonId: nextChapter.lessons[0].id
        };
      }
    }
    
    return null;
  };

  const nextLesson = findNextLesson();

  const renderMarkdown = (content) => {
    // Simple markdown-like rendering
    return content
      .split('\n')
      .map((line, index) => {
        if (line.startsWith('# ')) {
          return <h1 key={index} className="text-2xl font-bold text-gray-900 mb-4">{line.substring(2)}</h1>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-xl font-semibold text-gray-900 mb-3 mt-6">{line.substring(3)}</h2>;
        }
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-lg font-medium text-gray-900 mb-2 mt-4">{line.substring(4)}</h3>;
        }
        if (line.startsWith('```javascript') || line.startsWith('```')) {
          return null; // Skip code block markers
        }
        if (line.startsWith('- **')) {
          const match = line.match(/- \*\*(.*?)\*\*:?\s*(.*)/);
          if (match) {
            return (
              <li key={index} className="mb-2">
                <strong>{match[1]}</strong>{match[2] ? `: ${match[2]}` : ''}
              </li>
            );
          }
        }
        if (line.startsWith('- ')) {
          return <li key={index} className="mb-1">{line.substring(2)}</li>;
        }
        if (line.includes('`') && !line.startsWith('```')) {
          const parts = line.split('`');
          return (
            <p key={index} className="mb-3 text-gray-700 leading-relaxed">
              {parts.map((part, i) => 
                i % 2 === 0 ? part : <code key={i} className="bg-gray-100 px-1 py-0.5 rounded text-sm font-mono">{part}</code>
              )}
            </p>
          );
        }
        if (line.trim() === '') {
          return <br key={index} />;
        }
        return <p key={index} className="mb-3 text-gray-700 leading-relaxed">{line}</p>;
      });
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Breadcrumb */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-gray-900">Etusivu</Link>
          <span>/</span>
          <Link to={`/course/${courseId}`} className="hover:text-gray-900">{course.title}</Link>
          <span>/</span>
          <span className="text-gray-900">{lesson.title}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Content */}
        <div className="space-y-6">
          {/* Lesson Header */}
          <div className="card">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{lesson.title}</h1>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <span>{chapter.title}</span>
                  {isComplete && (
                    <div className="flex items-center space-x-1 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Suoritettu</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="flex space-x-8">
                <button
                  onClick={() => setActiveTab('lesson')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === 'lesson'
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <BookOpen className="h-4 w-4" />
                    <span>Oppimateriaali</span>
                  </div>
                </button>
                {exercises.length > 0 && (
                  <button
                    onClick={() => setActiveTab('exercises')}
                    className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === 'exercises'
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <Target className="h-4 w-4" />
                      <span>Harjoitukset ({exercises.length})</span>
                    </div>
                  </button>
                )}
              </nav>
            </div>

            {/* Tab Content */}
            {activeTab === 'lesson' && (
              <div className="prose prose-gray max-w-none">
                {renderMarkdown(lesson.content)}
                
                {lesson.codeExample && (
                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-semibold">Koodiesimerkki:</h3>
                      <button
                        onClick={downloadLessonExample}
                        className="flex items-center space-x-2 px-3 py-2 text-sm bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                        title="Lataa koodiesimerkki tiedostoksi"
                      >
                        <Download className="h-4 w-4" />
                        <span>Lataa esimerkki</span>
                      </button>
                    </div>
                    <EditorFactory
                      initialCode={lesson.codeExample}
                      language={course.id}
                      height="300px"
                      readOnly={true}
                      showOutput={false}
                    />
                  </div>
                )}
                
                {!isComplete && (
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <button
                      onClick={handleMarkComplete}
                      className="btn-primary"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Merkitse suoritetuksi
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'exercises' && exercises.length > 0 && (
              <div>
                {/* Exercise Header with Download Button */}
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Harjoitustehtävät</h2>
                  <button
                    onClick={downloadExercisesZip}
                    className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
                    title="Lataa kaikki harjoitustehtävät zip-pakettina"
                  >
                    <Package className="h-4 w-4" />
                    <span>Lataa kaikki tehtävät</span>
                  </button>
                </div>

                {/* Exercise Navigation */}
                {exercises.length > 1 && (
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-medium text-gray-900">
                      Harjoitus {currentExercise + 1} / {exercises.length}
                    </h3>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => setCurrentExercise(Math.max(0, currentExercise - 1))}
                        disabled={currentExercise === 0}
                        className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Edellinen
                      </button>
                      <button
                        onClick={() => setCurrentExercise(Math.min(exercises.length - 1, currentExercise + 1))}
                        disabled={currentExercise === exercises.length - 1}
                        className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Seuraava
                      </button>
                    </div>
                  </div>
                )}

                {currentExerciseData && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">{currentExerciseData.title}</h4>
                    <p className="text-gray-600 mb-4">{currentExerciseData.description}</p>
                    
                    {isExerciseComplete(courseId, chapterId, lessonId, currentExerciseData.id) && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                        <div className="flex items-center space-x-2 text-green-800">
                          <CheckCircle className="h-4 w-4" />
                          <span className="text-sm font-medium">Harjoitus suoritettu!</span>
                        </div>
                      </div>
                    )}

                    <button
                      onClick={handleExerciseComplete}
                      className="btn-primary mb-4"
                    >
                      Merkitse harjoitus suoritetuksi
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <Link
              to={`/course/${courseId}`}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Takaisin kurssiin</span>
            </Link>

            {nextLesson && (
              <Link
                to={`/course/${nextLesson.courseId}/lesson/${nextLesson.chapterId}/${nextLesson.lessonId}`}
                className="flex items-center space-x-2 btn-primary"
              >
                <span>Seuraava oppitunti</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>

        {/* Right Column - Code Editor */}
        <div className="space-y-6">
          <div className="card">
            <div className="flex items-center space-x-2 mb-4">
              <Code className="h-5 w-5 text-primary-600" />
              <h3 className="text-lg font-medium text-gray-900">Kokeile koodia</h3>
            </div>
            
            <EditorFactory
              initialCode={lesson.codeExample || getDefaultCode(course.id)}
              language={course.id}
              height="400px"
              onCodeChange={(code) => setUserCode(code)}
            />
          </div>

          {/* Exercise Code Editor */}
          {activeTab === 'exercises' && currentExerciseData && (
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Harjoitustehtävä</h3>
                {currentExerciseData.solution && (
                  <button
                    onClick={() => setUserCode(currentExerciseData.solution)}
                    className="text-sm text-primary-600 hover:text-primary-700"
                  >
                    Näytä ratkaisu
                  </button>
                )}
              </div>
              
              <EditorFactory
                initialCode={currentExerciseData.starterCode || ''}
                language={course.id}
                height="300px"
                onCodeChange={(code) => setUserCode(code)}
              />
            </div>
          )}
        </div>
      </div>

      {/* AI Chat - kontekstitietoinen */}
      <AIChatV2 
        currentCourse={course}
        currentLesson={lesson}
        currentCode={userCode}
      />
    </div>
  );
};

export default LessonPage;
