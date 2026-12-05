
export const LANGUAGES = [
  {
    code: 'en-IN',
    label: 'English',
    native: 'English',
  },
  {
    code: 'hi-IN',
    label: 'Hindi',
    native: 'हिन्दी',
  },
  {
    code: 'mr-IN',
    label: 'Marathi',
    native: 'मराठी',
  },
]

export const CONTEXTS = [
  {
    id: 'home',
    name: 'At Home',
    description: 'Everyday needs and conversations',
    icon: 'home',
    color: 'peach',
    emoji: '🏡',
    items: [
      { id: 'home-1', emoji: '🍎', title: 'I am hungry', hi: 'मुझे भूख लगी है', mr: 'मला भूक लागली आहे', category: 'Food' },
      { id: 'home-2', emoji: '🥤', title: 'I am thirsty', hi: 'मुझे प्यास लगी है', mr: 'मला तहान लागली आहे', category: 'Food' },
      { id: 'home-3', emoji: '🚰', title: 'I need water', hi: 'मुझे पानी चाहिए', mr: 'मला पाणी हवे आहे', category: 'Needs' },
      { id: 'home-4', emoji: '🛏️', title: 'I want to sleep', hi: 'मुझे सोना है', mr: 'मला झोपायचे आहे', category: 'Needs' },
      { id: 'home-5', emoji: '🚻', title: 'I need the bathroom', hi: 'मुझे बाथरूम जाना है', mr: 'मला स्वच्छतागृहात जायचे आहे', category: 'Needs' },
      { id: 'home-6', emoji: '📺', title: 'I want to watch TV', hi: 'मुझे टीवी देखना है', mr: 'मला टीव्ही पाहायचा आहे', category: 'Activities' },
      { id: 'home-7', emoji: '😊', title: 'I am happy', hi: 'मैं खुश हूँ', mr: 'मी आनंदी आहे', category: 'Feelings' },
      { id: 'home-8', emoji: '🤝', title: 'Please help me', hi: 'कृपया मेरी मदद करें', mr: 'कृपया मला मदत करा', category: 'Needs' },
      { id: 'home-9', emoji: '👋', title: 'Hello', hi: 'नमस्ते', mr: 'नमस्कार', category: 'Social' },
      { id: 'home-10', emoji: '🙏', title: 'Thank you', hi: 'धन्यवाद', mr: 'धन्यवाद', category: 'Social' },
      { id: 'home-11', emoji: '🙅', title: 'No, thank you', hi: 'नहीं, धन्यवाद', mr: 'नाही, धन्यवाद', category: 'Social' },
      { id: 'home-12', emoji: '✅', title: 'Yes, please', hi: 'हाँ, कृपया', mr: 'हो, कृपया', category: 'Social' },
    ],
  },
  {
    id: 'health',
    name: 'Healthcare',
    description: 'Express symptoms and needs',
    icon: 'heart',
    color: 'pink',
    emoji: '💗',
    items: [
      { id: 'health-1', emoji: '🤕', title: 'I am in pain', hi: 'मुझे दर्द हो रहा है', mr: 'मला वेदना होत आहेत', category: 'Symptoms' },
      { id: 'health-2', emoji: '🤒', title: 'I feel unwell', hi: 'मेरी तबीयत ठीक नहीं है', mr: 'माझी तब्येत ठीक नाही', category: 'Symptoms' },
      { id: 'health-3', emoji: '🤢', title: 'I feel nauseous', hi: 'मुझे मितली आ रही है', mr: 'मला मळमळत आहे', category: 'Symptoms' },
      { id: 'health-4', emoji: '💊', title: 'I need medicine', hi: 'मुझे दवा चाहिए', mr: 'मला औषध हवे आहे', category: 'Needs' },
      { id: 'health-5', emoji: '🩺', title: 'I need a doctor', hi: 'मुझे डॉक्टर चाहिए', mr: 'मला डॉक्टर हवे आहेत', category: 'Needs' },
      { id: 'health-6', emoji: '🥶', title: 'I feel cold', hi: 'मुझे ठंड लग रही है', mr: 'मला थंडी वाजत आहे', category: 'Feelings' },
      { id: 'health-7', emoji: '🥵', title: 'I feel hot', hi: 'मुझे गर्मी लग रही है', mr: 'मला गरम होत आहे', category: 'Feelings' },
      { id: 'health-8', emoji: '😴', title: 'I feel tired', hi: 'मुझे थकान महसूस हो रही है', mr: 'मला थकवा जाणवत आहे', category: 'Symptoms' },
      { id: 'health-9', emoji: '🫁', title: 'I have trouble breathing', hi: 'मुझे साँस लेने में परेशानी है', mr: 'मला श्वास घेण्यास त्रास होत आहे', category: 'Symptoms' },
      { id: 'health-10', emoji: '🧑‍⚕️', title: 'Please call a nurse', hi: 'कृपया नर्स को बुलाइए', mr: 'कृपया परिचारिकेला बोलवा', category: 'Needs' },
      { id: 'health-11', emoji: '🩹', title: 'I need a bandage', hi: 'मुझे पट्टी चाहिए', mr: 'मला पट्टी हवी आहे', category: 'Needs' },
      { id: 'health-12', emoji: '🙏', title: 'Please help me', hi: 'कृपया मेरी मदद करें', mr: 'कृपया मला मदत करा', category: 'Needs' },
    ],
  },
  {
    id: 'travel',
    name: 'Travel',
    description: 'Communicate while travelling',
    icon: 'plane',
    color: 'blue',
    emoji: '✈️',
    items: [
      { id: 'travel-1', emoji: '🚌', title: 'Where is the bus?', hi: 'बस कहाँ है?', mr: 'बस कुठे आहे?', category: 'Transport' },
      { id: 'travel-2', emoji: '🚕', title: 'I need a taxi', hi: 'मुझे टैक्सी चाहिए', mr: 'मला टॅक्सी हवी आहे', category: 'Transport' },
      { id: 'travel-3', emoji: '📍', title: 'Where am I?', hi: 'मैं कहाँ हूँ?', mr: 'मी कुठे आहे?', category: 'Directions' },
      { id: 'travel-4', emoji: '🧭', title: 'I need directions', hi: 'कृपया मुझे रास्ता बताइए', mr: 'कृपया मला रस्ता सांगा', category: 'Directions' },
      { id: 'travel-5', emoji: '🎫', title: 'I need a ticket', hi: 'मुझे टिकट चाहिए', mr: 'मला तिकीट हवे आहे', category: 'Needs' },
      { id: 'travel-6', emoji: '🆘', title: 'I need help', hi: 'मुझे मदद चाहिए', mr: 'मला मदत हवी आहे', category: 'Needs' },
      { id: 'travel-7', emoji: '🚉', title: 'Where is the station?', hi: 'स्टेशन कहाँ है?', mr: 'स्टेशन कुठे आहे?', category: 'Directions' },
      { id: 'travel-8', emoji: '🙏', title: 'Thank you', hi: 'धन्यवाद', mr: 'धन्यवाद', category: 'Social' },
      { id: 'travel-9', emoji: '🛑', title: 'Please stop here', hi: 'कृपया यहाँ रुकिए', mr: 'कृपया येथे थांबा', category: 'Directions' },
      { id: 'travel-10', emoji: '🚻', title: 'Where is the restroom?', hi: 'शौचालय कहाँ है?', mr: 'स्वच्छतागृह कुठे आहे?', category: 'Needs' },
      { id: 'travel-11', emoji: '📱', title: 'Please call my family', hi: 'कृपया मेरे परिवार को फोन करें', mr: 'कृपया माझ्या कुटुंबाला फोन करा', category: 'Social' },
      { id: 'travel-12', emoji: '🏠', title: 'I want to go home', hi: 'मुझे घर जाना है', mr: 'मला घरी जायचे आहे', category: 'Directions' },
    ],
  },
  {
    id: 'education',
    name: 'Education',
    description: 'Learning and classroom communication',
    icon: 'book',
    color: 'purple',
    emoji: '📚',
    items: [
      { id: 'education-1', emoji: '🙋', title: 'I have a question', hi: 'मेरा एक सवाल है', mr: 'मला एक प्रश्न आहे', category: 'Classroom' },
      { id: 'education-2', emoji: '❓', title: 'Please explain', hi: 'कृपया समझाइए', mr: 'कृपया समजावून सांगा', category: 'Classroom' },
      { id: 'education-3', emoji: '✏️', title: 'I need a pencil', hi: 'मुझे पेंसिल चाहिए', mr: 'मला पेन्सिल हवी आहे', category: 'Needs' },
      { id: 'education-4', emoji: '📖', title: 'I want to read', hi: 'मुझे पढ़ना है', mr: 'मला वाचायचे आहे', category: 'Activities' },
      { id: 'education-5', emoji: '✅', title: 'I understand', hi: 'मुझे समझ में आ गया', mr: 'मला समजले', category: 'Classroom' },
      { id: 'education-6', emoji: '🔁', title: 'Please repeat', hi: 'कृपया दोहराइए', mr: 'कृपया पुन्हा सांगा', category: 'Classroom' },
      { id: 'education-7', emoji: '⏰', title: 'I need more time', hi: 'मुझे और समय चाहिए', mr: 'मला आणखी वेळ हवा आहे', category: 'Needs' },
      { id: 'education-8', emoji: '🙌', title: 'I am ready', hi: 'मैं तैयार हूँ', mr: 'मी तयार आहे', category: 'Classroom' },
      { id: 'education-9', emoji: '📝', title: 'I need to write', hi: 'मुझे लिखना है', mr: 'मला लिहायचे आहे', category: 'Activities' },
      { id: 'education-10', emoji: '🧑‍🏫', title: 'Please help me', hi: 'कृपया मेरी मदद करें', mr: 'कृपया मला मदत करा', category: 'Classroom' },
      { id: 'education-11', emoji: '💧', title: 'May I drink water?', hi: 'क्या मैं पानी पी सकता/सकती हूँ?', mr: 'मी पाणी पिऊ शकतो/शकते का?', category: 'Needs' },
      { id: 'education-12', emoji: '🤚', title: 'I need a break', hi: 'मुझे थोड़ा आराम चाहिए', mr: 'मला थोडा आराम हवा आहे', category: 'Needs' },
    ],
  },
]

export const INITIAL_SAVED_PHRASES = [
  'I need some help',
  'Thank you',
  'I am happy',
]

export function getItemLabel(item, language = 'en-IN') {
  if (language === 'hi-IN') return item.hi || item.title
  if (language === 'mr-IN') return item.mr || item.title
  return item.title
}

export function makeId(prefix = 'item') {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID()}`
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`
}
