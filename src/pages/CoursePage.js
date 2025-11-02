import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCourse } from '../data/courses';
import { useProgress } from '../contexts/ProgressContext';
import { ArrowLeft, Play, CheckCircle, Clock, BarChart3, Download } from 'lucide-react';
import JSZip from 'jszip';

const CoursePage = () => {
  const { courseId } = useParams();
  const course = getCourse(courseId);
  const { isLessonComplete, getCourseProgress } = useProgress();

  // Lataa koko kurssin materiaalit zip-pakettina
  const downloadCourseZip = async () => {
    if (!course) {
      alert('Kurssia ei löytynyt!');
      return;
    }

    const zip = new JSZip();
    const courseFolder = zip.folder(course.title.replace(/[^a-zA-Z0-9]/g, '_'));
    
    // Luo kurssin pääREADME
    const mainReadmeContent = `# ${course.title}

${course.description}

## Kurssin sisältö:

${course.chapters.map((chapter, chapterIndex) => 
  `### ${chapterIndex + 1}. ${chapter.title}
${chapter.lessons.map((lesson, lessonIndex) => 
  `   ${chapterIndex + 1}.${lessonIndex + 1}. ${lesson.title}`
).join('\n')}`
).join('\n\n')}

## Käyttöohjeet:

1. **Oppitunnit**: Lue oppitunnin sisältö ja tutustu koodiesimerkkeihin
2. **Harjoitukset**: Tee harjoitustehtävät omassa tahdissasi
3. **Koodiesimerkit**: Kokeile ja muokkaa esimerkkejä vapaasti
4. **AI-Opettaja**: Kysy apua milloin tahansa!

## Tiedostorakenne:

- \`README.md\` - Tämä tiedosto
- \`luku_X/\` - Jokainen luku omassa kansiossaan
  - \`oppitunti_Y/\` - Jokainen oppitunti omassa kansiossaan
    - \`sisalto.md\` - Oppitunnin sisältö
    - \`esimerkki.js\` - Koodiesimerkki (jos on)
    - \`harjoitukset/\` - Harjoitustehtävät (jos on)

Onnea oppimiseen! 🚀📚
`;
    
    courseFolder.file('README.md', mainReadmeContent);
    
    // Käy läpi jokainen luku ja oppitunti
    for (let chapterIndex = 0; chapterIndex < course.chapters.length; chapterIndex++) {
      const chapter = course.chapters[chapterIndex];
      const chapterFolder = courseFolder.folder(`luku_${chapterIndex + 1}_${chapter.title.replace(/[^a-zA-Z0-9]/g, '_')}`);
      
      // Luvun README
      const chapterReadme = `# ${chapter.title}

## Oppitunnit:

${chapter.lessons.map((lesson, lessonIndex) => 
  `${lessonIndex + 1}. **${lesson.title}**
   ${lesson.description || 'Ei kuvausta saatavilla'}`
).join('\n\n')}
`;
      
      chapterFolder.file('README.md', chapterReadme);
      
      // Käy läpi jokainen oppitunti
      for (let lessonIndex = 0; lessonIndex < chapter.lessons.length; lessonIndex++) {
        const lesson = chapter.lessons[lessonIndex];
        const lessonFolder = chapterFolder.folder(`oppitunti_${lessonIndex + 1}_${lesson.title.replace(/[^a-zA-Z0-9]/g, '_')}`);
        
        // Oppitunnin sisältö
        lessonFolder.file('sisalto.md', `# ${lesson.title}\n\n${lesson.content}`);
        
        // Koodiesimerkki jos on
        if (lesson.codeExample) {
          lessonFolder.file('esimerkki.js', lesson.codeExample);
        }
        
        // Harjoitustehtävät jos on
        if (lesson.exercises && lesson.exercises.length > 0) {
          const exercisesFolder = lessonFolder.folder('harjoitukset');
          
          const exercisesReadme = `# ${lesson.title} - Harjoitustehtävät

## Tehtävät:

${lesson.exercises.map((exercise, index) => 
  `### ${index + 1}. ${exercise.title}
${exercise.description}

**Tiedosto:** \`tehtava_${index + 1}.js\``
).join('\n\n')}

## Ohjeet:
1. Avaa tehtävätiedosto koodieditorissa
2. Lue tehtävänanto kommenteista
3. Kirjoita ratkaisusi
4. Testaa koodia console.log() avulla
`;
          
          exercisesFolder.file('README.md', exercisesReadme);
          
          // Jokainen harjoitustehtävä omana tiedostona
          lesson.exercises.forEach((exercise, index) => {
            const exerciseContent = `// ${exercise.title}
// ${exercise.description}

${exercise.starterCode || '// Kirjoita ratkaisusi tähän'}

// Vinkkejä:
// - Käytä console.log() tulostamiseen
// - Testaa koodiasi säännöllisesti
// - Muista että virheet ovat oppimisen osa!
`;
            exercisesFolder.file(`tehtava_${index + 1}.js`, exerciseContent);
          });
        }
      }
    }
    
    // Luo ja lataa zip-tiedosto
    try {
      const content = await zip.generateAsync({ 
        type: 'blob',
        compression: 'DEFLATE',
        compressionOptions: { level: 6 }
      });
      
      const filename = `${course.title.replace(/[^a-zA-Z0-9]/g, '_')}_koko_kurssi.zip`;
      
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

  const progress = getCourseProgress(courseId, course);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Breadcrumb */}
      <div className="mb-6">
        <Link 
          to="/" 
          className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Takaisin etusivulle
        </Link>
      </div>

      {/* Course Header */}
      <div className="card mb-8">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4 flex-1">
            <div className="text-4xl">{course.icon}</div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{course.title}</h1>
              <p className="text-gray-600 mb-4">{course.description}</p>
            </div>
          </div>
          
          {/* Lataa koko kurssi -nappi */}
          <button
            onClick={downloadCourseZip}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors ml-4"
            title="Lataa koko kurssin materiaalit zip-pakettina"
          >
            <Download className="h-5 w-5" />
            <span className="hidden sm:inline">Lataa koko kurssi</span>
            <span className="sm:hidden">Lataa</span>
          </button>
        </div>
        
        <div className="flex items-start space-x-4">
          <div className="text-4xl opacity-0">{course.icon}</div>
          <div className="flex-1">
            
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                <span>{course.estimatedTime}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <BarChart3 className="h-4 w-4" />
                <span>Vaikeustaso: {course.difficulty}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <CheckCircle className="h-4 w-4" />
                <span>{progress}% suoritettu</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
              <div 
                className="bg-primary-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-500">Edistymisesi kurssilla</p>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="space-y-6">
        {course.chapters && course.chapters.map((chapter, chapterIndex) => (
          <div key={chapter.id} className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {chapterIndex + 1}. {chapter.title}
            </h2>
            
            {chapter.lessons && chapter.lessons.length > 0 ? (
              <div className="space-y-3">
                {chapter.lessons.map((lesson, lessonIndex) => {
                  const isComplete = isLessonComplete(courseId, chapter.id, lesson.id);
                  
                  return (
                    <Link
                      key={lesson.id}
                      to={`/course/${courseId}/lesson/${chapter.id}/${lesson.id}`}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors group"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          isComplete 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-600 group-hover:bg-primary-100 group-hover:text-primary-700'
                        }`}>
                          {isComplete ? (
                            <CheckCircle className="h-4 w-4" />
                          ) : (
                            lessonIndex + 1
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 group-hover:text-primary-700 transition-colors">
                            {lesson.title}
                          </h3>
                          {lesson.exercises && lesson.exercises.length > 0 && (
                            <p className="text-sm text-gray-500">
                              {lesson.exercises.length} harjoitusta
                            </p>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {isComplete && (
                          <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                            Valmis
                          </span>
                        )}
                        <Play className="h-4 w-4 text-gray-400 group-hover:text-primary-600 transition-colors" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>Tämän luvun sisältö on tulossa pian!</p>
              </div>
            )}
          </div>
        ))}
        
        {(!course.chapters || course.chapters.length === 0) && (
          <div className="card text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Kurssin sisältö on tulossa pian!
            </h3>
            <p className="text-gray-600">
              Työstämme parhaillaan {course.title}-kurssin sisältöä. Palaa pian takaisin!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursePage;
