/* ayush-1.pack.js — NABH AYUSH hospital accreditation, 1st Edition.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 * Effective 1 August 2026, one book for all six AYUSH disciplines. It replaced
 * the system-wise standards — Ayurveda 2nd Edition 2016, Homoeopathy 2nd
 * Edition July 2016, Unani and Siddha 1st Edition 2009, Yoga and Naturopathy
 * 2nd Edition 2017 — on 31 July 2026.
 */
(function (root) {
  var PACK = {
 "id": "ayush-1",
 "name": "NABH AYUSH — Hospitals, 1st Edition",
 "short": "AYUSH",
 "standard": "NABH Accreditation Standards for AYUSH Hospitals, 1st Edition, effective 1 August 2026",
 "effective": "1 August 2026",
 "note": "One standard, uniformly applicable across Ayurveda, Yoga and Naturopathy, Unani, Siddha, Homoeopathy and Sowa-Rigpa. It replaces the system-wise standards retired on 31 July 2026. Requirement summaries are written in our own words; purchase the guidebook for the notified text.",
 "categories": [
  "Manual",
  "Policy",
  "SOP",
  "Form",
  "Register",
  "Checklist",
  "Committee Record",
  "HR File",
  "Audit Tool",
  "Statutory Licence"
 ],
 "templates": [
  {
   "id": "ay-scope",
   "code": "AAC-01",
   "title": "Policy — Scope of AYUSH Services and Admission",
   "category": "Policy",
   "chapter": "AAC",
   "summary": "Which AYUSH services the hospital offers, to whom, and who may be admitted.",
   "elements": [
    "AAC.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Disciplines practised",
     "text_hi": "1. अभ्यास की जाने वाली पद्धतियाँ"
    },
    {
     "type": "table",
     "cols": [
      "Discipline",
      "Services",
      "Therapist in charge",
      "Hours"
     ],
     "rows": [
      [
       "Ayurveda",
       "",
       "",
       ""
      ],
      [
       "Homoeopathy",
       "",
       "",
       ""
      ],
      [
       "Yoga and Naturopathy",
       "",
       "",
       ""
      ],
      [
       "Unani",
       "",
       "",
       ""
      ],
      [
       "Siddha",
       "",
       "",
       ""
      ],
      [
       "Sowa-Rigpa",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Admission criteria",
     "text_hi": "2. प्रवेश के मानदंड"
    },
    {
     "type": "list",
     "items": [
      "Patients whose condition falls within the defined AYUSH scope are admitted.",
      "Patients needing care outside the scope receive first aid and are referred.",
      "Admission is decided by a registered AYUSH practitioner and the reason is recorded."
     ],
     "exemplar": true,
     "items_hi": [
      "जिन मरीजों की स्थिति परिभाषित AYUSH दायरे में आती है, उन्हें भर्ती किया जाता है।",
      "दायरे से बाहर देखभाल की आवश्यकता वाले मरीजों को प्राथमिक उपचार दिया जाता है और उन्हें रेफर किया जाता है।",
      "प्रवेश का निर्णय एक पंजीकृत AYUSH प्रैक्टिशनर द्वारा लिया जाता है और इसका कारण दर्ज किया जाता है।"
     ]
    },
    {
     "type": "h2",
     "text": "3. Display",
     "text_hi": "3. प्रदर्शन"
    },
    {
     "type": "p",
     "text": "The scope of services, including which therapies are offered, is displayed at registration and on the website.",
     "exemplar": true,
     "text_hi": "सेवाओं का दायरा, जिसमें दी जाने वाली थेरेपी शामिल हैं, पंजीकरण के समय और वेबसाइट पर प्रदर्शित किया जाता है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: displayed scope, admission register with reasons, referral forms for out-of-scope patients.",
     "text_hi": "साक्ष्य: प्रदर्शित दायरा, कारणों के साथ प्रवेश रजिस्टर, दायरे से बाहर के मरीजों के लिए रेफरल फॉर्म।"
    }
   ]
  },
  {
   "id": "ay-assessment",
   "code": "AAC-02",
   "title": "SOP — Initial Assessment in an AYUSH Setting",
   "category": "SOP",
   "chapter": "AAC",
   "summary": "The AYUSH assessment, its time frame, and what must be recorded.",
   "elements": [
    "AAC.3",
    "AAC.4"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Time frames",
     "text_hi": "1. समय सीमा"
    },
    {
     "type": "table",
     "cols": [
      "Setting",
      "Assessment within",
      "Re-assessment"
     ],
     "rows": [
      [
       "Out-patient",
       "",
       ""
      ],
      [
       "In-patient",
       "",
       ""
      ],
      [
       "Day care therapy",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Content",
     "text_hi": "2. सामग्री"
    },
    {
     "type": "list",
     "items": [
      "Presenting complaint with chronology.",
      "AYUSH assessment appropriate to the discipline: constitution and current imbalance, or the equivalent in that system.",
      "Physical examination with vitals.",
      "Risk screening: falls, pressure ulcer, infection.",
      "Diet, sleep, bowel, occupation and habits.",
      "Suitability for the therapies proposed, and contraindications."
     ],
     "exemplar": true,
     "items_hi": [
      "क्रम के साथ वर्तमान शिकायत।",
      "पद्धति के अनुसार AYUSH मूल्यांकन: संविधान और वर्तमान असंतुलन, या उस प्रणाली में इसके समकक्ष।",
      "वाइटल्स के साथ शारीरिक परीक्षण।",
      "जोखिम की जांच: गिरना, प्रेशर अल्सर, संक्रमण।",
      "आहार, नींद, मल त्याग, व्यवसाय और आदतें।",
      "प्रस्तावित थेरेपी के लिए उपयुक्तता, और निषेध।"
     ]
    },
    {
     "type": "h2",
     "text": "3. Recorded by",
     "text_hi": "3. दर्ज करने वाला"
    },
    {
     "type": "p",
     "text": "A registered AYUSH practitioner of the relevant discipline, supported by nursing assessment on arrival.",
     "exemplar": true,
     "text_hi": "संबंधित पद्धति का एक पंजीकृत AYUSH प्रैक्टिशनर, जिसे आगमन पर नर्सिंग मूल्यांकन का समर्थन प्राप्त हो।"
    },
    {
     "type": "evidence",
     "text": "Evidence: records showing the AYUSH assessment completed within the stated time, with contraindications considered.",
     "text_hi": "साक्ष्य: रिकॉर्ड जो बताए गए समय के भीतर पूरा किया गया AYUSH मूल्यांकन दिखाते हैं, जिसमें निषेधों पर विचार किया गया है।"
    }
   ]
  },
  {
   "id": "ay-referral",
   "code": "AAC-03",
   "title": "SOP and Form — Referral and Transfer",
   "category": "SOP",
   "chapter": "AAC",
   "summary": "Referral out, transfer, and the handover.",
   "elements": [
    "AAC.5"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Procedure",
     "text_hi": "1. प्रक्रिया"
    },
    {
     "type": "list",
     "items": [
      "The practitioner decides the patient needs care outside the AYUSH scope.",
      "The receiving facility is contacted and acceptance recorded.",
      "A clinical summary is completed and sent with the patient.",
      "Transfers are accompanied by trained staff."
     ],
     "exemplar": true,
     "items_hi": [
      "प्रैक्टिशनर यह तय करता है कि मरीज को AYUSH दायरे से बाहर देखभाल की आवश्यकता है।",
      "प्राप्त करने वाली सुविधा से संपर्क किया जाता है और स्वीकृति दर्ज की जाती है।",
      "एक क्लिनिकल सारांश पूरा किया जाता है और मरीज के साथ भेजा जाता है।",
      "स्थानांतरण के साथ प्रशिक्षित कर्मचारी होते हैं।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Form",
     "text_hi": "2. फॉर्म"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Patient and hospital number",
       ""
      ],
      [
       "Reason for referral",
       ""
      ],
      [
       "AYUSH diagnosis or assessment",
       ""
      ],
      [
       "Therapies given so far",
       ""
      ],
      [
       "Condition at transfer",
       ""
      ],
      [
       "Receiving facility and acceptance",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: referral register, completed forms, documented acceptance.",
     "text_hi": "साक्ष्य: रेफरल रजिस्टर, पूरे किए गए फॉर्म, प्रलेखित स्वीकृति।"
    }
   ]
  },
  {
   "id": "ay-discharge",
   "code": "AAC-04",
   "title": "SOP and Format — Discharge",
   "category": "SOP",
   "chapter": "AAC",
   "summary": "The discharge process, the summary and the advice the patient leaves with.",
   "elements": [
    "AAC.10"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Process",
     "text_hi": "1. प्रक्रिया"
    },
    {
     "type": "list",
     "items": [
      "Discharge decided by the treating practitioner and recorded.",
      "Summary prepared within the stated time.",
      "Medicines, therapies to continue, diet and follow-up explained and documented."
     ],
     "exemplar": true,
     "items_hi": [
      "इलाज करने वाले प्रैक्टिशनर द्वारा छुट्टी का निर्णय लिया जाता है और दर्ज किया जाता है।",
      "बताए गए समय के भीतर सारांश तैयार किया जाता है।",
      "दवाएं, जारी रखने वाली थेरेपी, आहार और फॉलो-अप को समझाया और दर्ज किया जाता है।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Summary",
     "text_hi": "2. सारांश"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Diagnosis and AYUSH assessment",
       ""
      ],
      [
       "Therapies given",
       ""
      ],
      [
       "Condition at discharge",
       ""
      ],
      [
       "Medicines with dose and duration",
       ""
      ],
      [
       "Diet and lifestyle advice",
       ""
      ],
      [
       "Follow-up date and warning signs",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: discharge summaries complete and signed, patient able to state follow-up and diet advice.",
     "text_hi": "साक्ष्य: छुट्टी के सारांश पूर्ण और हस्ताक्षरित, मरीज फॉलो-अप और आहार सलाह बताने में सक्षम।"
    }
   ]
  },
  {
   "id": "ay-uniform-care",
   "code": "COP-01",
   "title": "Policy — Uniform Care and AYUSH Protocols",
   "category": "Policy",
   "chapter": "COP",
   "summary": "The same standard in every setting, and the written protocols behind it.",
   "elements": [
    "COP.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Policy",
     "text_hi": "1. नीति"
    },
    {
     "type": "p",
     "text": "Care follows written protocols and is delivered to the same standard in out-patient, in-patient, day-care and therapy settings.",
     "exemplar": true,
     "text_hi": "देखभाल लिखित प्रोटोकॉल का पालन करती है और आउट-पेशेंट, इन-पेशेंट, डे-केयर और थेरेपी सेटिंग्स में समान मानक पर दी जाती है।"
    },
    {
     "type": "h2",
     "text": "2. Protocols",
     "text_hi": "2. प्रोटोकॉल"
    },
    {
     "type": "table",
     "cols": [
      "Protocol",
      "Discipline",
      "Approved on",
      "Review date",
      "Owner"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Identification",
     "text_hi": "3. पहचान"
    },
    {
     "type": "p",
     "text": "Two identifiers are used before every therapy, every medicine and every sample.",
     "exemplar": true,
     "text_hi": "हर थेरेपी, हर दवा और हर नमूने से पहले दो पहचानकर्ताओं का उपयोग किया जाता है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: protocols available at the point of care, staff able to state the identification rule.",
     "text_hi": "साक्ष्य: देखभाल के समय प्रोटोकॉल उपलब्ध, कर्मचारी पहचान नियम बताने में सक्षम।"
    }
   ]
  },
  {
   "id": "ay-consent",
   "code": "COP-02",
   "title": "Policy and Forms — Consent, Including Therapy Consent",
   "category": "Policy",
   "chapter": "COP",
   "summary": "General consent, and the separate consent a therapy needs.",
   "elements": [
    "COP.5"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. General consent",
     "text_hi": "1. सामान्य सहमति",
     "text_mr": "1. सामान्य संमती",
     "text_gu": "1. સામાન્ય સંમતિ"
    },
    {
     "type": "p",
     "text": "Taken at admission for assessment, routine care and record use, in a language the patient understands.",
     "exemplar": true,
     "text_hi": "मूल्यांकन, नियमित देखभाल और रिकॉर्ड के उपयोग के लिए भर्ती के समय, ऐसी भाषा में ली गई जिसे मरीज समझता हो।",
     "text_mr": "मूल्यांकन, नियमित काळजी आणि नोंदींच्या वापरासाठी दाखल करताना, रुग्णाला समजेल अशा भाषेत घेतलेली.",
     "text_gu": "મૂલ્યાંકન, નિયમિત સંભાળ અને રેકોર્ડના ઉપયોગ માટે દાખલ કરતી વખતે લેવામાં આવે છે, એવી ભાષામાં જે દર્દી સમજતો હોય."
    },
    {
     "type": "h2",
     "text": "2. Therapy consent",
     "text_hi": "2. थेरेपी सहमति",
     "text_mr": "2. उपचार संमती",
     "text_gu": "2. સારવારની સંમતિ"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Patient",
       ""
      ],
      [
       "Therapy proposed",
       ""
      ],
      [
       "Number of sessions planned",
       ""
      ],
      [
       "Expected benefit",
       ""
      ],
      [
       "Known risks and discomfort",
       ""
      ],
      [
       "Alternatives",
       ""
      ],
      [
       "Consent by",
       ""
      ],
      [
       "Signature and date",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Special cases",
     "text_hi": "3. विशेष मामले",
     "text_mr": "3. विशेष प्रकरणे",
     "text_gu": "3. વિશેષ કિસ્સાઓ"
    },
    {
     "type": "list",
     "items": [
      "Guardian consent for minors and for patients unable to consent.",
      "Separate consent where a procedure carries more than minimal risk.",
      "Consent recorded before the first session, not during it."
     ],
     "exemplar": true,
     "items_hi": [
      "नाबालिगों और सहमति देने में असमर्थ मरीजों के लिए अभिभावक की सहमति।",
      "जहां किसी प्रक्रिया में न्यूनतम जोखिम से अधिक जोखिम हो, वहां अलग सहमति।",
      "पहली सत्र से पहले सहमति दर्ज की जाए, सत्र के दौरान नहीं।"
     ],
     "items_mr": [
      "अल्पवयीन आणि संमती देण्यास असमर्थ असलेल्या रुग्णांसाठी पालकांची संमती.",
      "ज्या प्रक्रियेत किमान धोक्यापेक्षा जास्त धोका असतो तिथे स्वतंत्र संमती.",
      "पहिल्या सत्रापूर्वी संमती नोंदवली जाते, सत्रादरम्यान नाही."
     ],
     "items_gu": [
      "સગીરો અને સંમતિ આપવા અસમર્થ દર્દીઓ માટે વાલીની સંમતિ.",
      "જ્યાં કોઈ પ્રક્રિયામાં ન્યૂનતમ જોખમ કરતાં વધુ જોખમ હોય ત્યાં અલગ સંમતિ.",
      "પહેલા સત્ર પહેલાં સંમતિ નોંધવામાં આવે છે, તે દરમિયાન નહીં."
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: therapy consents in the record before the first session, language of explanation noted.",
     "text_hi": "साक्ष्य: पहले सत्र से पहले रिकॉर्ड में थेरेपी सहमति, स्पष्टीकरण की भाषा नोट की गई।"
    }
   ]
  },
  {
   "id": "ay-high-risk",
   "code": "COP-03",
   "title": "SOP — High-risk Patients and Contraindications",
   "category": "SOP",
   "chapter": "COP",
   "summary": "Who is flagged, and which therapies are contraindicated.",
   "elements": [
    "COP.8"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient flags",
     "text_hi": "1. मरीज के फ्लैग"
    },
    {
     "type": "table",
     "cols": [
      "Flag",
      "Care change",
      "Recorded by"
     ],
     "rows": [
      [
       "Falls risk",
       "",
       ""
      ],
      [
       "Cardiac or uncontrolled hypertension",
       "",
       ""
      ],
      [
       "Pregnancy",
       "",
       ""
      ],
      [
       "Bleeding disorder or anticoagulation",
       "",
       ""
      ],
      [
       "Skin integrity",
       "",
       ""
      ],
      [
       "Frailty",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Therapy contraindications",
     "text_hi": "2. थेरेपी निषेध"
    },
    {
     "type": "table",
     "cols": [
      "Therapy",
      "Contraindicated in",
      "Precaution"
     ],
     "rows": [
      [
       "",
       "",
       ""
      ],
      [
       "",
       "",
       ""
      ],
      [
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: risk screening on admission, contraindication list available in each therapy room, records showing it was applied.",
     "text_hi": "साक्ष्य: प्रवेश पर जोखिम की जांच, प्रत्येक थेरेपी रूम में निषेध सूची उपलब्ध, रिकॉर्ड जो दिखाते हैं कि इसे लागू किया गया था।"
    }
   ]
  },
  {
   "id": "ay-resuscitation",
   "code": "COP-04",
   "title": "SOP — Resuscitation and Code Blue",
   "category": "SOP",
   "chapter": "COP",
   "summary": "How a collapse during a therapy is called and handled.",
   "elements": [
    "COP.2"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Procedure",
     "text_hi": "1. प्रक्रिया"
    },
    {
     "type": "list",
     "items": [
      "Any staff member calls code blue and starts basic life support.",
      "Therapy is stopped and the patient made safe.",
      "The team attends within the stated time.",
      "The event is documented, reviewed and debriefed."
     ],
     "exemplar": true,
     "items_hi": [
      "कोई भी कर्मचारी कोड ब्लू कॉल करता है और बुनियादी जीवन रक्षक सहायता शुरू करता है।",
      "थेरेपी रोक दी जाती है और मरीज को सुरक्षित किया जाता है।",
      "टीम बताए गए समय के भीतर उपस्थित होती है।",
      "घटना को प्रलेखित, समीक्षा और डीब्रीफ किया जाता है।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Crash cart",
     "text_hi": "2. क्रैश कार्ट"
    },
    {
     "type": "table",
     "cols": [
      "Item",
      "Present",
      "In date",
      "Checked on",
      "By"
     ],
     "rows": [
      [
       "Defibrillator",
       "",
       "",
       "",
       ""
      ],
      [
       "Airway and suction",
       "",
       "",
       "",
       ""
      ],
      [
       "Emergency drugs",
       "",
       "",
       "",
       ""
      ],
      [
       "Oxygen",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: daily crash cart checklist, code blue register, one debrief recorded.",
     "text_hi": "साक्ष्य: दैनिक क्रैश कार्ट चेकलिस्ट, कोड ब्लू रजिस्टर, एक डीब्रीफ दर्ज।"
    }
   ]
  },
  {
   "id": "ay-therapy-room",
   "code": "COP-05",
   "title": "SOP — Therapy Room Safety and Session Record",
   "category": "SOP",
   "chapter": "COP",
   "summary": "Preparation, privacy, monitoring during a session, and the record.",
   "elements": [
    "COP.5",
    "COP.9"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Before the session",
     "text_hi": "1. सत्र से पहले"
    },
    {
     "type": "list",
     "items": [
      "Identity confirmed with two identifiers.",
      "Consent on file.",
      "Contraindications checked.",
      "Therapy room cleaned and prepared.",
      "Privacy ensured; attendant present where required by policy."
     ],
     "exemplar": true,
     "items_hi": [
      "दो पहचानकर्ताओं के साथ पहचान की पुष्टि।",
      "फाइल पर सहमति।",
      "निषेधों की जांच।",
      "थेरेपी रूम की सफाई और तैयारी।",
      "गोपनीयता सुनिश्चित; नीति द्वारा आवश्यक होने पर परिचर उपस्थित।"
     ]
    },
    {
     "type": "h2",
     "text": "2. During",
     "text_hi": "2. दौरान"
    },
    {
     "type": "table",
     "cols": [
      "Time",
      "Observation",
      "Action",
      "Recorded by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. After",
     "text_hi": "3. बाद में"
    },
    {
     "type": "p",
     "text": "The patient is observed for the stated period, the session is recorded, and any adverse reaction is reported.",
     "exemplar": true,
     "text_hi": "मरीज को बताई गई अवधि के लिए देखा जाता है, सत्र रिकॉर्ड किया जाता है, और किसी भी प्रतिकूल प्रतिक्रिया की रिपोर्ट की जाती है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: session records for a sample week, cleaning log, one adverse reaction traced to a report.",
     "text_hi": "साक्ष्य: एक नमूना सप्ताह के लिए सत्र रिकॉर्ड, सफाई लॉग, एक प्रतिकूल प्रतिक्रिया को रिपोर्ट से जोड़ा गया।"
    }
   ]
  },
  {
   "id": "ay-panchakarma",
   "code": "COP-06",
   "title": "Record — Panchakarma Course Plan and Session Log",
   "category": "Form",
   "chapter": "COP",
   "summary": "The course plan and the session-by-session record for each therapy.",
   "elements": [
    "COP.5",
    "COP.9"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Course plan",
     "text_hi": "1. कोर्स प्लान"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Patient",
       ""
      ],
      [
       "Assessment and indication",
       ""
      ],
      [
       "Therapies planned",
       ""
      ],
      [
       "Number of sessions",
       ""
      ],
      [
       "Practitioner in charge",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Session log",
     "text_hi": "2. सेशन लॉग"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Time",
      "Therapy",
      "Therapist",
      "Pre-observation",
      "Post-observation",
      "Signature"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Review",
     "text_hi": "3. समीक्षा"
    },
    {
     "type": "p",
     "text": "The course is reviewed at the stated interval and the decision to continue, change or stop is recorded with the reason.",
     "exemplar": true,
     "text_hi": "कोर्स की समीक्षा बताए गए अंतराल पर की जाती है और जारी रखने, बदलने या रोकने का निर्णय कारण के साथ दर्ज किया जाता है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: course plan and log for each patient, therapist identified for every session, review recorded.",
     "text_hi": "साक्ष्य: प्रत्येक मरीज के लिए कोर्स प्लान और लॉग, हर सत्र के लिए थेरेपिस्ट की पहचान, समीक्षा दर्ज।"
    }
   ]
  },
  {
   "id": "ay-diet",
   "code": "COP-07",
   "title": "Format — Diet, Lifestyle and Pathya Advice",
   "category": "Form",
   "chapter": "COP",
   "summary": "What the patient is asked to do at home, written down.",
   "elements": [
    "COP.11"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Advice",
     "text_hi": "1. सलाह"
    },
    {
     "type": "table",
     "cols": [
      "Category",
      "Advise",
      "Avoid"
     ],
     "rows": [
      [
       "Food",
       "",
       ""
      ],
      [
       "Fluids",
       "",
       ""
      ],
      [
       "Sleep and rest",
       "",
       ""
      ],
      [
       "Activity",
       "",
       ""
      ],
      [
       "Other",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Understanding checked",
     "text_hi": "2. समझ की जांच"
    },
    {
     "type": "p",
     "text": "The patient or family repeats the advice back; understanding is recorded.",
     "exemplar": true,
     "text_hi": "मरीज या परिवार सलाह को दोहराता है; समझ दर्ज की जाती है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: advice recorded in the case sheet, teach-back documented.",
     "text_hi": "साक्ष्य: केस शीट में दर्ज सलाह, टीच-बैक प्रलेखित।"
    }
   ]
  },
  {
   "id": "ay-pharmacy",
   "code": "MOM-01",
   "title": "SOP — AYUSH Pharmacy Services",
   "category": "SOP",
   "chapter": "MOM",
   "summary": "Licence, storage, dispensing and the medicines in use.",
   "elements": [
    "MOM.1",
    "MOM.3"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Licensing",
     "text_hi": "1. लाइसेंसिंग"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Drug licence",
       ""
      ],
      [
       "Valid to",
       ""
      ],
      [
       "Registered pharmacist",
       ""
      ],
      [
       "Registration number",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Storage",
     "text_hi": "2. भंडारण"
    },
    {
     "type": "list",
     "items": [
      "Temperature and humidity recorded daily.",
      "Expiry checked monthly; near-expiry stock separated.",
      "Raw materials and finished medicines stored apart.",
      "Poisons and restricted items in a separate locked cupboard."
     ],
     "exemplar": true,
     "items_hi": [
      "तापमान और आर्द्रता प्रतिदिन दर्ज की जाती है।",
      "मासिक रूप से समाप्ति की जांच; समाप्ति के करीब के स्टॉक को अलग किया जाता है।",
      "कच्चे माल और तैयार दवाओं को अलग रखा जाता है।",
      "जहर और प्रतिबंधित वस्तुओं को एक अलग बंद अलमारी में।"
     ]
    },
    {
     "type": "h2",
     "text": "3. Dispensing",
     "text_hi": "3. वितरण"
    },
    {
     "type": "list",
     "items": [
      "Every prescription screened for legibility, dose and duplication.",
      "Issue recorded against the prescription.",
      "Discrepancies referred to the prescriber the same day."
     ],
     "exemplar": true,
     "items_hi": [
      "हर नुस्खे की स्पष्टता, खुराक और दोहराव के लिए जांच की जाती है।",
      "नुस्खे के खिलाफ जारी दर्ज किया जाता है।",
      "विसंगतियों को उसी दिन लिखने वाले को भेजा जाता है।"
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: licence, temperature log, expiry check, dispensing register reconciled to a sample day.",
     "text_hi": "साक्ष्य: लाइसेंस, तापमान लॉग, समाप्ति जांच, वितरण रजिस्टर को एक नमूना दिन से मिलाया गया।"
    }
   ]
  },
  {
   "id": "ay-batch",
   "code": "MOM-02",
   "title": "Register — In-house Preparation and Batch Record",
   "category": "Register",
   "chapter": "MOM",
   "summary": "When the hospital prepares its own medicines: what went in, who made it, and what came out.",
   "elements": [
    "MOM.2"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Batch record",
     "text_hi": "1. बैच रिकॉर्ड"
    },
    {
     "type": "table",
     "cols": [
      "Batch no.",
      "Date",
      "Medicine",
      "Ingredients and quantity",
      "Method reference",
      "Yield",
      "Prepared by",
      "Checked by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Quality checks",
     "text_hi": "2. गुणवत्ता जांच"
    },
    {
     "type": "table",
     "cols": [
      "Batch",
      "Test",
      "Result",
      "Released by",
      "Date"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Recall",
     "text_hi": "3. रिकॉल"
    },
    {
     "type": "p",
     "text": "A batch found defective is withdrawn, the affected patients are traced from the dispensing log, and the recall is recorded.",
     "exemplar": true,
     "text_hi": "दोषपूर्ण पाया गया बैच वापस ले लिया जाता है, प्रभावित मरीजों को वितरण लॉग से खोजा जाता है, और रिकॉल दर्ज किया जाता है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: batch records complete, quality checks signed, one recall traced end to end if one occurred.",
     "text_hi": "साक्ष्य: बैच रिकॉर्ड पूर्ण, गुणवत्ता जांच हस्ताक्षरित, यदि एक हुआ तो एक रिकॉल शुरू से अंत तक खोजा गया।"
    }
   ]
  },
  {
   "id": "ay-dispensing",
   "code": "MOM-03",
   "title": "Register — Dispensing and Issue",
   "category": "Register",
   "chapter": "MOM",
   "summary": "Every issue against a prescription.",
   "elements": [
    "MOM.6"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register",
     "text_hi": "1. रजिस्टर"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Date",
      "Patient",
      "Hospital no.",
      "Prescriber",
      "Medicine",
      "Strength or potency",
      "Quantity",
      "Batch",
      "Dispensed by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: log reconciled to the daily OPD and IPD census for a sample day.",
     "text_hi": "साक्ष्य: लॉग को एक नमूना दिन के लिए दैनिक OPD और IPD जनगणना से मिलाया गया।"
    }
   ]
  },
  {
   "id": "ay-adr",
   "code": "MOM-04",
   "title": "Form — Adverse Drug Reaction and Reaction Reporting",
   "category": "Form",
   "chapter": "MOM",
   "summary": "Reporting an unexpected reaction, with the batch and the outcome.",
   "elements": [
    "MOM.8"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Report",
     "text_hi": "1. रिपोर्ट"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Patient",
       ""
      ],
      [
       "Medicine and strength",
       ""
      ],
      [
       "Batch",
       ""
      ],
      [
       "Dose and duration before reaction",
       ""
      ],
      [
       "Date of onset",
       ""
      ],
      [
       "Description",
       ""
      ],
      [
       "Severity",
       ""
      ],
      [
       "Action taken",
       ""
      ],
      [
       "Outcome",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Review",
     "text_hi": "2. समीक्षा"
    },
    {
     "type": "p",
     "text": "Reviewed at the pharmacy and therapeutics committee; a CAPA is raised where the reaction could recur.",
     "exemplar": true,
     "text_hi": "फार्मेसी और थेराप्यूटिक्स समिति में समीक्षा की जाती है; जहां प्रतिक्रिया दोबारा हो सकती है वहां CAPA उठाया जाता है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: ADR register reviewed at the stated frequency, batch withdrawn where a defect is suspected.",
     "text_hi": "साक्ष्य: बताए गए अंतराल पर ADR रजिस्टर की समीक्षा की गई, जहां दोष का संदेह है वहां बैच वापस ले लिया गया।"
    }
   ]
  },
  {
   "id": "ay-expiry",
   "code": "MOM-05",
   "title": "Register — Expiry, Recall and Destruction",
   "category": "Register",
   "chapter": "MOM",
   "summary": "Near-expiry review and witnessed destruction.",
   "elements": [
    "MOM.3"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Review",
     "text_hi": "1. समीक्षा"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Medicine",
      "Batch",
      "Expiry",
      "Quantity",
      "Action"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Destruction",
     "text_hi": "2. विनाश"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Item",
      "Batch",
      "Quantity",
      "Reason",
      "Method",
      "Witness"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: no expired stock on shelves, destruction register signed by two persons.",
     "text_hi": "साक्ष्य: शेल्फ पर कोई एक्सपायर्ड स्टॉक नहीं, विनाश रजिस्टर पर दो व्यक्तियों द्वारा हस्ताक्षर।"
    }
   ]
  },
  {
   "id": "ay-charter",
   "code": "PRE-01",
   "title": "Patient Rights and Responsibilities Charter",
   "category": "Policy",
   "chapter": "PRE",
   "summary": "What the hospital guarantees, in the languages patients speak.",
   "elements": [
    "PRE.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Rights",
     "text_hi": "1. अधिकार",
     "text_mr": "1. अधिकार",
     "text_gu": "1. અધિકારો"
    },
    {
     "type": "list",
     "items": [
      "Dignity and non-discrimination, including on the basis of the system of medicine chosen.",
      "To know the qualification and registration of the practitioner treating them.",
      "To be told the assessment, the plan, the risks and the cost.",
      "To refuse a therapy and to seek another opinion.",
      "To privacy during therapy.",
      "To confidentiality of records.",
      "To complain and receive a response within the stated time."
     ],
     "exemplar": true,
     "items_hi": [
      "चुनी गई चिकित्सा प्रणाली के आधार पर भी, सम्मान और भेदभाव न किए जाने का अधिकार।",
      "उनका इलाज करने वाले चिकित्सक की योग्यता और पंजीकरण की जानकारी।",
      "मूल्यांकन, योजना, जोखिम और लागत के बारे में बताया जाना।",
      "इलाज से इनकार करने और दूसरी राय लेने का अधिकार।",
      "इलाज के दौरान गोपनीयता और रिकॉर्ड को गुप्त रखने का अधिकार।",
      "बिल की विस्तृत जानकारी और शुल्कों का स्पष्टीकरण।",
      "शिकायत करने और लिखित जवाब पाने का अधिकार।"
     ],
     "items_mr": [
      "निवडलेल्या उपचार पद्धतीच्या आधारावरही सन्मान आणि भेदभाव न करणे.",
      "उपचार करणाऱ्या डॉक्टरांची पात्रता आणि नोंदणी जाणून घेणे.",
      "मूल्यांकन, योजना, धोके आणि खर्च याबद्दल माहिती देणे.",
      "उपचार नाकारणे आणि दुसरे मत घेणे.",
      "उपचारादरम्यान गोपनीयता आणि नोंदी गुप्त ठेवणे.",
      "वस्तूवार बिल आणि शुल्काचे स्पष्टीकरण मिळवणे.",
      "तक्रार करणे आणि लेखी उत्तर मिळवणे."
     ],
     "items_gu": [
      "પસંદ કરેલી તબીબી પદ્ધતિના આધારે ભેદભાવ ન કરવો અને સન્માન.",
      "તેમની સારવાર કરતા પ્રેક્ટિશનરની લાયકાત અને નોંધણી જાણવી.",
      "મૂલ્યાંકન, યોજના, જોખમો અને ખર્ચ વિશે જણાવવું.",
      "સારવારનો ઇનકાર કરવો અને અન્યનો અભિપ્રાય મેળવવો.",
      "સારવાર દરમિયાન ગોપનીયતા.",
      "રેકોર્ડની ગુપ્તતા.",
      "ફરિયાદ કરવી અને જણાવેલા સમયમાં જવાબ મેળવવો."
     ]
    },
    {
     "type": "h2",
     "text": "2. Responsibilities",
     "text_hi": "2. जिम्मेदारियां",
     "text_mr": "2. जबाबदाऱ्या",
     "text_gu": "2. જવાબદારીઓ"
    },
    {
     "type": "list",
     "items": [
      "Accurate information about health, medicines and history.",
      "Following the therapy plan and attending sessions.",
      "Respecting hospital property and the privacy of others."
     ],
     "exemplar": true,
     "items_hi": [
      "स्वास्थ्य, दवाओं और मेडिकल इतिहास के बारे में सही जानकारी।",
      "इलाज की योजना का पालन करना और सत्रों में शामिल होना।",
      "अस्पताल की संपत्ति और दूसरों की गोपनीयता का सम्मान करना।"
     ],
     "items_mr": [
      "आरोग्य, औषधे आणि वैद्यकीय इतिहास याबद्दल अचूक माहिती.",
      "उपचार योजनेचे पालन करणे आणि सत्रांना उपस्थित राहणे.",
      "रुग्णालयाच्या मालमत्तेचा आदर करणे आणि इतरांच्या गोपनीयतेचा आदर करणे."
     ],
     "items_gu": [
      "સ્વાસ્થ્ય, દવાઓ અને ઇતિહાસ વિશે સચોટ માહિતી.",
      "સારવારની યોજનાનું પાલન કરવું અને સત્રોમાં હાજરી આપવી.",
      "હોસ્પિટલની મિલકત અને અન્યની ગોપનીયતાનું સન્માન કરવું."
     ]
    },
    {
     "type": "h2",
     "text": "3. Display",
     "text_hi": "3. प्रदर्शन",
     "text_mr": "3. प्रदर्शन",
     "text_gu": "3. પ્રદર્શન"
    },
    {
     "type": "p",
     "text": "Displayed at registration and in each therapy area in the languages spoken locally, and given in writing at admission.",
     "exemplar": true,
     "text_hi": "स्थानीय रूप से बोली जाने वाली भाषाओं में पंजीकरण के समय और प्रत्येक थेरेपी क्षेत्र में प्रदर्शित, और भर्ती के समय लिखित रूप में दिया गया।",
     "text_mr": "नोंदणीच्या वेळी आणि प्रत्येक उपचार क्षेत्रात स्थानिक भाषेत प्रदर्शित केलेले, आणि दाखल करताना लेखी स्वरूपात दिलेले.",
     "text_gu": "નોંધણી વખતે અને દરેક સારવાર વિસ્તારમાં સ્થાનિક રીતે બોલાતી ભાષાઓમાં પ્રદર્શિત કરવું, અને દાખલ કરતી વખતે લેખિતમાં આપવું."
    },
    {
     "type": "evidence",
     "text": "Evidence: charter displayed and translated, staff able to explain it.",
     "text_hi": "साक्ष्य: चार्ट प्रदर्शित और अनुवादित, कर्मचारी इसे समझाने में सक्षम।"
    }
   ]
  },
  {
   "id": "ay-grievance",
   "code": "PRE-02",
   "title": "SOP and Register — Grievance Redressal",
   "category": "SOP",
   "chapter": "PRE",
   "summary": "Receipt, escalation, response and analysis.",
   "elements": [
    "PRE.5"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Procedure",
     "text_hi": "1. प्रक्रिया",
     "text_mr": "1. प्रक्रिया",
     "text_gu": "1. પ્રક્રિયા"
    },
    {
     "type": "list",
     "items": [
      "Complaints received at the desk, the box or by phone, entered the same day.",
      "Acknowledged within the stated time.",
      "Investigated by the department and answered in writing.",
      "Analysed monthly and reported to the quality committee."
     ],
     "exemplar": true,
     "items_hi": [
      "डेस्क, बॉक्स या फोन पर प्राप्त शिकायतों को उसी दिन दर्ज किया जाए।",
      "निर्धारित समय के भीतर पावती दी जाए।",
      "विभाग द्वारा जांच की जाए और लिखित जवाब दिया जाए।",
      "मासिक विश्लेषण किया जाए और गुणवत्ता समिति को रिपोर्ट की जाए।"
     ],
     "items_mr": [
      "डेस्क, तक्रार पेटी किंवा फोनद्वारे प्राप्त झालेल्या तक्रारी त्याच दिवशी नोंदवल्या जातात.",
      "ठराविक वेळेत पावती दिली जाते.",
      "विभागाद्वारे तपासणी केली जाते आणि लेखी उत्तर दिले जाते.",
      "दर महिन्याला विश्लेषण केले जाते आणि गुणवत्ता समितीला अहवाल दिला जातो."
     ],
     "items_gu": [
      "ડેસ્ક, બોક્સ અથવા ફોન પર મળેલી ફરિયાદો તે જ દિવસે દાખલ કરવામાં આવે છે.",
      "જણાવેલા સમયમાં તેનો સ્વીકાર કરવામાં આવે છે.",
      "વિભાગ દ્વારા તપાસ કરવામાં આવે છે અને લેખિતમાં જવાબ આપવામાં આવે છે.",
      "દર મહિને તેનું વિશ્લેષણ કરવામાં આવે છે અને ગુણવત્તા સમિતિને જાણ કરવામાં આવે છે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Register",
     "text_hi": "2. रजिस्टर",
     "text_mr": "2. नोंदवही",
     "text_gu": "2. રજિસ્ટર"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Date",
      "Patient",
      "Nature",
      "Action",
      "Closed on",
      "Days"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: register current, one complaint traced end to end.",
     "text_hi": "साक्ष्य: रजिस्टर वर्तमान, एक शिकायत शुरू से अंत तक खोजी गई।"
    }
   ]
  },
  {
   "id": "ay-ipc",
   "code": "IPC-01",
   "title": "Infection Prevention and Control Manual",
   "category": "Manual",
   "chapter": "IPC",
   "summary": "The programme, the committee, and the precautions a therapy room needs.",
   "elements": [
    "IPC.1",
    "IPC.2"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Programme",
     "text_hi": "1. कार्यक्रम"
    },
    {
     "type": "p",
     "text": "A coordinated programme led by the infection control committee, with a designated officer and nurse.",
     "exemplar": true,
     "text_hi": "संक्रमण नियंत्रण समिति के नेतृत्व में एक समन्वित कार्यक्रम, जिसमें एक नामित अधिकारी और नर्स हो।"
    },
    {
     "type": "h2",
     "text": "2. Committee",
     "text_hi": "2. समिति"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Chairperson",
       ""
      ],
      [
       "Member secretary",
       ""
      ],
      [
       "Frequency",
       ""
      ],
      [
       "Reports to",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Standard precautions",
     "text_hi": "3. मानक सावधानियां"
    },
    {
     "type": "list",
     "items": [
      "Hand hygiene at the five moments.",
      "Clean linen for every patient.",
      "Equipment cleaned between patients.",
      "Sharps handled safely where used.",
      "Spill management with the spill kit."
     ],
     "exemplar": true,
     "items_hi": [
      "पांच क्षणों पर हाथ की स्वच्छता।",
      "हर मरीज के लिए साफ लिनेन।",
      "मरीजों के बीच उपकरणों की सफाई।",
      "जहां उपयोग किया जाता है वहां शार्प्स को सुरक्षित रूप से संभाला जाता है।",
      "स्पिल किट के साथ रिसाव प्रबंधन।"
     ]
    },
    {
     "type": "h2",
     "text": "4. Surveillance",
     "text_hi": "4. निगरानी"
    },
    {
     "type": "table",
     "cols": [
      "Indicator",
      "Target",
      "Frequency",
      "Owner"
     ],
     "rows": [
      [
       "Hand hygiene compliance",
       "",
       "",
       ""
      ],
      [
       "Therapy room cleaning compliance",
       "",
       "",
       ""
      ],
      [
       "Needle stick injury",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: committee minutes, three months of data, cleaning logs.",
     "text_hi": "साक्ष्य: समिति के कार्यवृत्त, तीन महीने का डेटा, सफाई लॉग।"
    }
   ]
  },
  {
   "id": "ay-room-cleaning",
   "code": "IPC-02",
   "title": "Log — Therapy Room Cleaning and Equipment Hygiene",
   "category": "Register",
   "chapter": "IPC",
   "summary": "What is cleaned, how often, and who signs.",
   "elements": [
    "IPC.4"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Schedule",
     "text_hi": "1. अनुसूची"
    },
    {
     "type": "table",
     "cols": [
      "Area or item",
      "Method",
      "Frequency",
      "Done on",
      "By"
     ],
     "rows": [
      [
       "Therapy table",
       "",
       "",
       "",
       ""
      ],
      [
       "Floor",
       "",
       "",
       "",
       ""
      ],
      [
       "Equipment",
       "",
       "",
       "",
       ""
      ],
      [
       "Linen",
       "",
       "",
       "",
       ""
      ],
      [
       "Toilet",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: log current, spot check of a room against the schedule.",
     "text_hi": "साक्ष्य: लॉग वर्तमान, अनुसूची के अनुसार कमरे का स्पॉट चेक।"
    }
   ]
  },
  {
   "id": "ay-bmw",
   "code": "IPC-03",
   "title": "SOP and Register — Biomedical Waste",
   "category": "SOP",
   "chapter": "IPC",
   "summary": "Segregation, storage and the authorisation.",
   "elements": [
    "IPC.4"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Authorisation",
     "text_hi": "1. प्राधिकरण"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Authorisation number",
       ""
      ],
      [
       "Valid to",
       ""
      ],
      [
       "Common facility",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Segregation",
     "text_hi": "2. अलगाव"
    },
    {
     "type": "table",
     "cols": [
      "Colour",
      "Waste",
      "Container"
     ],
     "rows": [
      [
       "Yellow",
       "Soiled, anatomical, expired medicine",
       "Leak-proof bag"
      ],
      [
       "Red",
       "Contaminated recyclable plastic",
       "Puncture-proof container"
      ],
      [
       "White",
       "Sharps",
       "Sharps box"
      ],
      [
       "Blue",
       "Glass",
       "Box"
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Register",
     "text_hi": "3. रजिस्टर"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Category",
      "Weight",
      "Handed to",
      "Signature"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: authorisation, register reconciled to facility receipts.",
     "text_hi": "साक्ष्य: प्राधिकरण, सुविधा प्राप्तियों के साथ रजिस्टर का मिलान।"
    }
   ]
  },
  {
   "id": "ay-cssd",
   "code": "IPC-04",
   "title": "Record — Sterilisation and Load Release",
   "category": "Register",
   "chapter": "IPC",
   "summary": "Where sterile supplies are produced or received.",
   "elements": [
    "IPC.3"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Cycle record",
     "text_hi": "1. साइकिल रिकॉर्ड"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Load",
      "Machine",
      "Temp / pressure",
      "Duration",
      "Indicator",
      "Operator"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Release",
     "text_hi": "2. रिलीज"
    },
    {
     "type": "p",
     "text": "No load is released until the indicators pass, or the recall procedure has been followed.",
     "exemplar": true,
     "text_hi": "जब तक संकेतक पास नहीं हो जाते, या रिकॉल प्रक्रिया का पालन नहीं किया जाता, तब तक कोई लोड जारी नहीं किया जाता।"
    },
    {
     "type": "evidence",
     "text": "Evidence: cycle records, indicator results, recall procedure documented.",
     "text_hi": "साक्ष्य: साइकिल रिकॉर्ड, संकेतक परिणाम, प्रलेखित रिकॉल प्रक्रिया।"
    }
   ]
  },
  {
   "id": "ay-quality",
   "code": "PSQ-01",
   "title": "Quality Manual",
   "category": "Manual",
   "chapter": "PSQ",
   "summary": "The master document tying policies, committees and indicators together.",
   "elements": [
    "PSQ.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Purpose",
     "text_hi": "1. उद्देश्य"
    },
    {
     "type": "p",
     "text": "This manual sets out how {hospital_name} organises quality and patient safety across its AYUSH services, names who is accountable, and points to the document that describes each system.",
     "exemplar": true,
     "text_hi": "यह मैनुअल बताता है कि {hospital_name} अपनी AYUSH सेवाओं में गुणवत्ता और रोगी सुरक्षा का प्रबंधन कैसे करता है, जवाबदेह लोगों के नाम बताता है, और प्रत्येक प्रणाली का वर्णन करने वाले दस्तावेज़ की ओर इशारा करता है।"
    },
    {
     "type": "h2",
     "text": "2. Committees",
     "text_hi": "2. समितियां"
    },
    {
     "type": "table",
     "cols": [
      "Committee",
      "Chairperson",
      "Frequency",
      "Reports to"
     ],
     "rows": [
      [
       "Quality and safety",
       "",
       "",
       ""
      ],
      [
       "Infection control",
       "",
       "",
       ""
      ],
      [
       "Pharmacy and therapeutics",
       "",
       "",
       ""
      ],
      [
       "Clinical audit",
       "",
       "",
       ""
      ],
      [
       "Grievance",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Indicators",
     "text_hi": "3. संकेतक"
    },
    {
     "type": "table",
     "cols": [
      "Indicator",
      "Definition",
      "Target",
      "Owner"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: signed policy displayed, committee files current, three months of indicator data.",
     "text_hi": "साक्ष्य: प्रदर्शित हस्ताक्षरित नीति, अद्यतित समिति फ़ाइलें, तीन महीने का संकेतक डेटा।"
    }
   ]
  },
  {
   "id": "ay-incident",
   "code": "PSQ-02",
   "title": "Form and Register — Incident Reporting",
   "category": "Form",
   "chapter": "PSQ",
   "summary": "Clinical and non-clinical incidents, including near misses during therapy.",
   "elements": [
    "PSQ.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Report",
     "text_hi": "1. रिपोर्ट"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Date and time",
       ""
      ],
      [
       "Location",
       ""
      ],
      [
       "Patient",
       ""
      ],
      [
       "Therapy or medicine involved",
       ""
      ],
      [
       "Reported by",
       ""
      ],
      [
       "Severity",
       ""
      ],
      [
       "Description",
       ""
      ],
      [
       "Immediate action",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Follow-up",
     "text_hi": "2. अनुवर्ती कार्रवाई"
    },
    {
     "type": "table",
     "cols": [
      "RCA required",
      "CAPA number",
      "Owner",
      "Target",
      "Closed on"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: register with every entry traced to a CAPA and closure.",
     "text_hi": "साक्ष्य: रजिस्टर जिसमें हर प्रविष्टि को CAPA और क्लोजर से जोड़ा गया हो।"
    }
   ]
  },
  {
   "id": "ay-capa",
   "code": "PSQ-03",
   "title": "Form — CAPA with Effectiveness Check",
   "category": "Form",
   "chapter": "PSQ",
   "summary": "Corrective and preventive action, closed only when proven effective.",
   "elements": [
    "PSQ.3"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Problem",
     "text_hi": "1. समस्या"
    },
    {
     "type": "p",
     "text": "State the problem in one paragraph with the data that shows it.",
     "exemplar": true,
     "text_hi": "डेटा के साथ एक पैराग्राफ में समस्या बताएं जो इसे दर्शाता है।"
    },
    {
     "type": "h2",
     "text": "2. Root cause",
     "text_hi": "2. मूल कारण"
    },
    {
     "type": "p",
     "text": "",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Action plan",
     "text_hi": "3. कार्य योजना"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Action",
      "Type",
      "Owner",
      "Target",
      "Status"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Effectiveness",
     "text_hi": "4. प्रभावशीलता"
    },
    {
     "type": "table",
     "cols": [
      "Check",
      "Date",
      "Result",
      "Verified by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: one CAPA closed with an effectiveness check after the action.",
     "text_hi": "साक्ष्य: कार्रवाई के बाद प्रभावशीलता जांच के साथ एक CAPA बंद किया गया।"
    }
   ]
  },
  {
   "id": "ay-audit",
   "code": "PSQ-04",
   "title": "Plan and Report — Internal Audit",
   "category": "Audit Tool",
   "chapter": "PSQ",
   "summary": "Annual plan, findings and closure.",
   "elements": [
    "PSQ.4"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Plan",
     "text_hi": "1. योजना"
    },
    {
     "type": "table",
     "cols": [
      "Area",
      "Criteria",
      "Auditor",
      "Month",
      "Status"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Findings",
     "text_hi": "2. निष्कर्ष"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Requirement",
      "Observation",
      "Evidence",
      "Grade",
      "CAPA"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: plan for the year, one completed audit per quarter, previous findings closed.",
     "text_hi": "साक्ष्य: वर्ष के लिए योजना, प्रति तिमाही एक पूर्ण ऑडिट, पिछले निष्कर्ष बंद।"
    }
   ]
  },
  {
   "id": "ay-kpi",
   "code": "PSQ-05",
   "title": "Register — Quality Indicator Tracking",
   "category": "Register",
   "chapter": "PSQ",
   "summary": "Monthly data with target, variance and action.",
   "elements": [
    "PSQ.5"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Indicators",
     "text_hi": "1. संकेतक"
    },
    {
     "type": "table",
     "cols": [
      "Indicator",
      "Target",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
      "Jan",
      "Feb",
      "Mar"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: twelve months of data, variance explained, action recorded where missed.",
     "text_hi": "साक्ष्य: बारह महीने का डेटा, विचरण समझाया गया, जहां चूक हुई वहां कार्रवाई दर्ज।"
    }
   ]
  },
  {
   "id": "ay-clinical-audit",
   "code": "PSQ-06",
   "title": "Format — Clinical Audit of AYUSH Practice",
   "category": "Audit Tool",
   "chapter": "PSQ",
   "summary": "Criteria, sample, findings and re-audit, for a therapy or a case type.",
   "elements": [
    "PSQ.6"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Criteria",
     "text_hi": "1. मानदंड"
    },
    {
     "type": "table",
     "cols": [
      "Criterion",
      "Standard",
      "Exception"
     ],
     "rows": [
      [
       "",
       "",
       ""
      ],
      [
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Sample",
     "text_hi": "2. नमूना"
    },
    {
     "type": "table",
     "cols": [
      "Case",
      "Criterion 1",
      "Criterion 2",
      "Compliant",
      "Remark"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Action and re-audit",
     "text_hi": "3. कार्रवाई और पुनः ऑडिट"
    },
    {
     "type": "p",
     "text": "Record the change, the owner, and the date of the re-audit.",
     "exemplar": true,
     "text_hi": "परिवर्तन, मालिक और पुनः ऑडिट की तारीख दर्ज करें।"
    },
    {
     "type": "evidence",
     "text": "Evidence: two clinical audits in the year with a re-audit showing improvement.",
     "text_hi": "साक्ष्य: वर्ष में दो नैदानिक ऑडिट जिनमें पुनः ऑडिट में सुधार दिखाई दे।"
    }
   ]
  },
  {
   "id": "ay-governance",
   "code": "ROM-01",
   "title": "Organogram and Committee Constitution",
   "category": "Policy",
   "chapter": "ROM",
   "summary": "Accountability across disciplines, and the order constituting each committee.",
   "elements": [
    "ROM.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Organogram",
     "text_hi": "1. संगठन चार्ट"
    },
    {
     "type": "table",
     "cols": [
      "Post",
      "Reports to",
      "Accountable for"
     ],
     "rows": [
      [
       "Head of institution",
       "Governing body",
       "All services"
      ],
      [
       "Medical superintendent",
       "Head of institution",
       "Clinical services"
      ],
      [
       "Discipline heads",
       "Medical superintendent",
       "Their discipline"
      ],
      [
       "Nursing head",
       "Head of institution",
       "Nursing and therapy support"
      ],
      [
       "Quality head",
       "Head of institution",
       "Quality programme"
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Committees",
     "text_hi": "2. समितियां"
    },
    {
     "type": "table",
     "cols": [
      "Committee",
      "Chairperson",
      "Member secretary",
      "Frequency"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Constitution order",
     "text_hi": "3. गठन आदेश"
    },
    {
     "type": "p",
     "text": "Constituted by order of the {superintendent_desig}, {hospital_name}, for two years, terms of reference attached.",
     "exemplar": true,
     "text_hi": "{superintendent_desig}, {hospital_name} के आदेश द्वारा दो साल के लिए गठित, संदर्भ की शर्तें संलग्न।"
    },
    {
     "type": "evidence",
     "text": "Evidence: signed organogram, constitution orders, minutes at the stated frequency.",
     "text_hi": "साक्ष्य: हस्ताक्षरित संगठन चार्ट, गठन आदेश, बताई गई आवृत्ति पर कार्यवृत्त।"
    }
   ]
  },
  {
   "id": "ay-review",
   "code": "ROM-02",
   "title": "Minutes — Management Review",
   "category": "Committee Record",
   "chapter": "ROM",
   "summary": "The periodic review of quality, safety, resources and risk.",
   "elements": [
    "ROM.2"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Attendance",
     "text_hi": "1. उपस्थिति"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Name",
      "Designation",
      "Signature"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       ""
      ],
      [
       "2",
       "",
       "",
       ""
      ],
      [
       "3",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Decisions",
     "text_hi": "2. निर्णय"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Item",
      "Decision",
      "Owner",
      "Target",
      "Status"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: minutes for the last four quarters, decisions traced to completion.",
     "text_hi": "साक्ष्य: पिछले चार तिमाहियों के लिए कार्यवृत्त, पूर्णता तक निर्णय ट्रेस किए गए।"
    }
   ]
  },
  {
   "id": "ay-statutory",
   "code": "ROM-03",
   "title": "Register — Statutory Compliance",
   "category": "Statutory Licence",
   "chapter": "ROM",
   "summary": "Every licence and obligation with its owner and expiry.",
   "elements": [
    "ROM.5"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register",
     "text_hi": "1. रजिस्टर"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Requirement",
      "Number",
      "Authority",
      "Valid to",
      "Renewal due",
      "Owner"
     ],
     "rows": [
      [
       "1",
       "Clinical Establishments registration",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "AYUSH hospital licence (state)",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "3",
       "Fire NOC",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "4",
       "Biomedical waste authorisation",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "5",
       "Drug licence",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "6",
       "Pollution board consent",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "7",
       "FSSAI (if dietary)",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: originals on site, none expired, renewals filed inside the lead time.",
     "text_hi": "साक्ष्य: साइट पर मूल प्रतियां, कोई समाप्त नहीं हुई, नवीनीकरण लीड टाइम के भीतर दायर।"
    }
   ]
  },
  {
   "id": "ay-fire",
   "code": "FMS-01",
   "title": "SOP and Record — Fire Safety",
   "category": "SOP",
   "chapter": "FMS",
   "summary": "Prevention, detection, evacuation and drills.",
   "elements": [
    "FMS.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Prevention",
     "text_hi": "1. रोकथाम"
    },
    {
     "type": "list",
     "items": [
      "Corridors and exits clear.",
      "Fire exits unlocked and signed.",
      "Electrical load controlled.",
      "No smoking; oxygen and oil stores marked."
     ],
     "exemplar": true,
     "items_hi": [
      "गलियारे और निकास स्पष्ट।",
      "फायर निकास अनलॉक और हस्ताक्षरित।",
      "विद्युत लोड नियंत्रित।",
      "धूम्रपान नहीं; ऑक्सीजन और तेल भंडार चिह्नित।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Equipment",
     "text_hi": "2. उपकरण"
    },
    {
     "type": "table",
     "cols": [
      "Item",
      "Location",
      "Checked on",
      "Next due",
      "By"
     ],
     "rows": [
      [
       "Extinguishers",
       "",
       "",
       "",
       ""
      ],
      [
       "Alarm",
       "",
       "",
       "",
       ""
      ],
      [
       "Emergency lighting",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Drills",
     "text_hi": "3. अभ्यास"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Scenario",
      "Staff present",
      "Evacuation time",
      "Observations"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: fire NOC, equipment records, two drills in the year with lessons acted on.",
     "text_hi": "साक्ष्य: फायर NOC, उपकरण रिकॉर्ड, वर्ष में दो अभ्यास जिन पर सीखे गए सबक पर कार्रवाई की गई।"
    }
   ]
  },
  {
   "id": "ay-equipment",
   "code": "FMS-02",
   "title": "Register — Equipment Maintenance and Calibration",
   "category": "Register",
   "chapter": "FMS",
   "summary": "Every device, its plan and its status.",
   "elements": [
    "FMS.3"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register",
     "text_hi": "1. रजिस्टर"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Equipment",
      "Location",
      "Asset",
      "Plan",
      "Last done",
      "Next due",
      "Status"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Breakdown",
     "text_hi": "2. खराबी"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Equipment",
      "Fault",
      "Downtime",
      "Action",
      "Restored"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: register complete, nothing in use past its calibration date.",
     "text_hi": "साक्ष्य: रजिस्टर पूर्ण, अपनी अंशांकन तिथि के बाद कोई उपयोग में नहीं।"
    }
   ]
  },
  {
   "id": "ay-utility",
   "code": "FMS-03",
   "title": "SOP — Utility, Water and Therapy Water Quality",
   "category": "SOP",
   "chapter": "FMS",
   "summary": "Power, water and the water used in therapies.",
   "elements": [
    "FMS.2"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Power",
     "text_hi": "1. बिजली"
    },
    {
     "type": "table",
     "cols": [
      "Item",
      "Capacity",
      "Tested on",
      "Result"
     ],
     "rows": [
      [
       "Generator",
       "",
       "",
       ""
      ],
      [
       "UPS",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Water",
     "text_hi": "2. पानी"
    },
    {
     "type": "table",
     "cols": [
      "Sample point",
      "Date",
      "Result",
      "Action"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: generator test record, water reports, corrective action where out of range.",
     "text_hi": "साक्ष्य: जनरेटर परीक्षण रिकॉर्ड, पानी की रिपोर्ट, आउट ऑफ रेंज होने पर सुधारात्मक कार्रवाई।"
    }
   ]
  },
  {
   "id": "ay-credentialing",
   "code": "HRM-01",
   "title": "File — Credentialing and Privileging of AYUSH Practitioners",
   "category": "HR File",
   "chapter": "HRM",
   "summary": "What is verified before a practitioner treats, and what they may do.",
   "elements": [
    "HRM.1",
    "HRM.2"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Verification",
     "text_hi": "1. सत्यापन"
    },
    {
     "type": "table",
     "cols": [
      "Document",
      "Verified",
      "By",
      "Date"
     ],
     "rows": [
      [
       "AYUSH degree",
       "",
       "",
       ""
      ],
      [
       "State council registration, current",
       "",
       "",
       ""
      ],
      [
       "Experience",
       "",
       "",
       ""
      ],
      [
       "Identity",
       "",
       "",
       ""
      ],
      [
       "References",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Privileges",
     "text_hi": "2. विशेषाधिकार"
    },
    {
     "type": "table",
     "cols": [
      "Therapy or service",
      "Granted",
      "Conditions",
      "Review date"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Renewal",
     "text_hi": "3. नवीनीकरण"
    },
    {
     "type": "p",
     "text": "Privileges are reviewed annually and immediately after any adverse event or lapse in registration.",
     "exemplar": true,
     "text_hi": "विशेषाधिकारों की वार्षिक रूप से और किसी भी प्रतिकूल घटना या पंजीकरण में चूक के तुरंत बाद समीक्षा की जाती है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: file for every practitioner, council registration current, privileges signed by the head of institution.",
     "text_hi": "साक्ष्य: प्रत्येक चिकित्सक के लिए फ़ाइल, परिषद पंजीकरण अद्यतित, संस्थान के प्रमुख द्वारा विशेषाधिकार हस्ताक्षरित।"
    }
   ]
  },
  {
   "id": "ay-therapist",
   "code": "HRM-02",
   "title": "File — Therapist Competency and Supervision",
   "category": "HR File",
   "chapter": "HRM",
   "summary": "The therapists who perform the therapies, and how their competence is proven.",
   "elements": [
    "HRM.4"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Competency",
     "text_hi": "1. क्षमता"
    },
    {
     "type": "table",
     "cols": [
      "Therapist",
      "Qualification",
      "Training in the therapy",
      "Assessed by",
      "Date",
      "Signed off"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Supervision",
     "text_hi": "2. पर्यवेक्षण"
    },
    {
     "type": "p",
     "text": "A therapist performs a therapy independently only after supervised practice has been signed off; the record is kept in the file.",
     "exemplar": true,
     "text_hi": "एक चिकित्सक स्वतंत्र रूप से थेरेपी केवल तभी करता है जब पर्यवेक्षित अभ्यास पर हस्ताक्षर किए जाते हैं; रिकॉर्ड फ़ाइल में रखा जाता है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: competency records for every therapist, supervised practice signed off before independent work.",
     "text_hi": "साक्ष्य: प्रत्येक चिकित्सक के लिए क्षमता रिकॉर्ड, स्वतंत्र कार्य से पहले पर्यवेक्षित अभ्यास पर हस्ताक्षर।"
    }
   ]
  },
  {
   "id": "ay-training",
   "code": "HRM-03",
   "title": "Register — Training and Effectiveness",
   "category": "Register",
   "chapter": "HRM",
   "summary": "Calendar, attendance, scores and whether practice changed.",
   "elements": [
    "HRM.6"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Calendar",
     "text_hi": "1. कैलेंडर"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Topic",
      "Audience",
      "Trainer",
      "Mandatory"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Attendance",
     "text_hi": "2. उपस्थिति"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Topic",
      "Name",
      "Designation",
      "Pre",
      "Post",
      "Signature"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Effectiveness",
     "text_hi": "3. प्रभावशीलता"
    },
    {
     "type": "table",
     "cols": [
      "Topic",
      "Method",
      "Result",
      "Action"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: calendar, attendance sheets, pre and post scores, one effectiveness evaluation.",
     "text_hi": "साक्ष्य: कैलेंडर, उपस्थिति पत्रक, पूर्व और बाद के स्कोर, एक प्रभावशीलता मूल्यांकन।"
    }
   ]
  },
  {
   "id": "ay-appraisal",
   "code": "HRM-04",
   "title": "Form — Performance Appraisal",
   "category": "Form",
   "chapter": "HRM",
   "summary": "Annual appraisal against the job description with a development plan.",
   "elements": [
    "HRM.7"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Employee",
     "text_hi": "1. कर्मचारी"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Name",
       ""
      ],
      [
       "Designation",
       ""
      ],
      [
       "Department",
       ""
      ],
      [
       "Period",
       ""
      ],
      [
       "Appraiser",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Assessment",
     "text_hi": "2. मूल्यांकन"
    },
    {
     "type": "table",
     "cols": [
      "Area",
      "Rating",
      "Comment"
     ],
     "rows": [
      [
       "Clinical or technical competence",
       "",
       ""
      ],
      [
       "Documentation",
       "",
       ""
      ],
      [
       "Patient communication",
       "",
       ""
      ],
      [
       "Teamwork",
       "",
       ""
      ],
      [
       "Attendance",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Development plan",
     "text_hi": "3. विकास योजना"
    },
    {
     "type": "table",
     "cols": [
      "Need",
      "Action",
      "By when"
     ],
     "rows": [
      [
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: appraisal for every employee for the last year, signed by both.",
     "text_hi": "साक्ष्य: पिछले वर्ष के लिए प्रत्येक कर्मचारी का मूल्यांकन, दोनों द्वारा हस्ताक्षरित।"
    }
   ]
  },
  {
   "id": "ay-records",
   "code": "IMS-01",
   "title": "Policy and SOP — AYUSH Medical Records",
   "category": "SOP",
   "chapter": "IMS",
   "summary": "What a record contains, how it is filed, who may see it, and for how long.",
   "elements": [
    "IMS.1",
    "IMS.2"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Content",
     "text_hi": "1. सामग्री"
    },
    {
     "type": "list",
     "items": [
      "Identification and consent.",
      "The AYUSH assessment appropriate to the discipline.",
      "Therapy plan and session log.",
      "Progress notes and review decisions.",
      "Investigations.",
      "Discharge summary and advice."
     ],
     "exemplar": true,
     "items_hi": [
      "पहचान और सहमति।",
      "अनुशासन के लिए उपयुक्त AYUSH मूल्यांकन।",
      "थेरेपी योजना और सत्र लॉग।",
      "प्रगति नोट्स और समीक्षा निर्णय।",
      "जांच।",
      "डिस्चार्ज सारांश और सलाह।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Filing",
     "text_hi": "2. फाइलिंग"
    },
    {
     "type": "list",
     "items": [
      "Filed within the stated time of discharge.",
      "Assembled in the standard order and checked against the deficiency list."
     ],
     "exemplar": true,
     "items_hi": [
      "डिस्चार्ज के बताए गए समय के भीतर दायर।",
      "मानक क्रम में इकट्ठा किया गया और कमी सूची के विरुद्ध जांचा गया।"
     ]
    },
    {
     "type": "h2",
     "text": "3. Access",
     "text_hi": "3. पहुंच"
    },
    {
     "type": "table",
     "cols": [
      "Requester",
      "Permitted",
      "Approval"
     ],
     "rows": [
      [
       "Treating team",
       "Full",
       "None"
      ],
      [
       "Patient",
       "Own record",
       "Written request"
      ],
      [
       "Legal or insurer",
       "As required by law",
       "Head of institution"
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Retention",
     "text_hi": "4. प्रतिधारण"
    },
    {
     "type": "table",
     "cols": [
      "Record type",
      "Retention",
      "Destroyed by"
     ],
     "rows": [
      [
       "In-patient",
       "",
       ""
      ],
      [
       "Out-patient",
       "",
       ""
      ],
      [
       "Medico-legal",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: filing backlog within target, access log, retention schedule approved.",
     "text_hi": "साक्ष्य: लक्ष्य के भीतर फाइलिंग बैकलॉग, एक्सेस लॉग, प्रतिधारण अनुसूची अनुमोदित।"
    }
   ]
  },
  {
   "id": "ay-security",
   "code": "IMS-02",
   "title": "Policy — Data Security and Confidentiality",
   "category": "Policy",
   "chapter": "IMS",
   "summary": "Who may see what, and how a breach is handled.",
   "elements": [
    "IMS.3"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Controls",
     "text_hi": "1. नियंत्रण"
    },
    {
     "type": "list",
     "items": [
      "Role-based access, reviewed annually.",
      "Screens locked when unattended.",
      "Paper records in a locked room with a signing-out register.",
      "Backups tested for restore."
     ],
     "exemplar": true,
     "items_hi": [
      "भूमिका-आधारित पहुंच, वार्षिक रूप से समीक्षा की गई।",
      "अनुपस्थित होने पर स्क्रीन लॉक।",
      "साइन-आउट रजिस्टर के साथ एक लॉक कमरे में पेपर रिकॉर्ड।",
      "रीस्टोर के लिए बैकअप का परीक्षण किया गया।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Breach",
     "text_hi": "2. उल्लंघन"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Nature",
      "Patients affected",
      "Containment",
      "Notified to",
      "Closed"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: access list current, signing-out register used, one restore tested.",
     "text_hi": "साक्ष्य: एक्सेस सूची अद्यतित, साइन-आउट रजिस्टर का उपयोग, एक रीस्टोर का परीक्षण।"
    }
   ]
  },
  {
   "id": "ay-record-audit",
   "code": "IMS-03",
   "title": "Checklist — Medical Record Audit",
   "category": "Audit Tool",
   "chapter": "IMS",
   "summary": "Sampling and scoring of records against required contents.",
   "elements": [
    "IMS.5"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Checklist",
     "text_hi": "1. चेकलिस्ट"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Item",
      "Present",
      "Legible",
      "Signed"
     ],
     "rows": [
      [
       "1",
       "Identification",
       "",
       "",
       ""
      ],
      [
       "2",
       "Assessment in time",
       "",
       "",
       ""
      ],
      [
       "3",
       "Therapy consent",
       "",
       "",
       ""
      ],
      [
       "4",
       "Session log complete",
       "",
       "",
       ""
      ],
      [
       "5",
       "Progress notes",
       "",
       "",
       ""
      ],
      [
       "6",
       "Discharge summary",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Score",
     "text_hi": "2. स्कोर"
    },
    {
     "type": "p",
     "text": "Record the percentage complete, the commonest deficiency and the action taken.",
     "exemplar": true,
     "text_hi": "प्रतिशत पूर्ण, सबसे आम कमी और की गई कार्रवाई दर्ज करें।"
    },
    {
     "type": "evidence",
     "text": "Evidence: monthly audits for a quarter, scores trending, deficiencies fed back.",
     "text_hi": "साक्ष्य: एक तिमाही के लिए मासिक ऑडिट, स्कोर ट्रेंडिंग, कमियां फीडबैक दी गईं।"
    }
   ]
  }
 ],
 "chapterStats": {
  "AAC": {
   "standards": 10,
   "elements": 52,
   "core": 6
  },
  "COP": {
   "standards": 12,
   "elements": 62,
   "core": 10
  },
  "MOM": {
   "standards": 9,
   "elements": 52,
   "core": 8
  },
  "PRE": {
   "standards": 8,
   "elements": 49,
   "core": 11
  },
  "IPC": {
   "standards": 8,
   "elements": 40,
   "core": 11
  },
  "PSQ": {
   "standards": 7,
   "elements": 41,
   "core": 5
  },
  "ROM": {
   "standards": 6,
   "elements": 36,
   "core": 4
  },
  "FMS": {
   "standards": 7,
   "elements": 43,
   "core": 11
  },
  "HRM": {
   "standards": 12,
   "elements": 70,
   "core": 10
  },
  "IMS": {
   "standards": 7,
   "elements": 45,
   "core": 9
  }
 },
 "publisher": "National Accreditation Board for Hospitals & Healthcare Providers",
 "document": "NABH Accreditation Standards for AYUSH Hospitals, 1st Edition",
 "checked": "November 2026"
};
  if (typeof module !== "undefined" && module.exports) module.exports = PACK;
  if (root) { root.ABHILEKH_PACKS = (root.ABHILEKH_PACKS || []).concat([PACK]); }
})(typeof self !== "undefined" ? self : null);
