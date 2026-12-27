export const WHATSAPP_NUMBER = '919171727260';
export const WHATSAPP_DISPLAY = '+91 91717 27260';
export const INSTAGRAM_URL = 'https://www.instagram.com/paragprakriticare/';
export const FACEBOOK_URL = 'https://www.facebook.com/paragPrakriticare/';

export const DEFAULT_WA_MESSAGE = {
  en: 'Hi Kirti! Could you share your online class timings and fees?',
  hi: 'नमस्ते कीर्ति! कृपया अपनी ऑनलाइन क्लास का समय और शुल्क बताएँ।',
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getDefaultWhatsAppUrl(lang) {
  return buildWhatsAppUrl(DEFAULT_WA_MESSAGE[lang] || DEFAULT_WA_MESSAGE.en);
}

export const SITE_META = {
  en: {
    description:
      'Join Kirti Rajput for home workouts, online fitness classes, practical Indian meal ideas and daily support.',
    titles: {
      '/': 'Home fitness with Kirti Rajput | Parag Prakriti Care',
      '/programs': 'Programs | Parag Prakriti Care',
      '/live-classes': 'Live classes | Parag Prakriti Care',
      '/about': 'About Kirti | Parag Prakriti Care',
      '/fitness-hub': 'Fitness hub | Parag Prakriti Care',
      '/contact': 'Contact | Parag Prakriti Care',
      '/privacy': 'Privacy & terms | Parag Prakriti Care',
      '/stories': 'Success stories | Parag Prakriti Care',
      '/admin': 'Coach dashboard | Parag Prakriti Care',
    },
  },
  hi: {
    description:
      'कीर्ति राजपूत के साथ घर पर लाइव वर्कआउट, आसान भारतीय खानपान और रोज़ाना सहयोग से अपने फिटनेस लक्ष्य की ओर बढ़ें।',
    titles: {
      '/': 'कीर्ति राजपूत के साथ फिटनेस | Parag Prakriti Care',
      '/programs': 'प्रोग्राम | Parag Prakriti Care',
      '/live-classes': 'लाइव क्लास | Parag Prakriti Care',
      '/about': 'कीर्ति के बारे में | Parag Prakriti Care',
      '/fitness-hub': 'फिटनेस हब | Parag Prakriti Care',
      '/contact': 'संपर्क | Parag Prakriti Care',
      '/privacy': 'गोपनीयता और नियम | Parag Prakriti Care',
      '/stories': 'सफलता की कहानियाँ | Parag Prakriti Care',
      '/admin': 'Coach dashboard | Parag Prakriti Care',
    },
  },
};

export const PROGRAMS = [
  {
    id: 'workout',
    image: '/images/feature-0.webp',
    en: {
      title: 'Home workouts',
      short:
        'Build strength with simple movements using a mat, a wall and your own body weight.',
      detail:
        'Start with a wall push-up or a chair squat. Ask Kirti how to adjust the movements to your comfort level and how to build a weekly routine.',
      fee: 'Ask for fees',
    },
    hi: {
      title: 'घर पर वर्कआउट',
      short:
        'मैट, दीवार और अपने शरीर के वज़न की मदद से आसान एक्सरसाइज़ सीखें।',
      detail:
        'वॉल पुश-अप या चेयर स्क्वाट से शुरुआत करें। अपने लिए सही बदलाव और हफ़्ते का रूटीन कीर्ति से पूछें।',
      fee: 'शुल्क पूछें',
    },
  },
  {
    id: 'meals',
    image: '/images/feature-1.webp',
    en: {
      title: 'Nutrition guidance',
      short:
        'Learn how to build balanced meals around the dal, roti and sabzi you already enjoy.',
      detail:
        'Talk through a typical day of eating and find practical options for breakfast, lunch and snacks. This is general food education. For a medical diet, consult your clinician.',
      fee: 'Ask for fees',
    },
    hi: {
      title: 'खानपान की सलाह',
      short:
        'पसंदीदा दाल, रोटी और सब्ज़ी के साथ संतुलित थाली बनाना सीखें।',
      detail:
        'अपने रोज़ के खाने, नाश्ते और स्नैक्स के बारे में बात करें। यह सामान्य जानकारी है। चिकित्सा संबंधी डाइट के लिए अपने डॉक्टर से मिलें।',
      fee: 'शुल्क पूछें',
    },
  },
  {
    id: 'coaching',
    image: '/images/feature-2.webp',
    en: {
      title: 'Online coaching',
      short:
        'Bring movement and food habits together with daily support for your weight management goals.',
      detail:
        'Ask Kirti about online workouts, check-ins and food guidance that fit your schedule. Discuss your goals before choosing a plan.',
      fee: 'Ask for fees',
    },
    hi: {
      title: 'ऑनलाइन कोचिंग',
      short:
        'वज़न संतुलित रखने के लिए वर्कआउट, खानपान और रोज़ाना सहयोग साथ पाएं।',
      detail:
        'अपने समय के अनुसार ऑनलाइन व्यायाम, नियमित संपर्क और खानपान की सलाह के बारे में पूछें। प्लान चुनने से पहले अपने लक्ष्य बताएँ।',
      fee: 'शुल्क पूछें',
    },
  },
];

export const HUB_ITEMS = [
  {
    id: 'reel-wall',
    type: 'reel',
    categories: ['all', 'workouts'],
    image: '/images/reel-2.webp',
    href: 'https://www.instagram.com/reel/DhVbXocRvah/',
    en: {
      source: 'Instagram',
      title: 'Two moves with a wall',
      summary: 'Try wall push-ups and wall angels at home.',
    },
    hi: {
      source: 'Instagram',
      title: 'दीवार के साथ दो एक्सरसाइज़',
      summary: 'घर पर वॉल पुश-अप और वॉल एंजल सीखें।',
    },
  },
  {
    id: 'reel-foods',
    type: 'reel',
    categories: ['all', 'nutrition'],
    image: '/images/reel-3.webp',
    href: 'https://www.instagram.com/reel/DhUOdw7p9Fm/',
    en: {
      source: 'Instagram',
      title: 'Keep your favourite foods',
      summary: 'A balanced way to think about everyday meals.',
    },
    hi: {
      source: 'Instagram',
      title: 'पसंदीदा खाना भी खाएं',
      summary: 'रोज़ के खाने में संतुलन बनाने का तरीका।',
    },
  },
  {
    id: 'reel-upper',
    type: 'reel',
    categories: ['all', 'workouts'],
    image: '/images/reel-0.webp',
    href: 'https://www.instagram.com/reel/DhX6U9nRebK/',
    en: {
      source: 'Instagram',
      title: 'Upper body without weights',
      summary: 'Two exercises for your arms and shoulders.',
    },
    hi: {
      source: 'Instagram',
      title: 'बिना डम्बल के व्यायाम',
      summary: 'बाँहों और कंधों के लिए दो व्यायाम।',
    },
  },
  {
    id: 'reel-confidence',
    type: 'reel',
    categories: ['all', 'mindset'],
    image: '/images/reel-1.webp',
    href: 'https://www.instagram.com/reel/DhW2rR5xZKB/',
    en: {
      source: 'Instagram',
      title: 'You’re more than your weight',
      summary: 'A reminder from Kirti about body confidence.',
    },
    hi: {
      source: 'Instagram',
      title: 'आपकी पहचान वज़न से बढ़कर है',
      summary: 'आत्मविश्वास पर कीर्ति का संदेश।',
    },
  },
  {
    id: 'reel-legs',
    type: 'reel',
    categories: ['all', 'workouts'],
    image: '/images/reel-4.webp',
    href: 'https://www.instagram.com/reel/DhS9_8KJHti/',
    en: {
      source: 'Instagram',
      title: 'Legs and core at home',
      summary: 'Two movements to try on your mat.',
    },
    hi: {
      source: 'Instagram',
      title: 'घर पर लेग और कोर वर्कआउट',
      summary: 'मैट पर करने के लिए दो आसान व्यायाम।',
    },
  },
  {
    id: 'reel-rest',
    type: 'reel',
    categories: ['all', 'mindset'],
    image: '/images/reel-5.webp',
    href: 'https://www.instagram.com/reel/DhRqv5bxPIa/',
    en: {
      source: 'Instagram',
      title: 'When to take a break',
      summary: 'Notice when your body needs rest.',
    },
    hi: {
      source: 'Instagram',
      title: 'आराम कब करें',
      summary: 'समझें कि शरीर को आराम कब चाहिए।',
    },
  },
  {
    id: 'article-thali',
    type: 'article',
    categories: ['all', 'nutrition', 'articles'],
    image: '/images/feature-1.webp',
    en: {
      source: 'Article',
      title: 'A simple lunch thali',
      summary:
        'Start with roti or rice. Add a bowl of dal, curd or paneer for protein. Choose a seasonal sabzi and something fresh like cucumber.',
      body:
        'Start with roti or rice. Add a bowl of dal, curd or paneer for protein. Choose a seasonal sabzi and something fresh like cucumber.\n\nShort on time? Use leftover dal in the dough for a quick paratha and serve it with curd and salad. Choose portions that suit your appetite and needs.',
    },
    hi: {
      source: 'लेख',
      title: 'दोपहर की आसान थाली',
      summary:
        'रोटी या चावल के साथ दाल, दही या पनीर लें। मौसमी सब्ज़ी और खीरा जैसे सलाद रखें।',
      body:
        'रोटी या चावल के साथ दाल, दही या पनीर लें। मौसमी सब्ज़ी और खीरा जैसे सलाद रखें।\n\nसमय कम है? बची हुई दाल आटे में मिलाकर पराठा बनाएं और उसे दही और सलाद के साथ खाएं। अपनी भूख और ज़रूरत के अनुसार मात्रा चुनें।',
    },
  },
];

export const COPY = {
  en: {
    brand: 'Parag Prakriti Care',
    skip: 'Skip to content',
    langCode: 'EN',
    langLabel: 'Language',
    menuLabel: 'Menu',
    closeLabel: 'Close',
    nav: {
      home: 'Home',
      programs: 'Programs',
      live: 'Live classes',
      about: 'About Kirti',
      hub: 'Fitness hub',
      contact: 'Contact',
    },
    joinBtn: 'Join a class',
    whatsappBtn: 'Chat on WhatsApp',
    footer: {
      contact: 'Contact',
      instagram: 'Instagram',
      facebook: 'Facebook',
      copyright: '© 2026 Parag Prakriti Care',
      privacy: 'Privacy & terms',
      admin: 'Coach dashboard',
    },
    hero: {
      alt: 'Kirti Rajput on a yoga mat at home',
      eyebrow: 'Online fitness coaching',
      titleTop: 'Fitness starts',
      titleEm: 'at home.',
      body:
        'Join Kirti Rajput for live home workouts, everyday Indian meals and daily support to reach your fitness goals.',
      primaryCta: 'Explore programs',
      autograph: 'Kirti Rajput',
    },
    benefits: [
      { icon: 'video', title: 'Live online classes', sub: 'Train with Kirti in real time' },
      { icon: 'dumbbell', title: 'Home workouts', sub: 'No gym required' },
      { icon: 'salad', title: 'Indian meal guidance', sub: 'Everyday, familiar foods' },
      { icon: 'handshake', title: 'Daily support', sub: 'Stay consistent together' },
    ],
    programsSection: {
      eyebrow: 'Our programs',
      heading: 'Find your fit',
      viewAll: 'View all programs',
      details: 'View details',
      pageEyebrow: 'Online coaching',
      pageHeading: 'Our programs',
      pageSub: 'Choose a starting point and talk through the details with Kirti.',
      compareHeading: 'Which program fits your day?',
      enquireBtn: 'Enquire now · Ask for fees',
    },
    coach: {
      eyebrow: 'Meet your coach',
      homeHeading: 'Hi, I’m Kirti Rajput.',
      pageHeading: 'Kirti Rajput',
      alt: 'Kirti Rajput',
      p1: 'My own fitness journey started with changes at home. Today I help women and men build routines around the time, space and food they already have.',
      p2: 'We can start with two moves against a wall or a small change to your lunch thali. Together, we’ll find what you can keep doing on an ordinary busy day.',
      moreLink: 'More about Kirti',
      workBtn: 'Work with me',
    },
    live: {
      eyebrow: 'Live classes',
      homeHeading: 'Bring the class home',
      pageHeading: 'Train live with Kirti',
      body: 'Set aside a little space, keep water nearby and join from your phone or laptop. Follow along with Kirti and ask for a variation if a move feels uncomfortable.',
      steps: [
        'Tell Kirti your preferred time.',
        'Confirm your batch and fee on WhatsApp.',
        'Receive your class link after enrolment.',
      ],
      homeBtn: 'See class options',
      pageBtn: 'Join a class',
      scheduleHeading: 'Upcoming batches',
      scheduleBody:
        'Ask Kirti about the next available batch. Share your preferred time in IST to find a class that suits you.',
    },
    hub: {
      eyebrow: 'Fitness hub',
      heading: 'Learn with Kirti',
      explore: 'Explore the hub',
      pageEyebrow: 'Free resources',
      pageHeading: 'Fitness hub',
      pageSub: 'Watch Kirti’s Hindi and Hinglish Reels or read a quick guide.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'workouts', label: 'Workouts' },
        { id: 'nutrition', label: 'Nutrition' },
        { id: 'mindset', label: 'Mindset' },
        { id: 'articles', label: 'Articles' },
      ],
    },
    faqs: {
      eyebrow: 'FAQs',
      heading: 'Common questions',
      askLink: 'Ask Kirti',
      items: [
        {
          q: 'Can I join as a beginner?',
          a: 'Yes. Tell Kirti about your experience and ask for an easier version of any unfamiliar movement.',
        },
        {
          q: 'What equipment will I need?',
          a: 'Many workouts use your body weight and a wall. Clear a safe space and check with Kirti if your class needs a mat or chair.',
        },
        {
          q: 'Can I keep eating home-cooked Indian food?',
          a: 'Yes. Meal guidance builds on familiar foods like roti, rice, dal and vegetables. For a medical condition, ask a qualified health professional for individual advice.',
        },
        {
          q: 'How do I confirm a class and pay?',
          a: 'Send your preferred time. Kirti will confirm availability, the fee and cancellation terms before you pay. Only use a payment link confirmed by Kirti.',
        },
        {
          q: 'What if I miss a class?',
          a: 'Message Kirti with your batch and class date. Ask about make-up options before joining, as availability can vary.',
        },
      ],
    },
    contact: {
      heading: 'Get in touch',
      sub: 'Ask about class timings, coaching options or fees. You can also message Kirti directly.',
      formHeading: 'Talk to Kirti',
    },
    form: {
      eyebrow: 'Parag Prakriti Care',
      modalTitle: 'Join a class',
      sub: 'Choose what interests you. Kirti will confirm the schedule and fees before you join.',
      interestLabel: 'I’m interested in',
      interestPlaceholder: 'Choose a program',
      interests: [
        { value: 'live', label: 'Live classes' },
        { value: 'workout', label: 'Home workouts' },
        { value: 'meals', label: 'Nutrition guidance' },
        { value: 'coaching', label: 'Online coaching' },
        { value: 'general', label: 'Help me choose' },
      ],
      nameLabel: 'Your name',
      namePlaceholder: 'Full name',
      nameTitle: 'Use at least two characters',
      phoneLabel: 'Mobile number',
      phonePlaceholder: '+91 98765 43210',
      phoneTitle: 'Enter a 10-digit Indian mobile number',
      timeLabel: 'Preferred time (IST)',
      times: [
        { value: 'Flexible', label: 'Flexible' },
        { value: 'Morning', label: 'Morning' },
        { value: 'Afternoon', label: 'Afternoon' },
        { value: 'Evening', label: 'Evening' },
      ],
      noteLabel: 'Message (optional)',
      notePlaceholder: 'Ask about a class or program',
      consentPrefix: 'I agree to be contacted about this request. ',
      privacyLink: 'Privacy policy',
      submit: 'Send request',
      successTitle: 'Request received',
      successBody:
        'Kirti can now follow up with you. Wait for confirmation before making a payment.',
      failTitle: 'Continue on WhatsApp',
      failBody:
        'We couldn’t confirm your request. Send your prepared message directly to Kirti.',
      openWa: 'Open WhatsApp',
      newEnquiry: 'New enquiry',
    },
    privacy: {
      heading: 'Privacy & terms',
      sections: [
        {
          title: 'Contact requests',
          paragraphs: [
            'Parag Prakriti Care uses your name, phone number, preferred time, program and message to answer your enquiry and manage enrolment. Please leave medical or financial details out of the form. Online requests are saved in this site’s private enquiry database. A WhatsApp-only enquiry is sent when you press Send in WhatsApp.',
            'We keep records while needed to manage enquiries, classes or payment records. Contact Kirti on WhatsApp to request access, correction or deletion. Language preference is stored in your browser. Links to WhatsApp, Instagram, Facebook, YouTube and Razorpay follow the policies of those services.',
          ],
        },
        {
          title: 'Classes and payments',
          paragraphs: [
            'Submitting an enquiry does not reserve a place. Confirm the fee, class schedule, cancellation and refund terms with Kirti in writing before payment. Payments take place on the payment provider’s site. We never ask for your card details, UPI PIN or OTP.',
          ],
        },
        {
          title: 'Fitness information',
          paragraphs: [
            'Exercises and nutrition tips are general education. Results vary. Stop if you feel pain or dizziness and seek medical guidance when appropriate.',
          ],
        },
      ],
    },
    stories: {
      eyebrow: 'Member stories',
      heading: 'Our community',
      sub: 'We only share experiences with permission. In the meantime, get to know Kirti’s approach.',
    },
  },
  hi: {
    brand: 'Parag Prakriti Care',
    skip: 'मुख्य सामग्री पर जाएं',
    langCode: 'हिं',
    langLabel: 'भाषा',
    menuLabel: 'मेनू',
    closeLabel: 'बंद करें',
    nav: {
      home: 'होम',
      programs: 'प्रोग्राम',
      live: 'लाइव क्लास',
      about: 'कीर्ति के बारे में',
      hub: 'फिटनेस हब',
      contact: 'संपर्क',
    },
    joinBtn: 'क्लास से जुड़ें',
    whatsappBtn: 'व्हाट्सऐप पर बात करें',
    footer: {
      contact: 'संपर्क',
      instagram: 'Instagram',
      facebook: 'Facebook',
      copyright: '© 2026 Parag Prakriti Care',
      privacy: 'गोपनीयता और नियम',
      admin: 'कोच डैशबोर्ड',
    },
    hero: {
      alt: 'घर पर योग मैट पर कीर्ति राजपूत',
      eyebrow: 'ऑनलाइन फिटनेस कोचिंग',
      titleTop: 'फिटनेस की शुरुआत',
      titleEm: 'घर से।',
      body:
        'कीर्ति राजपूत के साथ घर पर लाइव वर्कआउट, आसान भारतीय खानपान और रोज़ाना सहयोग से अपने फिटनेस लक्ष्य की ओर बढ़ें।',
      primaryCta: 'प्रोग्राम देखें',
      autograph: 'Kirti Rajput',
    },
    benefits: [
      { icon: 'video', title: 'लाइव ऑनलाइन क्लास', sub: 'कीर्ति के साथ वर्कआउट' },
      { icon: 'dumbbell', title: 'घर पर व्यायाम', sub: 'जिम की ज़रूरत नहीं' },
      { icon: 'salad', title: 'भारतीय खानपान', sub: 'रोज़ का घर का खाना' },
      { icon: 'handshake', title: 'रोज़ाना सहयोग', sub: 'साथ मिलकर आगे बढ़ें' },
    ],
    programsSection: {
      eyebrow: 'हमारे प्रोग्राम',
      heading: 'अपने लिए चुनें',
      viewAll: 'सभी प्रोग्राम',
      details: 'पूरी जानकारी',
      pageEyebrow: 'ऑनलाइन कोचिंग',
      pageHeading: 'हमारे प्रोग्राम',
      pageSub: 'अपनी पसंद चुनें और कीर्ति से पूरी जानकारी लें।',
      compareHeading: 'आपके लिए कौन सा प्रोग्राम सही है?',
      enquireBtn: 'जानकारी लें · शुल्क पूछें',
    },
    coach: {
      eyebrow: 'अपनी कोच से मिलें',
      homeHeading: 'नमस्ते, मैं कीर्ति राजपूत हूँ।',
      pageHeading: 'कीर्ति राजपूत',
      alt: 'कीर्ति राजपूत',
      p1: 'मेरे फिटनेस सफ़र की शुरुआत घर पर बदलाव लाने से हुई। आज मैं महिलाओं और पुरुषों को उनके समय, जगह और रोज़ के खाने के हिसाब से रूटीन बनाने में मदद करती हूँ।',
      p2: 'शुरुआत दीवार के सहारे दो एक्सरसाइज़ या दोपहर की थाली में छोटे बदलाव से कर सकते हैं। हम साथ मिलकर ऐसा रूटीन ढूँढेंगे जिसे आप व्यस्त दिनों में भी निभा सकें।',
      moreLink: 'कीर्ति को जानें',
      workBtn: 'मेरे साथ जुड़ें',
    },
    live: {
      eyebrow: 'लाइव क्लास',
      homeHeading: 'घर पर क्लास करें',
      pageHeading: 'कीर्ति के साथ लाइव वर्कआउट',
      body: 'थोड़ी जगह बनाएं, पानी पास रखें और फोन या लैपटॉप से जुड़ें। कीर्ति के साथ अभ्यास करें और ज़रूरत हो तो आसान विकल्प पूछें।',
      steps: [
        'अपना पसंदीदा समय बताएँ।',
        'व्हाट्सऐप पर बैच और शुल्क की पुष्टि करें।',
        'नामांकन के बाद क्लास का लिंक पाएं।',
      ],
      homeBtn: 'क्लास देखें',
      pageBtn: 'क्लास से जुड़ें',
      scheduleHeading: 'आने वाले बैच',
      scheduleBody:
        'अगले बैच के लिए कीर्ति को भारतीय समय के अनुसार अपनी पसंद का वक्त बताएँ।',
    },
    hub: {
      eyebrow: 'फिटनेस हब',
      heading: 'कीर्ति से सीखें',
      explore: 'सभी देखें',
      pageEyebrow: 'निःशुल्क सामग्री',
      pageHeading: 'फिटनेस हब',
      pageSub: 'कीर्ति की हिंदी और हिंग्लिश रील देखें या छोटा लेख पढ़ें।',
      filters: [
        { id: 'all', label: 'सभी' },
        { id: 'workouts', label: 'वर्कआउट' },
        { id: 'nutrition', label: 'पोषण' },
        { id: 'mindset', label: 'सोच' },
        { id: 'articles', label: 'लेख' },
      ],
    },
    faqs: {
      eyebrow: 'सवाल और जवाब',
      heading: 'अक्सर पूछे जाने वाले सवाल',
      askLink: 'कीर्ति से पूछें',
      items: [
        {
          q: 'क्या मैं पहली बार जुड़ सकता हूँ?',
          a: 'हाँ। कीर्ति को अपना अनुभव बताएँ और नए व्यायाम का सरल विकल्प पूछें।',
        },
        {
          q: 'किन चीज़ों की ज़रूरत होगी?',
          a: 'कई व्यायाम में शरीर का वज़न और दीवार ही काफ़ी हैं। सुरक्षित जगह बनाएं और मैट या कुर्सी के लिए कीर्ति से पूछें।',
        },
        {
          q: 'क्या मैं घर का भारतीय खाना खा सकता हूँ?',
          a: 'हाँ। रोटी, चावल, दाल और सब्ज़ी के साथ सलाह मिलती है। किसी बीमारी के लिए डॉक्टर से बात करें।',
        },
        {
          q: 'क्लास और भुगतान की पुष्टि कैसे होगी?',
          a: 'अपना समय भेजें। भुगतान से पहले कीर्ति क्लास, शुल्क और रद्द करने की शर्तें बताएँगी। केवल उनके द्वारा पुष्टि किए गए लिंक से भुगतान करें।',
        },
        {
          q: 'अगर मेरी क्लास छूट जाए तो?',
          a: 'कीर्ति को बैच और तारीख भेजें। जुड़ने से पहले छूटी हुई क्लास के विकल्प पूछें।',
        },
      ],
    },
    contact: {
      heading: 'संपर्क करें',
      sub: 'क्लास के समय, कोचिंग या शुल्क के बारे में कीर्ति से पूछें।',
      formHeading: 'कीर्ति से बात करें',
    },
    form: {
      eyebrow: 'पराग प्रकृति केयर',
      modalTitle: 'क्लास से जुड़ें',
      sub: 'अपनी पसंद चुनें। जुड़ने से पहले कीर्ति समय और शुल्क की पुष्टि करेंगी।',
      interestLabel: 'मेरी रुचि है',
      interestPlaceholder: 'प्रोग्राम चुनें',
      interests: [
        { value: 'live', label: 'लाइव क्लास' },
        { value: 'workout', label: 'घर पर वर्कआउट' },
        { value: 'meals', label: 'खानपान की सलाह' },
        { value: 'coaching', label: 'ऑनलाइन कोचिंग' },
        { value: 'general', label: 'चुनने में मदद करें' },
      ],
      nameLabel: 'नाम',
      namePlaceholder: 'पूरा नाम',
      nameTitle: 'कम से कम दो अक्षर लिखें',
      phoneLabel: 'मोबाइल नंबर',
      phonePlaceholder: '+91 98765 43210',
      phoneTitle: '10 अंक का भारतीय मोबाइल नंबर डालें',
      timeLabel: 'पसंदीदा समय (भारतीय समय)',
      times: [
        { value: 'Flexible', label: 'कोई भी समय' },
        { value: 'Morning', label: 'सुबह' },
        { value: 'Afternoon', label: 'दोपहर' },
        { value: 'Evening', label: 'शाम' },
      ],
      noteLabel: 'संदेश (वैकल्पिक)',
      notePlaceholder: 'क्लास या प्रोग्राम के बारे में पूछें',
      consentPrefix: 'मैं इस अनुरोध के बारे में संपर्क की अनुमति देता/देती हूँ। ',
      privacyLink: 'गोपनीयता नीति',
      submit: 'अनुरोध भेजें',
      successTitle: 'अनुरोध मिल गया',
      successBody:
        'कीर्ति अब आपसे संपर्क कर सकती हैं। भुगतान से पहले पुष्टि लें।',
      failTitle: 'व्हाट्सऐप पर आगे बढ़ें',
      failBody:
        'हम अनुरोध की पुष्टि नहीं कर पाए। कीर्ति को सीधे संदेश भेजें।',
      openWa: 'व्हाट्सऐप खोलें',
      newEnquiry: 'नई पूछताछ',
    },
    privacy: {
      heading: 'गोपनीयता और नियम',
      sections: [
        {
          title: 'संपर्क अनुरोध',
          paragraphs: [
            'पराग प्रकृति केयर आपके नाम, फोन, समय, प्रोग्राम और संदेश का उपयोग आपके सवाल और नामांकन के लिए करती है। मेडिकल या वित्तीय जानकारी न लिखें। ऑनलाइन फ़ॉर्म का डेटा इस साइट के निजी डेटाबेस में रखा जाता है। व्हाट्सऐप संदेश भेजने पर ही जाता है।',
            'पूछताछ, क्लास और भुगतान के लिए आवश्यक अवधि तक जानकारी रखी जाती है। जानकारी देखने, बदलने या हटाने के लिए कीर्ति को व्हाट्सऐप करें। भाषा का चुनाव ब्राउज़र में रहता है। बाहरी लिंक पर संबंधित सेवा की नीतियाँ लागू हैं।',
          ],
        },
        {
          title: 'क्लास और भुगतान',
          paragraphs: [
            'पूछताछ से सीट बुक नहीं होती। भुगतान से पहले शुल्क, समय और रद्द करने एवं रिफ़ंड की शर्तें लिखित में लें। भुगतान बाहरी साइट पर होता है। हम कार्ड नंबर, पिन या ओटीपी नहीं माँगते।',
          ],
        },
        {
          title: 'स्वास्थ्य जानकारी',
          paragraphs: [
            'व्यायाम और पोषण के सुझाव सामान्य जानकारी हैं। परिणाम अलग हो सकते हैं। दर्द या चक्कर आए तो रुकें और ज़रूरत पर डॉक्टर की सलाह लें।',
          ],
        },
      ],
    },
    stories: {
      eyebrow: 'सदस्यों की कहानियाँ',
      heading: 'हमारा समुदाय',
      sub: 'हम अनुमति से ही कहानियाँ साझा करते हैं। अभी कीर्ति के बारे में जानें।',
    },
  },
};

