
import { useState } from 'react'

import {
  CONTEXTS,
  INITIAL_SAVED_PHRASES,
} from './data/communicationData'

import usePersistentState from './hooks/usePersistentState'
import useSpeech from './hooks/useSpeech'

import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Overview from './components/Overview'
import CommunicationPage from './components/CommunicationPage'
import LibraryPanel from './components/LibraryPanel'
import SettingsPanel from './components/SettingsPanel'
import GestureStudio from './components/GestureStudio'

import './App.css'


// Migrate previously saved phrases.
function migrateSavedPhrases() {
  try {
    const old = JSON.parse(
      localStorage.getItem('samvad_saved') || 'null'
    )

    if (Array.isArray(old)) {
      return old.filter(
        item => typeof item === 'string'
      )
    }
  } catch {
    // Ignore invalid legacy data.
  }

  return INITIAL_SAVED_PHRASES
}


// Migrate previously saved favourites.
function migrateFavorites() {
  try {
    const old = JSON.parse(
      localStorage.getItem('samvad_favorites') || 'null'
    )

    if (Array.isArray(old)) {
      const byTitle = new Map(
        CONTEXTS
          .flatMap(context => context.items)
          .map(item => [item.title, item.id])
      )

      return old
        .map(item =>
          typeof item === 'string'
            ? byTitle.get(item)
            : item
        )
        .filter(Boolean)
    }
  } catch {
    // Ignore invalid legacy data.
  }

  return []
}


