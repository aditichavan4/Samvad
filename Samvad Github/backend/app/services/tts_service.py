
SUPPORTED_LANGUAGES = [
    "en-IN",
    "hi-IN",
    "mr-IN",
    "en-US",
    "en-GB"
]


def prepare_speech(
    text: str,
    language: str,
    rate: float
) -> dict:

    # Remove unnecessary spaces
    text = text.strip()

    if not text:
        raise ValueError("Speech text cannot be empty")

    # Validate language
    if language not in SUPPORTED_LANGUAGES:
        raise ValueError("Selected language is not supported")

    # Validate speaking speed
    if not 0.5 <= rate <= 2.0:
        raise ValueError("Speaking speed must be between 0.5 and 2.0")

    return {
        "text": text,
        "language": language,
        "rate": rate,
        "engine": "Browser SpeechSynthesis"
    }
