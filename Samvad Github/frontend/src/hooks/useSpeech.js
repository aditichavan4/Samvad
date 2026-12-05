
import { useCallback, useEffect, useState } from 'react'

const API_URL = 'http://127.0.0.1:8001'

const LANGUAGE_NAMES = {
  'en-IN': 'English',
  'hi-IN': 'Hindi',
  'mr-IN': 'Marathi',
}

function matchesLanguage(voice, language) {
  const voiceLanguage = (voice.lang || '').toLowerCase()
  const requestedLanguage = language.toLowerCase()
  const baseLanguage = requestedLanguage.split('-')[0]

  return (
    voiceLanguage === requestedLanguage ||
    voiceLanguage === baseLanguage ||
    voiceLanguage.startsWith(`${baseLanguage}-`)
  )
}

export default function useSpeech({
  language = 'en-IN',
  rate = 0.9,
  voiceURI = '',
}) {
  const [voices, setVoices] = useState([])
  const [speaking, setSpeaking] = useState(false)

  // Load available browser voices.
  useEffect(() => {
    if (!('speechSynthesis' in window)) return undefined

    const synthesis = window.speechSynthesis

    const loadVoices = () => {
      setVoices(synthesis.getVoices())
    }

    loadVoices()

    synthesis.addEventListener('voiceschanged', loadVoices)

    return () => {
      synthesis.removeEventListener('voiceschanged', loadVoices)
    }
  }, [])

  // Get voices for the selected language.
  const getLanguageVoices = useCallback(() => {
    if (!('speechSynthesis' in window)) return []

    const currentVoices = window.speechSynthesis.getVoices()
    const availableVoices = currentVoices.length
      ? currentVoices
      : voices

    return availableVoices.filter(voice =>
      matchesLanguage(voice, language)
    )
  }, [language, voices])

  // Validate speech through the SAMVAD backend,
  // then generate audio using the browser.
  const speak = useCallback(async (text) => {
    const cleanText = String(text || '').trim()

    if (!cleanText) {
      return {
        ok: false,
        message: 'Please select or type a message first.',
      }
    }

    if (
      !('speechSynthesis' in window) ||
      typeof SpeechSynthesisUtterance === 'undefined'
    ) {
      return {
        ok: false,
        message: 'Speech is not supported in this browser.',
      }
    }

    const availableVoices = getLanguageVoices()

    if (availableVoices.length === 0) {
      const name = LANGUAGE_NAMES[language] || language

      return {
        ok: false,
        message: `No ${name} voice is available on your device.`,
      }
    }

    const selectedVoice =
      availableVoices.find(voice => voice.voiceURI === voiceURI) ||
      availableVoices.find(voice => voice.default) ||
      availableVoices[0]

    try {
      // Send speech request to FastAPI.
      const response = await fetch(
        `${API_URL}/api/speech/prepare`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            text: cleanText,
            language,
            rate: Number(rate),
          }),
        }
      )

      const result = await response.json()

      if (!response.ok) {
        return {
          ok: false,
          message: result.detail || 'Speech request failed.',
        }
      }

      // Speak only after successful backend validation.
      window.speechSynthesis.cancel()

      const utterance = new SpeechSynthesisUtterance(
        result.data.text
      )

      utterance.voice = selectedVoice
      utterance.lang = selectedVoice.lang
      utterance.rate = Number(result.data.rate)
      utterance.pitch = 1
      utterance.volume = 1

      utterance.onstart = () => {
        setSpeaking(true)
      }

      utterance.onend = () => {
        setSpeaking(false)
      }

      utterance.onerror = event => {
        setSpeaking(false)

        if (event.error !== 'canceled') {
          console.error('Speech error:', event.error)
        }
      }

      window.speechSynthesis.speak(utterance)

      return {
        ok: true,
        message: `Speaking in ${LANGUAGE_NAMES[language] || language} using ${selectedVoice.name}.`,
      }

    } catch (error) {
      console.error('SAMVAD speech error:', error)

      setSpeaking(false)

      return {
        ok: false,
        message: 'Cannot connect to SAMVAD backend. Please check whether the backend is running.',
      }
    }
  }, [language, rate, voiceURI, getLanguageVoices])

  // Stop current speech.
  const stop = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }

    setSpeaking(false)
  }, [])

  return {
    speak,
    stop,
    voices,
    speaking,
    getLanguageVoices,
  }
}
