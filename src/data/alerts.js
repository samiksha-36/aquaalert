// ── Mock alert history for Dispatch Center ──

export const ALERT_HISTORY = [
  {
    id: 'ALT001',
    time: '06:14 AM',
    date: '07 Jun 2026',
    district: 'Gurdaspur',
    state: 'Punjab',
    riskType: 'Flood',
    riskLevel: 'CRITICAL',
    sentTo: 'Gram Panchayat',
    channel: 'WhatsApp',
    status: 'Delivered',
  },
  {
    id: 'ALT002',
    time: '06:15 AM',
    date: '07 Jun 2026',
    district: 'Gurdaspur',
    state: 'Punjab',
    riskType: 'Flood',
    riskLevel: 'CRITICAL',
    sentTo: 'SHG Leader',
    channel: 'WhatsApp',
    status: 'Delivered',
  },
  {
    id: 'ALT003',
    time: '06:17 AM',
    date: '07 Jun 2026',
    district: 'Gurdaspur',
    state: 'Punjab',
    riskType: 'Flood',
    riskLevel: 'CRITICAL',
    sentTo: 'ASHA Worker',
    channel: 'SMS',
    status: 'Delivered',
  },
  {
    id: 'ALT004',
    time: '07:02 AM',
    date: '07 Jun 2026',
    district: 'Jalandhar',
    state: 'Punjab',
    riskType: 'Flood',
    riskLevel: 'HIGH',
    sentTo: 'District Collector',
    channel: 'WhatsApp',
    status: 'Delivered',
  },
  {
    id: 'ALT005',
    time: '07:45 AM',
    date: '07 Jun 2026',
    district: 'Ferozepur',
    state: 'Punjab',
    riskType: 'Flood',
    riskLevel: 'HIGH',
    sentTo: 'Gram Panchayat',
    channel: 'SMS',
    status: 'Delivered',
  },
  {
    id: 'ALT006',
    time: '08:30 AM',
    date: '07 Jun 2026',
    district: 'Barmer',
    state: 'Rajasthan',
    riskType: 'Drought',
    riskLevel: 'CRITICAL',
    sentTo: 'SHG Leader',
    channel: 'WhatsApp',
    status: 'Delivered',
  },
  {
    id: 'ALT007',
    time: '08:31 AM',
    date: '07 Jun 2026',
    district: 'Barmer',
    state: 'Rajasthan',
    riskType: 'Groundwater',
    riskLevel: 'CRITICAL',
    sentTo: 'ASHA Worker',
    channel: 'SMS',
    status: 'Pending',
  },
  {
    id: 'ALT008',
    time: '09:10 AM',
    date: '07 Jun 2026',
    district: 'Jaipur',
    state: 'Rajasthan',
    riskType: 'Drought',
    riskLevel: 'HIGH',
    sentTo: 'Gram Panchayat',
    channel: 'WhatsApp',
    status: 'Pending',
  },
]

// ── Mock alert templates per crisis type + language ──