export function buildEnquiryWhatsAppMessage({ lang, name, interest, time, note }) {
  const cleanName = name.trim();
  const cleanNote = note.trim();
  if (lang === 'hi') {
    const programMap = {
      live: 'लाइव क्लास',
      workout: 'घर पर वर्कआउट',
      meals: 'खानपान की सलाह',
      coaching: 'ऑनलाइन कोचिंग',
      general: 'ऑनलाइन क्लास',
    };
    const timeMap = {
      Flexible: 'कोई भी समय',
      Morning: 'सुबह',
      Afternoon: 'दोपहर',
      Evening: 'शाम',
    };
    const title = programMap[interest] || 'ऑनलाइन क्लास';
    const slot = timeMap[time] || '';
    return [`नमस्ते कीर्ति! मेरा नाम ${cleanName} है। ${title} का शुल्क और समय बताएँ।`, slot, cleanNote]
      .filter(Boolean)
      .join(' ');
  }
  const programMap = {
    live: 'Live classes',
    workout: 'Home workouts',
    meals: 'Nutrition guidance',
    coaching: 'Online coaching',
    general: 'General enquiry',
  };
  const label = programMap[interest] || 'General enquiry';
  return [
    `Hi Kirti! I’m ${cleanName}. I’d like to know more about ${label}. Please share the fees and next available timings.`,
    time,
    cleanNote,
  ]
    .filter(Boolean)
    .join(' ');
}
