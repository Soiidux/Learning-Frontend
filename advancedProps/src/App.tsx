import './App.css'
import BasicProps from "./components/BasicProps.tsx";
import ChildrenProps from "./components/ChildrenProps.tsx";
import ComplexProps from "./components/ComplexProps.tsx";
import RefProps from "./components/RefProps.tsx";
import ThemeToggler, {ThemeProvider} from "./components/ThemeToggler.tsx";


function Navigation() {
  const isDark: Boolean = true;
  const sections = [
    { id: 'basic', label: 'Basic Props', icon: '📦' },
    { id: 'ref', label: 'ref Props', icon: '🔗' },
    { id: 'children', label: 'Children Props', icon: '👶' },
    { id: 'complex', label: 'Complex Props', icon: '🧩' },
    {id: 'theme',label:'Theme Toggler',icon:'🎨'},
  ]
  
  return (
    <nav className={`sticky top-0 z-50 shadow-md
      transition-colors ${isDark?"bg-gray-800":"bg-white"}`}>
      <div>
        <div className={`flex justify-around`}>
          {sections.map((section) => (
            <button key={section.id} className={`px-4 py-2 rounded-lg font-medium bg-blue-600 m-2 text-white
             hover:bg-blue-700 `}>
              <span>{section.icon}</span>
              {section.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

function AppContent() {
  const isDark: Boolean = true;
  return (
    <div className={`min-h-screen ${isDark? "bg-gray-800":"bg-white"}`}>
      <Navigation/>
      <div className="container mx-auto px-4 py-8">
        <header className={`text-center mb-12 transition-colors ${isDark? "text-white":"text-gray-800"}`}>
          <h1 className={`text-5xl font-bold mb-6`}>React props explained</h1>
          <p className={`text-xl ${isDark?"text-gray-300":"text-gray-600"}`}>A comprehensive guide to understanding props in react</p>
        </header>
        <div>
          <div id="basic" className="scroll-mt-20 space-y-8">
            <BasicProps />
            <ChildrenProps />
            <ComplexProps />
            <RefProps />
            <ThemeToggler/>
          </div>
        </div>
      </div>
    </div>
  )
}
export default function App() {

  return (
    <>
      <ThemeProvider>
        <AppContent/>
      </ThemeProvider>
    </>
  )
}