export const ALERT_TEMPLATES = {
  Flood: {
    English: {
      short: (district) =>
        `⚠️ AquaAlert: High flood risk detected in ${district}. Heavy rainfall and rising river levels observed.`,
      detailed: (district) =>
        `⚠️ FLOOD ALERT — ${district}\n\nAquaAlert has detected critical flood risk based on:\n• Rainfall: Significantly above average\n• River Level: Approaching danger mark\n• Soil Saturation: >85%\n\nImmediate Actions Required:\n1. Alert all residents in low-lying areas\n2. Prepare evacuation routes\n3. Coordinate with ASHA workers and SHG leaders\n4. Avoid crossing flooded roads\n5. Move livestock and valuables to higher ground\n\nNext update in 2 hours. Stay safe.\n— AquaAlert System`,
      actions: [
        'Evacuate low-lying areas immediately',
        'Avoid crossing flooded roads or bridges',
        'Move livestock and valuables to higher ground',
        'Contact local Gram Panchayat for support',
        'Monitor AquaAlert for next update in 2 hours',
      ],
    },
    Hindi: {
      short: (district) =>
        `⚠️ AquaAlert: ${district} में बाढ़ का गंभीर खतरा। भारी बारिश और नदी का जलस्तर बढ़ रहा है।`,
      detailed: (district) =>
        `⚠️ बाढ़ चेतावनी — ${district}\n\nAquaAlert ने निम्न आधार पर गंभीर बाढ़ जोखिम का पता लगाया है:\n• वर्षा: औसत से काफी अधिक\n• नदी स्तर: खतरे की सीमा के करीब\n• मिट्टी संतृप्ति: 85% से अधिक\n\nतत्काल कार्रवाई आवश्यक:\n1. नीचे इलाकों के सभी निवासियों को सतर्क करें\n2. निकासी मार्ग तैयार रखें\n3. ASHA कार्यकर्ताओं और SHG नेताओं से समन्वय करें\n4. बाढ़ग्रस्त सड़कों पर न जाएं\n5. पशुधन और कीमती सामान ऊंची जगह ले जाएं\n\nअगला अपडेट 2 घंटे में। सुरक्षित रहें।\n— AquaAlert System`,
      actions: [
        'निचले इलाकों को तुरंत खाली करें',
        'बाढ़ वाली सड़कों या पुलों को पार न करें',
        'पशुधन और कीमती सामान ऊंची जगह ले जाएं',
        'सहायता के लिए स्थानीय ग्राम पंचायत से संपर्क करें',
        'अगले 2 घंटों में AquaAlert अपडेट देखें',
      ],
    },
    Punjabi: {
      short: (district) =>
        `⚠️ AquaAlert: ${district} ਵਿੱਚ ਹੜ੍ਹ ਦਾ ਗੰਭੀਰ ਖ਼ਤਰਾ। ਭਾਰੀ ਮੀਂਹ ਅਤੇ ਦਰਿਆ ਦਾ ਪੱਧਰ ਵੱਧ ਰਿਹਾ ਹੈ।`,
      detailed: (district) =>
        `⚠️ ਹੜ੍ਹ ਚੇਤਾਵਨੀ — ${district}\n\nAquaAlert ਨੇ ਗੰਭੀਰ ਹੜ੍ਹ ਖ਼ਤਰੇ ਦਾ ਪਤਾ ਲਗਾਇਆ ਹੈ:\n• ਵਰਖਾ: ਔਸਤ ਤੋਂ ਬਹੁਤ ਜ਼ਿਆਦਾ\n• ਦਰਿਆ ਦਾ ਪੱਧਰ: ਖ਼ਤਰੇ ਦੀ ਸੀਮਾ ਦੇ ਨੇੜੇ\n\nਤੁਰੰਤ ਕਾਰਵਾਈ:\n1. ਨੀਵੇਂ ਖੇਤਰਾਂ ਦੇ ਲੋਕਾਂ ਨੂੰ ਸੁਚੇਤ ਕਰੋ\n2. ਨਿਕਾਸੀ ਰਸਤੇ ਤਿਆਰ ਰੱਖੋ\n3. SHG ਆਗੂਆਂ ਨਾਲ ਤਾਲਮੇਲ ਕਰੋ\n\n— AquaAlert System`,
      actions: [
        'ਨੀਵੇਂ ਖੇਤਰਾਂ ਨੂੰ ਤੁਰੰਤ ਖਾਲੀ ਕਰੋ',
        'ਹੜ੍ਹ ਵਾਲੀਆਂ ਸੜਕਾਂ ਤੋਂ ਬਚੋ',
        'ਪਸ਼ੂ ਅਤੇ ਕੀਮਤੀ ਸਮਾਨ ਉੱਚੀ ਥਾਂ ਤੇ ਲੈ ਜਾਓ',
        'ਗ੍ਰਾਮ ਪੰਚਾਇਤ ਨਾਲ ਸੰਪਰਕ ਕਰੋ',
      ],
    },
    Rajasthani: {
      short: (district) =>
        `⚠️ AquaAlert: ${district} में बाढ़ रो खतरो। भारी बरसात अर नदी रो पाणी बढ़ रयो है।`,
      detailed: (district) =>
        `⚠️ बाढ़ चेतावणी — ${district}\n\nAquaAlert ने गंभीर बाढ़ खतरे री पिछाण करी है:\n• बरसात: औसत सूं घणी ज्यादा\n• नदी रो स्तर: खतरे री सीमा कने\n\nतुरंत काम करो:\n1. नीचाणा इलाकां रा लोगां नै सावधान करो\n2. निकासी रा रस्ता तैयार राखो\n3. SHG आगेवानां सूं मेल करो\n\n— AquaAlert System`,
      actions: [
        'नीचाणा इलाकां नै तुरंत खाली करो',
        'बाढ़ वाली सड़कां सूं बचो',
        'पशु अर कीमती सामान ऊंची जागा लेय जाओ',
        'ग्राम पंचायत सूं संपर्क करो',
      ],
    },
  },
  Drought: {
    English: {
      short: (district) =>
        `🌵 AquaAlert: Severe drought risk in ${district}. Critically low rainfall and soil moisture detected.`,
      detailed: (district) =>
        `🌵 DROUGHT ALERT — ${district}\n\nAquaAlert has detected severe drought conditions:\n• Rainfall: Far below seasonal average\n• Soil Moisture: Critically low\n• Groundwater: Declining rapidly\n\nRecommended Actions:\n1. Activate water rationing in all villages\n2. Prioritize drinking water supply\n3. Inform farmers to avoid water-intensive crops\n4. Contact PHED for emergency water tankers\n5. SHG leaders to conduct community water audit\n\n— AquaAlert System`,
      actions: [
        'Activate water rationing immediately',
        'Prioritize drinking water over irrigation',
        'Avoid water-intensive crops this season',
        'Request emergency water tankers from PHED',
        'Conduct community water audit via SHG',
      ],
    },
    Hindi: {
      short: (district) =>
        `🌵 AquaAlert: ${district} में गंभीर सूखे का खतरा। वर्षा और मिट्टी की नमी बेहद कम।`,
      detailed: (district) =>
        `🌵 सूखा चेतावनी — ${district}\n\nAquaAlert ने गंभीर सूखे की स्थिति का पता लगाया:\n• वर्षा: मौसमी औसत से काफी कम\n• मिट्टी की नमी: बेहद कम\n• भूजल: तेजी से घट रहा है\n\nअनुशंसित कार्रवाई:\n1. सभी गांवों में जल राशनिंग लागू करें\n2. पेयजल आपूर्ति को प्राथमिकता दें\n3. किसानों को सलाह दें कि पानी की अधिक खपत वाली फसलें न लगाएं\n\n— AquaAlert System`,
      actions: [
        'तुरंत जल राशनिंग लागू करें',
        'सिंचाई से ज्यादा पेयजल को प्राथमिकता दें',
        'इस सीजन में पानी की अधिक खपत वाली फसलें न लगाएं',
        'PHED से आपातकालीन पानी के टैंकर मांगें',
      ],
    },
    Punjabi: {
      short: (district) =>
        `🌵 AquaAlert: ${district} ਵਿੱਚ ਗੰਭੀਰ ਸੋਕੇ ਦਾ ਖ਼ਤਰਾ। ਮੀਂਹ ਅਤੇ ਮਿੱਟੀ ਦੀ ਨਮੀ ਬਹੁਤ ਘੱਟ।`,
      detailed: (district) =>
        `🌵 ਸੋਕਾ ਚੇਤਾਵਨੀ — ${district}\n\nAquaAlert ਨੇ ਗੰਭੀਰ ਸੋਕੇ ਦੀਆਂ ਹਾਲਤਾਂ ਦਾ ਪਤਾ ਲਗਾਇਆ:\n• ਵਰਖਾ: ਮੌਸਮੀ ਔਸਤ ਤੋਂ ਬਹੁਤ ਘੱਟ\n• ਧਰਤੀ ਹੇਠਲਾ ਪਾਣੀ: ਤੇਜ਼ੀ ਨਾਲ ਘੱਟ ਰਿਹਾ\n\n— AquaAlert System`,
      actions: [
        'ਤੁਰੰਤ ਪਾਣੀ ਦੀ ਰਾਸ਼ਨਿੰਗ ਲਾਗੂ ਕਰੋ',
        'ਪੀਣ ਵਾਲੇ ਪਾਣੀ ਨੂੰ ਪਹਿਲ ਦਿਓ',
        'PHED ਤੋਂ ਐਮਰਜੈਂਸੀ ਪਾਣੀ ਟੈਂਕਰ ਮੰਗੋ',
      ],
    },
    Rajasthani: {
      short: (district) =>
        `🌵 AquaAlert: ${district} में घणो सूको पड़ रयो है। बरसात अर मिट्टी री नमी बेहद कम है।`,
      detailed: (district) =>
        `🌵 सूको चेतावणी — ${district}\n\nAquaAlert ने गंभीर सूके री पिछाण करी:\n• बरसात: मौसमी औसत सूं घणी कम\n• भूजल: तेजी सूं घट रयो है\n\nकाम करो:\n1. सगळा गांवां में पाणी री राशनिंग करो\n2. पीवणा रे पाणी नै पैली राखो\n\n— AquaAlert System`,
      actions: [
        'तुरंत पाणी री राशनिंग करो',
        'पीवणा रे पाणी नै पैली राखो',
        'PHED सूं आपातकालीन पाणी रा टैंकर मांगो',
      ],
    },
  },
  Groundwater: {
    English: {
      short: (district) =>
        `💧 AquaAlert: Critical groundwater stress in ${district}. Water table declining far below historical levels.`,
      detailed: (district) =>
        `💧 GROUNDWATER STRESS ALERT — ${district}\n\nAquaAlert has detected critical groundwater depletion:\n• Current Depth: Far exceeding historical average\n• Trend: Consistent decline over past 3 seasons\n• Risk: Potential dry wells and hand pumps by next quarter\n\nRecommended Actions:\n1. Halt non-essential groundwater extraction\n2. Promote rainwater harvesting immediately\n3. Conduct well-depth survey in all villages\n4. Engage SHG leaders for community water conservation\n5. Report to District Water Conservation Officer\n\n— AquaAlert System`,
      actions: [
        'Halt non-essential groundwater extraction',
        'Start rainwater harvesting urgently',
        'Conduct well-depth survey across villages',
        'Engage SHG for community water conservation',
        'Report to District Water Conservation Officer',
      ],
    },
    Hindi: {
      short: (district) =>
        `💧 AquaAlert: ${district} में भूजल की गंभीर कमी। जलस्तर ऐतिहासिक औसत से काफी नीचे।`,
      detailed: (district) =>
        `💧 भूजल तनाव चेतावनी — ${district}\n\nAquaAlert ने गंभीर भूजल ह्रास का पता लगाया:\n• वर्तमान गहराई: ऐतिहासिक औसत से बहुत अधिक\n• प्रवृत्ति: पिछले 3 सीजन से लगातार गिरावट\n\nअनुशंसित कार्रवाई:\n1. गैर-जरूरी भूजल निष्कर्षण बंद करें\n2. वर्षा जल संचयन को बढ़ावा दें\n3. सभी गांवों में कुएं की गहराई सर्वेक्षण करें\n\n— AquaAlert System`,
      actions: [
        'गैर-जरूरी भूजल निष्कर्षण बंद करें',
        'तुरंत वर्षा जल संचयन शुरू करें',
        'सभी गांवों में कुएं की गहराई सर्वेक्षण करें',
        'जल संरक्षण अधिकारी को रिपोर्ट करें',
      ],
    },
    Punjabi: {
      short: (district) =>
        `💧 AquaAlert: ${district} ਵਿੱਚ ਧਰਤੀ ਹੇਠਲੇ ਪਾਣੀ ਦੀ ਗੰਭੀਰ ਕਮੀ।`,
      detailed: (district) =>
        `💧 ਧਰਤੀ ਹੇਠਲਾ ਪਾਣੀ ਚੇਤਾਵਨੀ — ${district}\n\nAquaAlert ਨੇ ਗੰਭੀਰ ਭੂਜਲ ਘਾਟੇ ਦਾ ਪਤਾ ਲਗਾਇਆ:\n• ਮੌਜੂਦਾ ਡੂੰਘਾਈ: ਇਤਿਹਾਸਕ ਔਸਤ ਤੋਂ ਬਹੁਤ ਵੱਧ\n\n— AquaAlert System`,
      actions: [
        'ਗੈਰ-ਜ਼ਰੂਰੀ ਭੂਜਲ ਕੱਢਣਾ ਬੰਦ ਕਰੋ',
        'ਮੀਂਹ ਦੇ ਪਾਣੀ ਦੀ ਸੰਭਾਲ ਸ਼ੁਰੂ ਕਰੋ',
      ],
    },
    Rajasthani: {
      short: (district) =>
        `💧 AquaAlert: ${district} में भूजल री गंभीर कमी। पाणी रो स्तर घणो नीचे चलो गयो।`,
      detailed: (district) =>
        `💧 भूजल चेतावणी — ${district}\n\nAquaAlert ने गंभीर भूजल घटाव री पिछाण करी:\n• मौजूदा गहराई: औसत सूं घणी ज्यादा\n\nकाम करो:\n1. गैर-जरूरी भूजल काढ़णो बंद करो\n2. बरसाती पाणी नै रोको\n\n— AquaAlert System`,
      actions: [
        'गैर-जरूरी भूजल काढ़णो बंद करो',
        'बरसाती पाणी नै रोको',
        'जल संरक्षण अधिकारी नै रिपोर्ट करो',
      ],
    },
  },
}