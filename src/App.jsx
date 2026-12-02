import React from 'react'
import Prism from 'prismjs'
import 'prismjs/themes/prism.css'
import 'prismjs/components/prism-clike'
import 'prismjs/components/prism-javascript'
import { useRemark } from 'react-remark'
import { loadAlgorithms } from './lib/loadAlgorithms'
import './App.css'
import './markdown-styles.css'

const algorithms = loadAlgorithms()

function ContentPage({ isCode, language, title, content }) {
  const contentRef = React.useRef(null)
  const [markdownContent, setMarkdownContent] = useRemark()

  React.useEffect(() => {
    if (content && contentRef.current && isCode) {
      Prism.highlightElement(contentRef.current)
    } else if (content) {
      setMarkdownContent(content)
    }
  }, [content, isCode, language, setMarkdownContent])

  if (!content) return null

  const renderedContent = isCode ? (
    <pre className="prism-code-container">
      <code ref={contentRef} className={`language-${language}`}>
        {content}
      </code>
    </pre>
  ) : (
    <div>{markdownContent}</div>
  )

  return (
    <div className="flex-1 px-6 py-12 lg:px-8 bg-red-50">
      <div className="mx-auto max-w-7xl">
        <div>
          {isCode ? (
            <div className="lg:max-w-lg">
              <p className="text-base/7 font-semibold text-green-600">
                Problem Solving:
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-pretty sm:text-4xl">
                {title}
              </h1>
            </div>
          ) : (
            <div>
              <h2 className="text-base/7 font-semibold text-green-600">
                {title || 'Notes:'}
              </h2>
            </div>
          )}
        </div>

        <div className="mt-6">{renderedContent}</div>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="flex flex-col">
      {algorithms.map((algo) => (
        <div key={algo.id} className="algorithm-container mb-px">
          <ContentPage
            title={`${algo.title} (My Solution)`}
            content={algo.myCode}
            isCode={true}
            language="javascript"
          />
          <ContentPage
            title={`${algo.title} (AI Solution)`}
            content={algo.aiCode}
            isCode={true}
            language="javascript"
          />
          <ContentPage
            title="Notes:"
            content={algo.myNotes || algo.aiNotes}
            isCode={false}
          />
        </div>
      ))}
    </div>
  )
}

export default App
