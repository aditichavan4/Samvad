
import {
  Accessibility,
  Languages,
  Volume2,
  CheckCircle2,
  AlertCircle,
  Play,
} from 'lucide-react'

import { LANGUAGES } from '../data/communicationData'

const SAMPLE_TEXT = {
  'en-IN': 'Hello! Welcome to Samvad. How can I help you?',
  'hi-IN': 'नमस्ते! संवाद में आपका स्वागत है। मैं आपकी कैसे मदद कर सकता हूँ?',
  'mr-IN': 'नमस्कार! संवादमध्ये तुमचे स्वागत आहे. मी तुमची कशी मदत करू शकतो?',
}

export default function SettingsPanel({
  language,
  setLanguage,
  speechRate,
  setSpeechRate,
  voiceURI,
  setVoiceURI,
  voices,
  largeTargets,
  setLargeTargets,
  highContrast,
  setHighContrast,
  onTestSpeech,
}) {

  // Find voices matching the currently selected language.
  const baseLanguage = language.split('-')[0].toLowerCase()

  const filteredVoices = voices.filter(voice => {
    const voiceLanguage = (voice.lang || '').toLowerCase()

    return (
      voiceLanguage === language.toLowerCase() ||
      voiceLanguage === baseLanguage ||
      voiceLanguage.startsWith(`${baseLanguage}-`)
    )
  })

  const matchingVoices = filteredVoices

  const languageName =
    LANGUAGES.find(item => item.code === language)?.label || language

  return (
    <div className="page-content settings-page">

      {/* PAGE INTRODUCTION */}

      <div className="eyebrow">
        <Accessibility size={15} />
        PERSONALISE YOUR EXPERIENCE
      </div>

      <h2 className="simple-heading">
        Make SAMVAD yours.
      </h2>

      <p className="welcome-description">
        Choose the language, voice and display preferences
        that make communication comfortable.
      </p>

      {/* LANGUAGE PREFERENCES */}

      <section className="settings-card">

        <div className="settings-card-heading">
          <div className="settings-icon">
            <Languages size={21} />
          </div>

          <div>
            <h3>Language preferences</h3>
            <p>
              Choose the language displayed on the picture
              communication board.
            </p>
          </div>
        </div>

        <div className="settings-control">

          <label htmlFor="language-select">
            Communication language
          </label>

          <select
            id="language-select"
            value={language}
            onChange={event => {
              setLanguage(event.target.value)
              setVoiceURI('')
            }}
          >
            {LANGUAGES.map(item => (
              <option key={item.code} value={item.code}>
                {item.label} — {item.native}
              </option>
            ))}
          </select>

        </div>

        <p className="settings-help">
          Built-in communication messages are available
          in English, Hindi and Marathi.
        </p>

      </section>

      {/* SPEECH PREFERENCES */}

      <section className="settings-card">

        <div className="settings-card-heading">

          <div className="settings-icon">
            <Volume2 size={21} />
          </div>

          <div>
            <h3>Text-to-speech settings</h3>
            <p>
              Select the voice SAMVAD should use
              to read your messages aloud.
            </p>
          </div>

        </div>

        {/* VOICE AVAILABILITY STATUS */}

        <div
          className={`voice-status ${
            matchingVoices.length > 0
              ? 'voice-available'
              : 'voice-missing'
          }`}
        >

          {matchingVoices.length > 0 ? (
            <>
              <CheckCircle2 size={21} />

              <div>
                <strong>
                  {languageName} voice available
                </strong>

                <span>
                  {matchingVoices.length} matching voice(s)
                  detected on your device.
                </span>
              </div>
            </>
          ) : (
            <>
              <AlertCircle size={21} />

              <div>
                <strong>
                  {languageName} voice not found
                </strong>

                <span>
                  Your browser has not detected a matching
                  voice for this language.
                </span>
              </div>
            </>
          )}

        </div>

        {/* VOICE SELECTION */}

        <div className="settings-control">

          <label htmlFor="voice-select">
            Available device voice
          </label>

          <select
            id="voice-select"
            value={voiceURI}
            onChange={event => setVoiceURI(event.target.value)}
            disabled={matchingVoices.length === 0}
          >

            <option value="">
              Automatic {languageName} voice
            </option>

            {filteredVoices.map(voice => (
              <option
                key={voice.voiceURI}
                value={voice.voiceURI}
              >
                {voice.name} ({voice.lang})
                {voice.default ? ' — Default' : ''}
              </option>
            ))}

          </select>

        </div>

        {/* SPEAKING SPEED */}

        <div className="settings-control">

          <label htmlFor="speech-rate">
            <span>Speaking speed</span>

            <strong>
              {Number(speechRate).toFixed(1)}×
            </strong>
          </label>

          <input
            id="speech-rate"
            type="range"
            min="0.6"
            max="1.4"
            step="0.1"
            value={speechRate}
            onChange={event =>
              setSpeechRate(Number(event.target.value))
            }
          />

        </div>

        {/* TEST VOICE BUTTON */}

        <button
          type="button"
          className="test-voice-button"
          disabled={matchingVoices.length === 0}
          onClick={() => {
            if (onTestSpeech) {
              onTestSpeech(
                SAMPLE_TEXT[language] || SAMPLE_TEXT['en-IN']
              )
            }
          }}
        >

          <Play size={16} />

          Test {languageName} voice

        </button>

        {matchingVoices.length === 0 && (
          <p className="settings-help">
            Install or enable a voice for this language
            in your operating system, then restart Chrome
            and reopen SAMVAD.
          </p>
        )}

      </section>

      {/* ACCESSIBILITY PREFERENCES */}

      <section className="settings-card">

        <div className="settings-card-heading">

          <div className="settings-icon">
            <Accessibility size={21} />
          </div>

          <div>
            <h3>Accessibility display</h3>
            <p>
              Adjust the interface for easier viewing
              and interaction.
            </p>
          </div>

        </div>

        <label className="toggle-row">

          <span>
            <strong>Larger picture cards</strong>

            <small>
              Increase picture card size and touch area.
            </small>
          </span>

          <input
            type="checkbox"
            checked={largeTargets}
            onChange={event =>
              setLargeTargets(event.target.checked)
            }
          />

        </label>

        <label className="toggle-row">

          <span>
            <strong>Higher contrast</strong>

            <small>
              Improve visual contrast across the interface.
            </small>
          </span>

          <input
            type="checkbox"
            checked={highContrast}
            onChange={event =>
              setHighContrast(event.target.checked)
            }
          />

        </label>

      </section>

      <p className="settings-disclaimer">
        SAMVAD uses your device's available speech voices.
        Hindi and Marathi speech availability depends on
        installed voices and browser support.
      </p>

    </div>
  )
}