export default function App() {

  // Application navigation and interface state.
  const [activePage, setActivePage] = useState('Overview')
  const [selectedContextId, setSelectedContextId] = useState('home')
  const [sentence, setSentence] = useState('')
  const [notice, setNotice] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)


  // Persistent application preferences.
  const [language, setLanguage] = usePersistentState(
    'samvad_v3_language',
    'en-IN'
  )

  const [speechRate, setSpeechRate] = usePersistentState(
    'samvad_v3_speech_rate',
    0.9
  )

  const [voiceURI, setVoiceURI] = usePersistentState(
    'samvad_v3_voice',
    ''
  )


  // Persistent communication data.
  const [favorites, setFavorites] = usePersistentState(
    'samvad_v3_favorites',
    migrateFavorites
  )

  const [savedPhrases, setSavedPhrases] = usePersistentState(
    'samvad_v3_saved_phrases',
    migrateSavedPhrases
  )

  const [recentMessages, setRecentMessages] = usePersistentState(
    'samvad_v3_recent_messages',
    []
  )

  const [customCards, setCustomCards] = usePersistentState(
    'samvad_v3_custom_cards',
    []
  )


  // Accessibility preferences.
  const [largeTargets, setLargeTargets] = usePersistentState(
    'samvad_v3_large_targets',
    false
  )

  const [highContrast, setHighContrast] = usePersistentState(
    'samvad_v3_high_contrast',
    false
  )


  // Speech engine.
  const {
    speak: browserSpeak,
    stop: stopSpeech,
    voices,
    speaking,
  } = useSpeech({
    language,
    rate: speechRate,
    voiceURI,
  })


  // Find currently selected communication context.
  const selectedContext =
    CONTEXTS.find(
      context => context.id === selectedContextId
    ) || CONTEXTS[0]


  // Combine built-in and custom communication cards.
  const allItems = [
    ...CONTEXTS.flatMap(context => context.items),
    ...customCards,
  ]


  // Get favourite communication cards.
  const favoriteItems = allItems.filter(
    item => favorites.includes(item.id)
  )


  // Store recently used messages.
  const setRecent = phrase => {
    setRecentMessages(current =>
      [
        phrase,
        ...current.filter(item => item !== phrase),
      ].slice(0, 8)
    )
  }


  // Add words or phrases to the sentence builder.
  const addPhrase = phrase => {
    const cleanPhrase = String(phrase || '').trim()

    if (!cleanPhrase) return

    setSentence(current =>
      current
        ? `${current.trim()} ${cleanPhrase}`
        : cleanPhrase
    )

    setRecent(cleanPhrase)
    setNotice('')
  }


  // Unified speech handler.
  // Both Communication and Settings use this function.
  const handleSpeak = async text => {

    setNotice('Preparing your speech...')

    try {
      const result = await browserSpeak(text)

      setNotice(
        result?.message || 'Speech request completed.'
      )

      return result

    } catch (error) {

      console.error('SAMVAD speech error:', error)

      const result = {
        ok: false,
        message: 'Unable to process speech. Please try again.',
      }

      setNotice(result.message)

      return result
    }
  }


  // Open a communication context.
  const handleOpenContext = context => {

    setSelectedContextId(context.id)
    setActivePage('Communication')
    setSentence('')
    setNotice('')
    setMobileMenu(false)
  }


  // Navigate between application pages.
  const navigate = page => {

    setActivePage(page)
    setNotice('')
    setMobileMenu(false)
  }


  // Add or remove favourite cards.
  const toggleFavorite = itemId => {

    setFavorites(current =>
      current.includes(itemId)
        ? current.filter(id => id !== itemId)
        : [...current, itemId]
    )
  }


  // Save a communication sentence.
  const savePhrase = () => {

    const phrase = sentence.trim()

    if (!phrase) {
      setNotice(
        'Write or select a message before saving it.'
      )
      return
    }

    if (
      savedPhrases.some(
        item => item.toLowerCase() === phrase.toLowerCase()
      )
    ) {
      setNotice('This phrase is already in your library.')
      return
    }

    setSavedPhrases(current => [
      ...current,
      phrase,
    ])

    setNotice('Your phrase has been saved!')
  }


  // Create a custom picture communication card.
  const createCustomCard = card => {

    setCustomCards(current => [
      ...current,
      card,
    ])

    setNotice(
      'Your custom picture card is ready on its selected board.'
    )
  }


  // Load a saved phrase into the sentence builder.
  const handleUsePhrase = phrase => {

    setSentence(phrase)
    setSelectedContextId('home')
    setActivePage('Communication')

    setNotice(
      'Phrase loaded. You can edit or speak it.'
    )

    setMobileMenu(false)
  }


  // Preview a recent message from the dashboard.
  const handlePreviewMessage = (phrase, context) => {

    if (context) {
      setSelectedContextId(context.id)
    }

    addPhrase(phrase)
    setActivePage('Communication')
  }


  // Accessibility styling.
  const appClasses = [
    'app-shell',
    largeTargets ? 'large-targets' : '',
    highContrast ? 'high-contrast' : '',
  ]
    .filter(Boolean)
    .join(' ')


  // Main application interface.
  return (

    <div className={appClasses}>

      <Sidebar
        activePage={activePage}
        onNavigate={navigate}
        open={mobileMenu}
        onClose={() => setMobileMenu(false)}
      />


      <main className="main-content">

        <Topbar
          activePage={activePage}
          onMenu={() => setMobileMenu(true)}
          onNotice={() => setNotice('You are all caught up!')}
        />


        {/* Global application notification */}
        {notice && activePage !== 'Communication' && (

          <div className="global-notice" role="status">

            {notice}

            <button
              onClick={() => setNotice('')}
              aria-label="Dismiss notification"
            >
              ×
            </button>

          </div>
        )}


        {/* Dashboard */}
        {activePage === 'Overview' && (

          <Overview
            contexts={CONTEXTS}
            language={language}
            favoriteCount={favorites.length}
            savedCount={savedPhrases.length}
            recentMessages={recentMessages}
            onOpenContext={handleOpenContext}
            onOpenCommunication={() => navigate('Communication')}
            onUseMessage={handlePreviewMessage}
          />

        )}


        {/* Communication board */}
        {activePage === 'Communication' && (

          <CommunicationPage
            key={selectedContext.id}
            contexts={CONTEXTS}
            selectedContext={selectedContext}

            onSelectContext={context => {
              setSelectedContextId(context.id)
              setSentence('')
              setNotice('')
            }}

            customCards={customCards}
            language={language}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}

            sentence={sentence}
            setSentence={setSentence}

            onAddPhrase={addPhrase}
            onSave={savePhrase}

            onSpeak={() => handleSpeak(sentence)}

            onStop={() => {
              stopSpeech()
              setNotice('Speech stopped.')
            }}

            notice={notice}
            isSpeaking={speaking}
          />

        )}


        {/* Saved phrases and personal cards */}
        {activePage === 'My phrases' && (

          <LibraryPanel
            savedPhrases={savedPhrases}
            setSavedPhrases={setSavedPhrases}

            customCards={customCards}
            onCreateCustomCard={createCustomCard}

            onDeleteCustomCard={id => {

              setCustomCards(current =>
                current.filter(card => card.id !== id)
              )

              setFavorites(current =>
                current.filter(favoriteId => favoriteId !== id)
              )

            }}

            favoriteItems={favoriteItems}
            onToggleFavorite={toggleFavorite}

            onSpeak={handleSpeak}
            onUsePhrase={handleUsePhrase}

            contexts={CONTEXTS}
            language={language}
          />

        )}


        {/* Gesture recognition workspace */}
        {activePage === 'Gesture studio' && (

          <GestureStudio />

        )}


        {/* Application settings */}
        {activePage === 'Settings' && (

          <SettingsPanel
            language={language}
            setLanguage={setLanguage}

            speechRate={speechRate}
            setSpeechRate={setSpeechRate}

            voiceURI={voiceURI}
            setVoiceURI={setVoiceURI}

            voices={voices}

            largeTargets={largeTargets}
            setLargeTargets={setLargeTargets}

            highContrast={highContrast}
            setHighContrast={setHighContrast}

            // Reuse the same backend-connected speech handler.
            onTestSpeech={handleSpeak}
          />

        )}

      </main>

    </div>
  )
}
