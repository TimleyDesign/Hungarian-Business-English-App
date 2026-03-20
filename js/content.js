/**
 * KNOWLEDGE BASE — Hungarian Business English Coach
 * Source: Hungarian_Business_Culture_Knowledge.txt
 */

const KB = {

  /* ============================================================
     MODULE 1 — Learn the Culture
     ============================================================ */
  module1: {
    topics: [
      /* --------------------------------------------------------
         TOPIC 1 — Business Communication (Parts 1 & 5)
         -------------------------------------------------------- */
      {
        id: 'communication',
        title: 'Business Communication',
        icon: '📧',
        color: '#1a2744',
        culturalExplanation: `Hungarian business culture is formal, hierarchical and relationship-driven. Hungarians tend to be reserved and professional in first meetings. Trust is built gradually and is essential before deeper business cooperation begins. Small talk is less common than in Dutch culture — Hungarians prefer to get to the point, but always within a formal framework.

As a Dutch professional, it is important to recognise the key differences: Dutch culture is direct and egalitarian, while Hungarian culture is more formal and hierarchical. Dutch professionals use first names quickly; Hungarians maintain formality for much longer. Dutch professionals are comfortable with direct disagreement; Hungarians prefer to express concerns diplomatically. Note that a "yes" does not always mean full agreement — always read between the lines.

Titles and last names are used until you are explicitly told otherwise. Always address someone as "Mr." or "Ms." followed by their last name. Seniority matters: always acknowledge the most senior person in the room first, as decisions are typically made at the top.`,
        keyPoints: [
          'Use titles and last names until explicitly invited to use first names',
          'Always acknowledge the most senior person in the room first',
          'Indirect communication is common — a "yes" does not always mean full agreement',
          'Relationship-building comes before business: trust must be established first',
          'Keep communication professional and restrained — avoid overly casual or enthusiastic styles'
        ],
        dos: [
          'Use titles (Mr./Ms./Dr.) and last names at all times',
          'Acknowledge the most senior person in the room first',
          'Follow up all important discussions in writing',
          'Structure emails with a formal greeting and closing',
          'Read between the lines — indirect signals matter'
        ],
        donts: [
          'Use first names until explicitly invited to do so',
          'Open emails with "Hi" or "Hey" — use "Dear Mr./Ms."',
          'Assume a "yes" means full agreement',
          'Use casual language, humour or colloquialisms',
          'Skip formalities — they signal respect in Hungary'
        ],
        phrases: [
          {
            phrase: 'It is a pleasure to meet you, Mr./Ms. [Last Name].',
            usage: 'First meeting',
            context: 'A formal and respectful greeting for a first encounter. Using the title and last name signals that you understand Hungarian business etiquette.'
          },
          {
            phrase: 'I would like to introduce myself — my name is [Name], representing [Company].',
            usage: 'Introduction',
            context: 'A complete, formal self-introduction. Providing your full name and company immediately establishes context and professionalism.'
          },
          {
            phrase: 'I appreciate the opportunity to discuss this matter with you.',
            usage: 'Opening communication',
            context: 'Expresses gratitude and sets a respectful, collaborative tone. Well-received in formal Hungarian business settings.'
          },
          {
            phrase: 'I look forward to building a strong working relationship with your organisation.',
            usage: 'Relationship building',
            context: 'Directly appeals to the Hungarian value of long-term relationships over short-term transactions. Use this early to signal your intentions.'
          },
          {
            phrase: 'Allow me to follow up on our previous conversation.',
            usage: 'Follow-up email / meeting',
            context: 'A formal way to reconnect after a prior interaction. More professional than "Just following up" or "Checking in".'
          }
        ]
      },

      /* --------------------------------------------------------
         TOPIC 2 — Meetings (Part 2)
         -------------------------------------------------------- */
      {
        id: 'meetings',
        title: 'Meetings',
        icon: '🤝',
        color: '#c8102e',
        culturalExplanation: `Hungarian business meetings tend to be formal and structured. There is usually a clear agenda, and deviating from it is uncommon. The most senior person often leads the meeting and has the final say. Preparation is key — arriving unprepared is seen as disrespectful.

Before the meeting: send an agenda in advance, confirm attendance formally, and prepare thoroughly. Bring printed materials if possible — physical documents are still valued in Hungarian business culture.

During the meeting: begin with a formal introduction and acknowledge the senior person first. Stick to the agenda, avoid interrupting, and present data and facts clearly. Hungarians appreciate evidence-based arguments. Do not rush and avoid casual humour — it can be seen as unprofessional. After the meeting: follow up with a written summary, confirm agreed actions in writing, and be patient — decisions may take time as they often need to pass through the hierarchy.`,
        keyPoints: [
          'Send the agenda in advance and stick to it strictly during the meeting',
          'Arrive on time — punctuality signals respect and professionalism',
          'Acknowledge the most senior person first when entering and speaking',
          'Present facts and data clearly — Hungarians value evidence-based arguments',
          'Always follow up in writing with minutes and confirmed action points'
        ],
        dos: [
          'Send the agenda in advance and stick to it',
          'Arrive on time — even a few minutes early',
          'Bring printed materials and supporting data',
          'Let the most senior person speak first',
          'Follow up with written minutes and action points'
        ],
        donts: [
          'Interrupt speakers — wait your turn',
          'Deviate from the agenda without agreement',
          'Use casual humour — it signals unprofessionalism',
          'Rush decisions or demand immediate answers',
          'Skip small formalities such as the formal opening'
        ],
        phrases: [
          {
            phrase: 'Thank you all for joining today. Shall we begin with the first item on the agenda?',
            usage: 'Opening a meeting',
            context: 'A formal and structured opening that signals preparation. Referencing the agenda immediately shows you respect the Hungarian preference for structure.'
          },
          {
            phrase: 'I would like to open this meeting by briefly outlining our objectives for today.',
            usage: 'Meeting opening',
            context: 'Sets a clear purpose from the start. Hungarians appreciate knowing the goal of a meeting before discussion begins.'
          },
          {
            phrase: 'If I may add to that point — I would like to draw your attention to the following data.',
            usage: 'Contributing to a meeting',
            context: 'Asks permission before speaking, which is respectful in a hierarchical setting, and immediately backs your contribution with evidence.'
          },
          {
            phrase: 'To summarise the key points we have discussed today — shall we confirm the agreed actions before we close?',
            usage: 'Closing a meeting',
            context: 'Combines a summary with a call to confirm decisions. In Hungarian business culture, meetings must close with clearly documented outcomes.'
          },
          {
            phrase: 'I will send a written summary of today\'s meeting by end of day.',
            usage: 'Post-meeting commitment',
            context: 'A direct commitment to follow up in writing — highly valued and expected in Hungarian business practice.'
          }
        ]
      },

      /* --------------------------------------------------------
         TOPIC 3 — Negotiations (Part 3)
         -------------------------------------------------------- */
      {
        id: 'negotiations',
        title: 'Negotiations',
        icon: '⚖️',
        color: '#2d6a4f',
        culturalExplanation: `Negotiations in Hungary are formal, patient and relationship-based. Hungarians do not respond well to high-pressure tactics or rushed decisions. They prefer a methodical approach where all details are carefully considered. Building trust before entering serious negotiations is strongly recommended.

There are five clear stages: (1) Relationship building — invest time getting to know your counterpart before discussing terms. (2) Presenting your position — be clear, factual and well-prepared with data. (3) Discussion — be patient, listen carefully and avoid aggressive tactics. (4) Concessions — make these gradually and deliberately; do not give too much too soon. (5) Agreement — confirm all terms in writing and allow time for internal approval.

Key characteristics: Hungarians pay close attention to contracts, terms and conditions. They are risk-averse and prefer safe, well-considered decisions over quick wins. The final decision is typically made by the most senior person, even if they are not the main negotiator.`,
        keyPoints: [
          'Never use high-pressure tactics — patience and respect for the process are essential',
          'Do not expect immediate decisions; allow time for internal consideration at all stages',
          'Acknowledge the other party\'s perspective before presenting your own position',
          'Make concessions gradually and link them to a condition ("provided that...")',
          'Confirm every agreement in writing — verbal commitments carry limited weight'
        ],
        dos: [
          'Prepare thoroughly with facts, data and a clear position',
          'Invest time in relationship building before discussing terms',
          'Acknowledge the other party\'s perspective before presenting yours',
          'Make concessions gradually and always attach a condition',
          'Confirm every agreement in a written, signed contract'
        ],
        donts: [
          'Use high-pressure tactics or ultimatums',
          'Expect or push for immediate decisions',
          'Bluff or exaggerate — Hungarians value honesty and precision',
          'Skip the relationship-building phase',
          'React emotionally if progress is slow or silent'
        ],
        phrases: [
          {
            phrase: 'Our objective today is to explore how we can create a mutually beneficial agreement.',
            usage: 'Opening negotiations',
            context: 'Frames the negotiation as a collaborative, win-win process from the outset — immediately signals good faith and a long-term mindset.'
          },
          {
            phrase: 'We would like to propose the following terms for your consideration.',
            usage: 'Making a proposal',
            context: 'A formal, non-imposing way to present your offer. "For your consideration" signals respect for the other party\'s right to review carefully.'
          },
          {
            phrase: 'Thank you for your proposal. We will need some time to review it internally.',
            usage: 'Responding to a proposal',
            context: 'The correct and expected response in Hungarian negotiations. Never feel pressured to respond immediately — this response is seen as professional.'
          },
          {
            phrase: 'We are willing to be flexible on [point], provided that [condition].',
            usage: 'Making a concession',
            context: 'The standard structure for concessions in formal negotiation. Linking flexibility to a condition shows strategic thinking rather than weakness.'
          },
          {
            phrase: 'I believe we have reached a solid foundation for an agreement. Shall we summarise the key terms we have agreed upon today?',
            usage: 'Closing negotiations',
            context: 'A confident but measured closing statement. Immediately proposing a summary ensures nothing is left ambiguous before the meeting ends.'
          }
        ]
      },

      /* --------------------------------------------------------
         TOPIC 4 — Hofstede Cultural Dimensions (Part 4 & 5)
         -------------------------------------------------------- */
      {
        id: 'hofstede',
        title: 'Cultural Dimensions',
        icon: '📊',
        color: '#c9a84c',
        culturalExplanation: `Geert Hofstede's cultural dimensions model provides a data-driven framework for understanding how Hungarian and Dutch business cultures differ. These differences directly affect how you should communicate, negotiate, and build relationships with Hungarian business partners.

The five key dimensions reveal that Hungary has higher Power Distance (more hierarchical), much higher Uncertainty Avoidance (more structured and risk-averse), lower Indulgence (more restrained and formal), and lower Long-term Orientation than the Netherlands. Individualism is similar in both cultures.

Understanding these dimensions allows you to adapt your professional English communication style strategically — knowing not just what to say, but why a particular tone, structure, or phrase is more effective in a Hungarian business context.`,
        keyPoints: [
          'Hungary (82) vs Netherlands (53) on Uncertainty Avoidance — always provide detailed plans and clear contracts',
          'Hungary (46) vs Netherlands (38) on Power Distance — always acknowledge hierarchy and seniority',
          'Hungary (31) vs Netherlands (68) on Indulgence — keep communication restrained and professional',
          'Both score 80 on Individualism — individual expertise is valued in both cultures',
          'Hungary (58) vs Netherlands (67) on Long-term Orientation — Hungarians balance short and long-term thinking'
        ],
        dos: [
          'Provide detailed plans and structured proposals (Uncertainty Avoidance: 82)',
          'Always acknowledge the most senior person first (Power Distance: 46)',
          'Keep communication professional and restrained (Indulgence: 31)',
          'Reference long-term partnership potential (Long-term Orientation: 58)',
          'Express individual expertise formally, not casually (Individualism: 80)'
        ],
        donts: [
          'Make vague or open-ended commitments — structure everything clearly',
          'Speak to junior staff expecting binding decisions',
          'Use enthusiastic or overly expressive language',
          'Focus only on short-term gains in your pitch',
          'Be informal even when building rapport early on'
        ],
        hofstede: [
          {
            dimension: 'Power Distance',
            hu: 46,
            nl: 38,
            implication: 'Always acknowledge the most senior person first. Decisions are made at the top — do not expect junior staff to commit.'
          },
          {
            dimension: 'Individualism',
            hu: 80,
            nl: 80,
            implication: 'Both cultures value individual achievement. However, Hungarians express this more formally — avoid team-based informality.'
          },
          {
            dimension: 'Uncertainty Avoidance',
            hu: 82,
            nl: 53,
            implication: 'Provide detailed plans, precise contracts and structured proposals. Avoid vague or open-ended commitments — these increase perceived risk.'
          },
          {
            dimension: 'Long-term Orientation',
            hu: 58,
            nl: 67,
            implication: 'Both cultures value planning. Reference long-term partnership potential to appeal to Hungarian relationship values.'
          },
          {
            dimension: 'Indulgence',
            hu: 31,
            nl: 68,
            implication: 'Keep communication professional and restrained. Avoid overly enthusiastic, casual, or expressive language — it undermines credibility.'
          }
        ],
        phrases: [
          {
            phrase: 'We greatly value the expertise and guidance of your senior team.',
            usage: 'Showing respect for hierarchy',
            context: 'Directly acknowledges the importance of seniority — appeals to Hungary\'s higher Power Distance score and signals cultural awareness.'
          },
          {
            phrase: 'We have great respect for the strong business tradition in Hungary.',
            usage: 'Building rapport',
            context: 'Shows cultural knowledge and genuine respect. Hungarians respond well to partners who acknowledge their business heritage and values.'
          },
          {
            phrase: 'I understand your perspective. However, we would like to present an alternative view.',
            usage: 'Handling disagreement diplomatically',
            context: 'Reflects Hungary\'s indirect communication style. Always acknowledge the other party\'s position before introducing a counterpoint.'
          },
          {
            phrase: 'We are committed to building a long-term partnership with your organisation.',
            usage: 'Long-term orientation',
            context: 'Appeals to the Hungarian preference for relationship-based business. Framing your intent as long-term signals reliability and seriousness.'
          },
          {
            phrase: 'We defer to your judgement on this matter.',
            usage: 'Respecting authority',
            context: 'A powerful phrase when addressing a senior decision-maker. Signals respect for hierarchy and avoids appearing to challenge authority directly.'
          }
        ]
      }
    ]
  },

  /* ============================================================
     MODULE 2 — Vocabulary & Phrases Quiz
     (Based on knowledge file: Parts 1–5 + Hofstede Model)
     ============================================================ */
  module2: {
    questions: [
      {
        type: 'mc',
        topic: 'Business Communication',
        question: 'You are meeting a Hungarian senior manager for the first time. Which greeting is most appropriate?',
        options: [
          'Hi, great to meet you!',
          'It is a pleasure to meet you, Mr. Kovács.',
          'Hey, good to finally meet you.',
          'Hello Kovács, nice to see you.'
        ],
        correct: 1,
        explanation: '"It is a pleasure to meet you, Mr. [Last Name]" is the correct formal greeting. Hungarian business culture requires titles and last names on first meeting. Casual greetings like "Hi" or "Hey" are considered disrespectful in a formal Hungarian context.'
      },
      {
        type: 'fill',
        topic: 'Negotiations',
        question: 'Complete this key concession phrase from the knowledge base:\n"We are willing to be flexible on [point], _______ that [condition]."',
        answer: 'provided',
        alternatives: ['provided'],
        hint: 'This word links your flexibility to a condition. It is more formal than "if".',
        explanation: '"Provided that" is the correct formal connector for conditional concessions. It is more precise and professional than "if", and is standard in formal business English and Hungarian negotiation contexts.'
      },
      {
        type: 'mc',
        topic: 'Cultural Dimensions (Hofstede)',
        question: 'Hungary scores 82 on Uncertainty Avoidance, while the Netherlands scores 53. What does this mean for your communication style in Hungary?',
        options: [
          'Hungarians are comfortable with vague, open-ended proposals.',
          'You should provide detailed plans, clear contracts and structured proposals.',
          'Hungarians prefer improvised, flexible discussions.',
          'You can make broad commitments and clarify details later.'
        ],
        correct: 1,
        explanation: 'Hungary\'s high Uncertainty Avoidance score (82) means Hungarians strongly prefer clear rules, structure and predictability. Always provide detailed plans, precise contracts and well-structured proposals. Avoid vague or open-ended commitments — these increase perceived risk.'
      },
      {
        type: 'mc',
        topic: 'Meetings',
        question: 'Which of the following is listed as a "Don\'t" for Hungarian business meetings?',
        options: [
          'Follow up in writing after the meeting.',
          'Show respect for seniority.',
          'Rush decisions or push for immediate answers.',
          'Bring printed materials to the meeting.'
        ],
        correct: 2,
        explanation: 'Rushing decisions or pushing for immediate answers is explicitly listed as a "Don\'t". Hungarian business culture values a methodical pace — decisions often need to move through the hierarchy. Patience is essential and signals respect for the process.'
      },
      {
        type: 'fill',
        topic: 'Meetings',
        question: 'Complete this professional phrase for closing a meeting:\n"To _______ the key points we have discussed today — shall we confirm the agreed actions before we close?"',
        answer: 'summarise',
        alternatives: ['summarise', 'summarize', 'summarize'],
        hint: 'This verb means to give a brief account of the main points.',
        explanation: '"To summarise" is the standard formal verb here. In Hungarian business culture, closing a meeting with a clear summary and confirmed action points is expected. It ensures all parties leave with the same understanding and documented commitments.'
      },
      {
        type: 'mc',
        topic: 'Cultural Dimensions (Hofstede)',
        question: 'Power Distance in Hungary (46) is higher than in the Netherlands (38). What is the key practical implication of this for a Dutch professional working in Hungary?',
        options: [
          'You can speak directly to anyone in the organisation, regardless of rank.',
          'You should always acknowledge seniority and address the most senior person first.',
          'Flat organisational structures are the norm in Hungarian companies.',
          'Junior employees are expected to lead meetings and make decisions.'
        ],
        correct: 1,
        explanation: 'Hungary\'s higher Power Distance means hierarchy and authority are respected. Always acknowledge the most senior person in the room first. In the Netherlands, speaking directly to anyone regardless of rank is normal — but in Hungary, this can be perceived as disrespectful or inappropriate.'
      },
      {
        type: 'mc',
        topic: 'Negotiations',
        question: 'According to your knowledge base, what is the correct FIRST stage of a negotiation with a Hungarian business partner?',
        options: [
          'Presenting your proposal and pricing.',
          'Signing a letter of intent.',
          'Relationship building — getting to know your counterpart before discussing terms.',
          'Requesting a formal decision from the senior stakeholder.'
        ],
        correct: 2,
        explanation: 'Relationship building is the first and most important stage of any Hungarian negotiation. Hungarians value long-term relationships over short-term transactions, and trust must be established before serious commercial discussions begin. Skipping this phase is a common mistake for Dutch professionals.'
      },
      {
        type: 'fill',
        topic: 'Business Communication',
        question: 'Complete this phrase for handling disagreement diplomatically:\n"I understand your perspective. However, we would like to present _______ view."',
        answer: 'an alternative',
        alternatives: ['an alternative', 'a different', 'another'],
        hint: 'This phrase acknowledges the other party first, then introduces a different position politely.',
        explanation: '"An alternative view" is the phrase from the knowledge base. This structure — acknowledging first, then countering — is essential in Hungarian business communication, where direct confrontation is avoided. It keeps the tone diplomatic and collaborative.'
      },
      {
        type: 'mc',
        topic: 'Cultural Dimensions (Hofstede)',
        question: 'Hungary scores 31 on the Indulgence dimension, while the Netherlands scores 68. What does this mean for your communication style?',
        options: [
          'Enthusiastic, expressive communication is well-received in Hungarian business settings.',
          'Casual conversation and humour are important for building rapport quickly.',
          'Communication should be professional and restrained — avoid overly casual or enthusiastic styles.',
          'Informal language and first names are quickly accepted in Hungary.'
        ],
        correct: 2,
        explanation: 'Hungary\'s low Indulgence score (31) indicates a more restrained and formal culture. The Netherlands\' high score (68) means Dutch professionals tend to be more expressive and open. In Hungary, always keep your communication professional and measured. Overly enthusiastic or casual communication can undermine your credibility.'
      },
      {
        type: 'mc',
        topic: 'Negotiations',
        question: 'A Hungarian partner says: "This is a strong proposal. Could you provide additional details on the delivery timeline?" What does this response most likely signal?',
        options: [
          'They are rejecting your proposal.',
          'They are genuinely interested and want more information before committing.',
          'They find your proposal too expensive.',
          'They want to end the negotiation quickly.'
        ],
        correct: 1,
        explanation: 'This response is a positive sign. It is listed in the knowledge base as a standard way of responding to a proposal in Hungarian business culture: "This is a strong proposal. Could you provide additional details on [specific point]?" Hungarians are detail-oriented and risk-averse — requesting more information means they are seriously considering your offer.'
      },

      // --- Questions 11–30 ---

      {
        type: 'mc',
        topic: 'Meetings',
        question: 'You want to contribute a point during a formal Hungarian meeting. Which opening is most appropriate?',
        options: [
          '"Actually, I think..."',
          '"If I may add to that point..."',
          '"Yeah but have you considered..."',
          '"Let me jump in here quickly."'
        ],
        correct: 1,
        explanation: '"If I may add to that point..." is directly from the knowledge base as the correct formal way to contribute in a Hungarian meeting. It asks permission before speaking, which respects the hierarchical structure of Hungarian meetings where interrupting or speaking out of turn is considered disrespectful.'
      },
      {
        type: 'fill',
        topic: 'Negotiations',
        question: 'Complete this phrase for opening a negotiation:\n"Our objective today is to explore how we can create a _______ beneficial agreement."',
        answer: 'mutually',
        alternatives: ['mutually'],
        hint: 'This adverb means "for both sides equally". It is a key word in formal negotiation language.',
        explanation: '"Mutually beneficial" is standard formal negotiation vocabulary. It frames the discussion as a cooperative process where both parties gain — which is particularly effective in Hungarian negotiations, where long-term relationships and win-win outcomes are valued over aggressive, one-sided deals.'
      },
      {
        type: 'mc',
        topic: 'Business Communication',
        question: 'Which of the following best describes how Hungarian business culture differs from Dutch business culture in terms of communication style?',
        options: [
          'Dutch culture is more formal and hierarchical than Hungarian culture.',
          'Both cultures are equally direct and use first names immediately.',
          'Dutch culture is more direct and egalitarian; Hungarian culture is more formal and hierarchical.',
          'Hungarian professionals are more comfortable with open disagreement than Dutch professionals.'
        ],
        correct: 2,
        explanation: 'This is stated directly in the knowledge base: "Dutch culture is direct and egalitarian; Hungarian culture is more formal and hierarchical." Dutch professionals use first names quickly, while Hungarians maintain formality for much longer. Dutch meetings allow open disagreement; Hungarians prefer diplomatic expression of concerns.'
      },
      {
        type: 'fill',
        topic: 'Meetings',
        question: 'Complete this phrase used when making a point in a meeting:\n"I would like to draw your _______ to the following data."',
        answer: 'attention',
        alternatives: ['attention'],
        hint: 'This is a standard formal phrase for presenting information to a group.',
        explanation: '"Draw your attention to" is a formal, professional way to present data or a new point. It is listed in the knowledge base under contributing to a meeting. It signals preparation and directs focus — both valued qualities in Hungarian business meetings.'
      },
      {
        type: 'mc',
        topic: 'Negotiations',
        question: 'In Hungarian negotiations, how should you handle making a concession?',
        options: [
          'Give a large concession immediately to show goodwill.',
          'Refuse all concessions to maintain a strong position.',
          'Make concessions gradually and deliberately, and link them to a condition.',
          'Agree to all demands quickly to close the deal faster.'
        ],
        correct: 2,
        explanation: 'The knowledge base states: "Make concessions gradually and deliberately; do not give too much too soon." Always link a concession to a condition using phrases like "provided that" or "on the condition that". This shows strategic thinking and maintains your negotiating position.'
      },
      {
        type: 'mc',
        topic: 'Cultural Dimensions (Hofstede)',
        question: 'Hungary and the Netherlands both score 80 on Individualism. What is the key implication of this for working with Hungarian professionals?',
        options: [
          'Collective decision-making and group consensus are the norm in Hungary.',
          'Individual expertise and achievement are valued — but expressed more formally in Hungary.',
          'Hungarians prefer team-based, informal collaboration over individual performance.',
          'Individual opinions are rarely shared in Hungarian business meetings.'
        ],
        correct: 1,
        explanation: 'Both countries score equally high (80) on Individualism, meaning individual achievement is valued in both cultures. However, the knowledge base notes that "Hungarians express this more formally." Individual expertise is respected — but it must be communicated through formal language and structured channels, not casual self-promotion.'
      },
      {
        type: 'fill',
        topic: 'Business Communication',
        question: 'Complete this formal follow-up phrase:\n"As discussed, I am sending you a written _______ of our meeting."',
        answer: 'summary',
        alternatives: ['summary'],
        hint: 'This noun refers to a brief written record of the key points discussed.',
        explanation: '"Written summary" is the phrase from the knowledge base (Part 5: Following up professionally). Following up with written documentation is essential in Hungarian business culture — it confirms decisions, builds trust, and creates a formal record that both parties can refer to.'
      },
      {
        type: 'mc',
        topic: 'Meetings',
        question: 'What does the knowledge base recommend bringing to a business meeting in Hungary?',
        options: [
          'Nothing — digital devices are sufficient and preferred.',
          'Printed materials if possible, as physical documents are still valued.',
          'Only a laptop and a brief verbal summary.',
          'A casual gift to build rapport before the meeting begins.'
        ],
        correct: 1,
        explanation: 'The knowledge base states: "Bring printed materials if possible — physical documents are still valued" in Hungarian business culture. This reflects Hungary\'s high Uncertainty Avoidance — having tangible, documented information reinforces credibility and professionalism.'
      },
      {
        type: 'mc',
        topic: 'Business Communication',
        question: 'A Hungarian business contact sends you a formal email. They have not invited you to use their first name. How should you address them in your reply?',
        options: [
          'Use their first name — it signals friendliness.',
          'Use "Hey [First Name]," to keep the tone light.',
          'Use their professional title and last name.',
          'Use no name at all — just begin with "Hello,".'
        ],
        correct: 2,
        explanation: 'The knowledge base is clear: "Titles and last names are used until explicitly told otherwise. Always address someone as Mr. or Ms. followed by their last name." This rule applies both in meetings and written communication. Using a first name without invitation is seen as presumptuous and disrespectful in Hungarian business culture.'
      },
      {
        type: 'fill',
        topic: 'Negotiations',
        question: 'Complete this phrase for responding professionally to a proposal:\n"We appreciate your offer. However, we would like to suggest a slight _______."',
        answer: 'adjustment',
        alternatives: ['adjustment', 'change', 'modification'],
        hint: 'This noun means a small change or modification — it is softer and more diplomatic than "correction" or "counter-offer".',
        explanation: '"A slight adjustment" is from the knowledge base as the recommended way to propose a change to a proposal. The word "slight" softens the response and avoids confrontation — critical in Hungarian negotiations where directness must be balanced with diplomacy.'
      },
      {
        type: 'mc',
        topic: 'Negotiations',
        question: 'What does the knowledge base say about the role of the most senior person in a Hungarian negotiation?',
        options: [
          'The senior person observes but does not participate in negotiations.',
          'The final decision is typically made by the most senior person, even if they are not the main negotiator.',
          'Senior people delegate all negotiation decisions to junior staff.',
          'The most senior person only becomes involved after a deal is signed.'
        ],
        correct: 1,
        explanation: '"The final decision is typically made by the most senior person, even if they are not the main negotiator." This is a key insight from the knowledge base. Even if you negotiate with a mid-level manager, do not assume they have the authority to commit. Always factor in that the final approval rests higher up in the hierarchy.'
      },
      {
        type: 'fill',
        topic: 'Business Communication',
        question: 'Complete this formal phrase for building rapport with a Hungarian partner:\n"We are committed to building a long-term _______ with your organisation."',
        answer: 'partnership',
        alternatives: ['partnership', 'relationship', 'collaboration'],
        hint: 'This noun describes a long-term professional working relationship between two organisations.',
        explanation: '"Long-term partnership" directly appeals to one of the core values of Hungarian business culture: relationship-based business. The knowledge base states that "long-term relationships are valued over short-term transactions." Using this phrase signals that you understand and share this value.'
      },
      {
        type: 'mc',
        topic: 'Meetings',
        question: 'Small talk before a Hungarian business meeting is best described as:',
        options: [
          'Extended and personal — Hungarians like to connect on a personal level first.',
          'Non-existent — Hungarians get straight to business with no pleasantries.',
          'Brief and formal — acceptable topics include travel, business news, or current events.',
          'Humorous and relaxed — light jokes help to set a comfortable tone.'
        ],
        correct: 2,
        explanation: 'The knowledge base states that small talk before meetings is "brief and formal." Acceptable topics include travel, general business conditions, and current events. Personal questions are avoided until a relationship has been established. Humour in formal meetings is specifically listed as a "Don\'t" — it can be seen as unprofessional.'
      },
      {
        type: 'mc',
        topic: 'Negotiations',
        question: 'Silence or a slow response from a Hungarian negotiating partner most likely means:',
        options: [
          'They are not interested in your proposal.',
          'They are confused by your proposal.',
          'They are taking time to consider carefully — do not interpret this as rejection.',
          'They want you to lower your price immediately.'
        ],
        correct: 2,
        explanation: 'The knowledge base explicitly states: "Do not interpret silence or slow responses as rejection." Hungarians are patient and methodical — they take time to carefully evaluate proposals before responding. Reacting to silence by making unnecessary concessions or pushing for a faster answer is a common and costly mistake.'
      },
      {
        type: 'fill',
        topic: 'Business Communication',
        question: 'Complete this phrase for showing respect for hierarchy:\n"We defer to your _______ on this matter."',
        answer: 'judgement',
        alternatives: ['judgement', 'judgment'],
        hint: 'This noun means a decision or opinion formed by an authority figure.',
        explanation: '"We defer to your judgement" is listed in the knowledge base under "Showing respect for hierarchy." It is a powerful phrase when addressing a senior decision-maker — it signals that you respect their authority and are not trying to challenge or bypass them, which is critical in Hungary\'s hierarchical business culture.'
      },
      {
        type: 'mc',
        topic: 'Business Communication',
        question: 'Which phrase is the most appropriate way to introduce yourself and your colleagues in a formal Hungarian business setting?',
        options: [
          '"Hi everyone, I\'m [Name] and this is my team."',
          '"Allow me to introduce myself and my colleagues."',
          '"We\'re from [Company] — nice to meet you all!"',
          '"You can call me [First Name] — I hate formalities."'
        ],
        correct: 1,
        explanation: '"Allow me to introduce myself and my colleagues" is listed directly in the knowledge base (Part 5) as a formal group introduction. "Allow me to" is a formal, permission-seeking opener that sets a respectful tone. Casual phrases like "Hi everyone" or "You can call me..." are inappropriate in formal Hungarian business settings.'
      },
      {
        type: 'mc',
        topic: 'Negotiations',
        question: 'Which of the following is listed as a key "Don\'t" for negotiations in Hungarian business culture?',
        options: [
          'Confirm all agreements in writing.',
          'Be consistent and follow through on commitments.',
          'Bluff or exaggerate your position to gain leverage.',
          'Show patience and respect for the process.'
        ],
        correct: 2,
        explanation: 'The knowledge base explicitly lists "Do not bluff or exaggerate — Hungarians value honesty and precision" as a key Don\'t. Hungarians are detail-oriented and thorough — they will often verify claims independently. If they discover an exaggeration, it will severely damage trust and likely end the business relationship.'
      },
      {
        type: 'fill',
        topic: 'Meetings',
        question: 'Complete this phrase used when opening a meeting:\n"I would like to open this meeting by briefly _______ our objectives for today."',
        answer: 'outlining',
        alternatives: ['outlining', 'stating', 'presenting'],
        hint: 'This verb means to give a brief overview or summary of something at the start.',
        explanation: '"Outlining our objectives" is the phrase from the knowledge base. Starting a meeting by outlining its purpose is a mark of preparation — highly valued in Hungarian business culture where structure and agendas are strictly observed. It also ensures all participants know what is expected before discussion begins.'
      },
      {
        type: 'mc',
        topic: 'Cultural Dimensions (Hofstede)',
        question: 'Based on the Hofstede Long-term Orientation scores (Hungary 58, Netherlands 67), what is the most effective approach when presenting a business proposal to a Hungarian partner?',
        options: [
          'Focus only on immediate short-term returns and quick wins.',
          'Reference long-term partnership potential while supporting claims with data.',
          'Avoid discussing the future — focus only on the current deal.',
          'Emphasise that decisions need to be made today to secure the offer.'
        ],
        correct: 1,
        explanation: 'Hungary\'s moderate Long-term Orientation score (58) means Hungarians balance short and long-term thinking. The knowledge base recommends referencing "long-term partnership potential." Combined with Hungary\'s high Uncertainty Avoidance, supporting all claims with solid data further strengthens your proposal and builds confidence.'
      },
      {
        type: 'mc',
        topic: 'Business Communication',
        question: 'Which of the following is a key characteristic of indirect communication in Hungarian business culture?',
        options: [
          'Hungarians always say exactly what they mean with no ambiguity.',
          'A "yes" does not always mean full agreement — you must read between the lines.',
          'Hungarians use sarcasm frequently to signal disagreement.',
          'Written communication is considered too indirect and is avoided.'
        ],
        correct: 1,
        explanation: 'The knowledge base states: "Indirect communication: Hungarians may avoid direct confrontation. A \'yes\' does not always mean full agreement — read between the lines." This is a critical insight for Dutch professionals, who are used to direct communication. In Hungary, positive-sounding responses may carry hidden reservations that emerge later in the process.'
      },
      {
        type: 'fill',
        topic: 'Negotiations',
        question: 'Complete this phrase for closing a negotiation positively:\n"We look forward to _______ this agreement and beginning our collaboration."',
        answer: 'formalising',
        alternatives: ['formalising', 'formalizing', 'finalising', 'finalizing'],
        hint: 'This verb means to make something official, typically through a written contract.',
        explanation: '"Formalising this agreement" is from the knowledge base as a closing phrase for negotiations. The emphasis on formalisation reflects Hungary\'s high Uncertainty Avoidance — everything must be official and documented. "Beginning our collaboration" also signals a long-term relationship orientation, which resonates strongly with Hungarian business values.'
      }
    ]
  },

  /* ============================================================
     MODULE 3 — Simulate a Conversation
     ============================================================ */
  module3: {
    scenarios: [
      {
        id: 'opening-meeting',
        title: 'Opening a Meeting',
        icon: '📋',
        description: 'Practice opening a formal business meeting with a Hungarian partner. Focus on structure, punctuality acknowledgement, and agenda management.',
        partner: { name: 'Dr. Varga', title: 'Head of Business Development, Budapest', initials: 'V' },
        exchanges: [
          {
            partnerMessage: 'Good morning. Thank you for making the journey. I trust your travel was without difficulty. Shall we begin?',
            suggestions: [
              'Good morning, Dr. Varga. Thank you for receiving us. I would like to open this meeting by briefly outlining our objectives for today.',
              'Good morning. The journey was smooth, thank you. I appreciate the opportunity to discuss this matter with you. Shall we proceed with the agenda?',
              'Good morning, Dr. Varga. It is a pleasure to meet you. Yes — thank you all for joining today. Shall we begin with the first item on the agenda?'
            ]
          },
          {
            partnerMessage: 'Very well. I have reviewed your agenda. I would like to suggest we begin with item two — the financial overview — as our CFO has a time constraint this morning. Does that suit you?',
            suggestions: [
              'Of course, Dr. Varga. I am flexible on the order. Before we proceed to item two, may I confirm that item one will be addressed later in the meeting?',
              'That is perfectly acceptable. I am happy to adjust the sequence to accommodate your team\'s schedule.',
              'Certainly. I would like to direct a brief question to your CFO at that point, if I may, as the lead on this matter.'
            ]
          },
          {
            partnerMessage: 'Thank you. I would like to draw your attention to a concern I have with the proposed timeline. Could you elaborate on the delivery schedule?',
            suggestions: [
              'Of course. I would like to draw your attention to the following data, which outlines each phase. We have prepared a detailed overview of the timeline, which I would like to walk you through.',
              'Certainly, Dr. Varga. Based on our research, we believe the proposed schedule is feasible. I can provide full supporting documentation after this meeting.',
              'Thank you for raising that point. If I may add — the timeline accounts for your internal review process. I will send a written summary with the full breakdown by end of day.'
            ]
          },
          {
            partnerMessage: 'That is helpful. We will need to review this internally before we can confirm our position. I propose we schedule a follow-up meeting.',
            suggestions: [
              'Of course. I fully understand. I will send a written summary of today\'s meeting by end of day. Could you confirm your availability so we can schedule the follow-up in advance?',
              'That is perfectly reasonable. As discussed, I will follow up with a written summary and a revised timeline document. We look forward to your feedback at your earliest convenience.',
              'Certainly, Dr. Varga. I will confirm all agreed actions in writing today. Please let me know a suitable date — we are fully flexible to accommodate your schedule.'
            ]
          }
        ]
      },
      {
        id: 'negotiation',
        title: 'Conducting a Negotiation',
        icon: '⚖️',
        description: 'Navigate a formal negotiation with a detail-oriented Hungarian procurement director. Use structured, evidence-based language.',
        partner: { name: 'Ms. Fekete', title: 'Procurement Director, Magyar Kft.', initials: 'F' },
        exchanges: [
          {
            partnerMessage: 'Thank you for presenting your proposal. Our objective today is to explore how we can create a mutually beneficial agreement. However, I must be candid — your pricing is above what we had anticipated. How do you respond?',
            suggestions: [
              'Thank you for your candour, Ms. Fekete. I appreciate the opportunity to discuss this matter. Our pricing reflects the full scope of what we deliver. Based on our research, we believe this approach is beneficial for both parties — I would like to walk you through the details.',
              'I understand your perspective. However, we would like to present an alternative view — our proposal includes elements that go beyond a standard offering. I am happy to provide additional detail.',
              'We are pleased to present our full proposal and look forward to your feedback. Could you specify which elements of the pricing are of greatest concern, so we can respond precisely?'
            ]
          },
          {
            partnerMessage: 'We appreciate your explanation. We have great respect for what your organisation offers. However, price remains a significant factor. What flexibility does your organisation have?',
            suggestions: [
              'We are willing to be flexible on the annual fee, provided that we can agree on a two-year contract. This would be mutually beneficial and allow us to adjust our commercial structure accordingly.',
              'We can certainly explore the commercial terms further. In the interest of moving forward, we would be prepared to adjust our position on pricing, on the condition that we revisit the service scope together.',
              'I acknowledge your position and would like to suggest a slightly different approach — a phased pricing structure that reflects your commitment level. Could we explore that as a middle ground?'
            ]
          },
          {
            partnerMessage: 'A two-year structure is something we could consider. We would require detailed documentation of the deliverables and a clear contract before any commitment. Is that acceptable?',
            suggestions: [
              'That is entirely acceptable, Ms. Fekete. We welcome that requirement. We will prepare a detailed written proposal with full deliverables and proposed contract terms. Could you indicate a preferred timeline for receiving this documentation?',
              'Of course. We can accommodate that request. We will confirm all agreed terms in writing and provide the full contract documentation for your legal team\'s review.',
              'Certainly. We value precision and are committed to providing full transparency. I will ensure our legal and commercial teams prepare thorough documentation aligned with your requirements.'
            ]
          },
          {
            partnerMessage: 'That is a constructive approach. I believe we have reached a solid foundation for an agreement. We will need time for internal approval. We look forward to your written proposal.',
            suggestions: [
              'I am glad to hear that, Ms. Fekete. Shall we summarise the key terms we have agreed upon today before we close? I will then prepare a formal written proposal reflecting everything we have discussed.',
              'Thank you. We look forward to formalising this agreement and beginning our collaboration. I will send a comprehensive written summary of today\'s meeting by end of day.',
              'That is very encouraging. We are committed to building a long-term partnership with your organisation. I will follow up with the full proposal and confirm all agreed actions in writing today.'
            ]
          }
        ]
      },
      {
        id: 'closing-deal',
        title: 'Closing a Deal',
        icon: '🤝',
        description: 'Practice the formal English used to close and formalise a business agreement with a Hungarian Managing Director.',
        partner: { name: 'Mr. Horváth', title: 'Managing Director, Horváth & Partners', initials: 'H' },
        exchanges: [
          {
            partnerMessage: 'We have reviewed your proposal in full. The board is satisfied with the terms as presented. We are ready to move forward. How would you like to proceed?',
            suggestions: [
              'That is excellent news, Mr. Horváth. I would like to propose we proceed to formalising the agreement. I will arrange for our legal team to prepare the contract documentation and will follow up in writing today.',
              'We are very pleased to hear that. On behalf of our organisation, I would like to welcome you as our partner. I propose we confirm the agreed terms in writing and begin the contract process promptly.',
              'Thank you, Mr. Horváth. I look forward to building a strong working relationship with your organisation. Shall we summarise the key terms we have agreed upon before moving to the contract stage?'
            ]
          },
          {
            partnerMessage: 'We prefer our legal team to draft the initial contract — this is our standard procedure. I hope that is acceptable.',
            suggestions: [
              'That is entirely acceptable, Mr. Horváth. We are happy to work from your draft. Please find attached — after this meeting — the summary of agreed terms for your team\'s reference. Could you indicate a timeline for the initial draft?',
              'Of course. That is a perfectly standard procedure. We defer to your process. Please have your team contact ours directly — we will ensure a prompt and thorough review on our side.',
              'Certainly. We welcome that approach. As discussed, I will send a written summary of today\'s meeting and the agreed terms by end of day to support your legal team\'s drafting process.'
            ]
          },
          {
            partnerMessage: 'Very good. One final point — I would like to confirm the implementation start date. We had discussed the first of next month. Is that still workable?',
            suggestions: [
              'Confirmed, Mr. Horváth. The first of next month remains workable on our side. Subject to the contract being signed in a timely manner, we are fully prepared to commence on that date. I will flag this as a critical milestone in our project plan.',
              'That date is confirmed on our side. I would suggest we include it formally in the contract to ensure full alignment between both teams. I will also confirm it in my written follow-up today.',
              'The first of next month is absolutely workable. We have allocated the necessary resources and will ensure everything is in place ahead of the commencement date. I look forward to a smooth start.'
            ]
          },
          {
            partnerMessage: 'Excellent. I look forward to a productive and long-lasting partnership. I believe this agreement will be of considerable benefit to both our organisations.',
            suggestions: [
              'As do I, Mr. Horváth. We are committed to building a long-term partnership with your organisation and to delivering on every commitment we have made. Thank you for your time, professionalism, and trust in our proposal.',
              'Thank you, Mr. Horváth. We look forward to formalising this agreement and beginning our collaboration. We are fully committed to a partnership founded on reliability, transparency and mutual respect.',
              'I share your confidence entirely. We greatly value the opportunity to work with your organisation and are committed to a strong working relationship for the long term. Thank you very much.'
            ]
          }
        ]
      }
    ]
  },

  /* ============================================================
     MODULE 4 — Culture Dilemmas
     ============================================================ */
  module4: {
    dilemmas: [
      {
        id: 1,
        topic: 'Punctuality',
        hofstedeDimension: 'Uncertainty Avoidance (HU: 82)',
        scenario: 'You are travelling to Budapest for an important first meeting with a potential Hungarian business partner, Mr. Horváth. Due to unexpected traffic, you realise you will arrive approximately 12 minutes late.',
        question: 'What is the most appropriate course of action?',
        options: [
          'Arrive late, walk in quietly, and give a brief apology when you sit down.',
          'Call Mr. Horváth\'s office immediately, apologise formally, explain the reason, and give an updated arrival time.',
          'Send a quick WhatsApp message: "Stuck in traffic, sorry — be there soon!"',
          'Arrive late and say nothing — minor delays are a normal part of business.'
        ],
        correct: 1,
        dutchTrap: 0,
        dutchTrapNote: 'Dutch culture is relatively relaxed about minor delays. A brief apology on arrival is usually sufficient. This approach will seriously damage your credibility in Hungary.',
        explanation: 'In Hungarian business culture, punctuality is non-negotiable and is seen as a direct signal of respect. Arriving late without prior formal notice is considered disrespectful — particularly in a first meeting. A telephone call (not a WhatsApp message) is required: apologise formally, provide a reason, and give a revised arrival time. A brief apology on arrival alone (option A) is not sufficient. Saying nothing (option D) would cause serious reputational damage.',
        hofstedeNote: 'Hungary\'s high Uncertainty Avoidance score (82) means reliability and predictability are deeply valued. Disrupting an agreed schedule signals unreliability — a major red flag in Hungarian business culture.'
      },
      {
        id: 2,
        topic: 'Hierarchy & Names',
        hofstedeDimension: 'Power Distance (HU: 46)',
        scenario: 'You are in your third meeting with Mr. Fekete, a senior Hungarian procurement director. During a coffee break, he says to you: "Please — call me Gábor."',
        question: 'How do you respond, and what changes in your overall communication style?',
        options: [
          'Thank him, start using "Gábor" in all contexts, and adopt a generally more relaxed, casual tone throughout.',
          'Politely decline — switching to first names feels too informal and you prefer to maintain distance.',
          'Thank him and use his first name when speaking directly to him, but keep all other communication formal.',
          'Start using first names with all your Hungarian contacts immediately — if one invited it, others will too.'
        ],
        correct: 2,
        dutchTrap: 0,
        dutchTrapNote: 'Dutch professionals typically treat a first-name invitation as a signal to become generally more informal. In Hungary, this is a mistake — the invitation is personal and specific, not a general shift in register.',
        explanation: 'When a Hungarian business contact invites you to use their first name, it is a meaningful gesture that signals growing trust. However, it is an invitation to use their first name only — not a signal to become casual in your overall communication. All emails, proposals and formal exchanges should remain fully professional. Never extend this informality to other Hungarian contacts who have not explicitly invited it.',
        hofstedeNote: 'Hungary\'s Power Distance (46) means hierarchy and formality are maintained even as personal relationships develop. The invitation to use a first name is a relationship milestone, not a cultural reset.'
      },
      {
        id: 3,
        topic: 'Disagreement in Meetings',
        hofstedeDimension: 'Indulgence (HU: 31)',
        scenario: 'During a formal meeting, the most senior Hungarian person present — Dr. Varga — states something that you believe is factually incorrect regarding your industry. Your data clearly supports a different conclusion.',
        question: 'What is the most appropriate way to handle this?',
        options: [
          'Immediately and directly correct Dr. Varga in front of the group: "Actually, that is not correct — the data shows..."',
          'Say nothing during the meeting. Raise the issue privately with Dr. Varga afterwards or in a follow-up email.',
          'Raise the point diplomatically: "With respect, I would like to draw attention to some data that presents a slightly different picture."',
          'Ask a junior colleague to raise the correction so you avoid direct confrontation with a senior.'
        ],
        correct: 2,
        dutchTrap: 0,
        dutchTrapNote: 'Dutch professionals are culturally comfortable with direct, open disagreement regardless of seniority. In Hungary, publicly correcting a senior person is seen as deeply disrespectful and will damage the relationship.',
        explanation: 'In Hungarian business culture, openly contradicting a senior person in front of others is considered disrespectful and confrontational. The correct approach is to raise the point diplomatically — acknowledging their position first, then introducing your data as a complementary perspective rather than a correction. This preserves face for Dr. Varga while still presenting the accurate information. The phrase "With respect, I would like to draw attention to..." is directly from the knowledge base for this purpose.',
        hofstedeNote: 'Hungary\'s low Indulgence score (31) reflects a restrained, formal culture where emotional control and deference to authority are valued. Public confrontation — even when factually justified — is seen as a loss of professional composure.'
      },
      {
        id: 4,
        topic: 'Negotiation — Silence',
        hofstedeDimension: 'Uncertainty Avoidance (HU: 82)',
        scenario: 'You have presented your proposal to a Hungarian partner. After your presentation, they say they will review it internally. Three business days pass with no response. You have not heard anything.',
        question: 'What does this silence most likely signal, and how should you respond?',
        options: [
          'They are not interested. You should follow up with a significantly reduced price to re-engage them.',
          'They are considering the proposal carefully. Send a polite, formal follow-up email after five business days.',
          'Something has gone wrong. Call immediately and ask directly whether there is a problem.',
          'The silence means they are ready to sign. Send the contract and push for a quick close.'
        ],
        correct: 1,
        dutchTrap: 2,
        dutchTrapNote: 'Dutch professionals are direct communicators and often interpret silence as a problem. Calling immediately to ask "is there a problem?" signals impatience and distrust — both very damaging in a Hungarian business context.',
        explanation: 'The knowledge base states explicitly: "Do not interpret silence or slow responses as rejection." Hungarian decision-making is methodical and often requires internal approval through multiple levels of hierarchy. Three days is not unusual — it is part of the process. A polite, formal follow-up email after five business days is appropriate. Calling to ask if something is wrong signals impatience and a lack of trust in their process.',
        hofstedeNote: 'Hungary\'s high Uncertainty Avoidance (82) means decisions go through careful internal review. This takes time. Patience is not just politeness — it is a strategic requirement.'
      },
      {
        id: 5,
        topic: 'Hierarchy — Decision Authority',
        hofstedeDimension: 'Power Distance (HU: 46)',
        scenario: 'After several rounds of negotiation, a Hungarian mid-level manager named Ms. Balogh tells you: "This all looks good to me — I think we can move forward." You have been negotiating exclusively with her for three weeks.',
        question: 'What should you do next?',
        options: [
          'Treat her confirmation as a binding commitment and begin preparing contracts immediately.',
          'Thank her and ask when you can expect formal confirmation from the senior decision-maker before proceeding.',
          'Ask her to send an email confirming the agreement so you have it in writing.',
          'Announce the deal internally at your company as closed.'
        ],
        correct: 1,
        dutchTrap: 0,
        dutchTrapNote: 'In the Netherlands, a manager with negotiating authority typically has the power to commit. Dutch professionals often treat mid-level confirmation as binding. In Hungary, this assumption can lead to serious misunderstandings.',
        explanation: 'The knowledge base states: "The final decision is typically made by the most senior person, even if they are not the main negotiator." Ms. Balogh\'s positive response is encouraging, but she likely does not have the authority to commit the organisation. Always confirm that the senior decision-maker has approved before treating any agreement as final. Preparing contracts or announcing a closed deal at this stage is premature.',
        hofstedeNote: 'Hungary\'s Power Distance (46) — higher than the Netherlands (38) — means authority and decision-making are concentrated at the top. A manager\'s enthusiasm does not equal organisational commitment.'
      },
      {
        id: 6,
        topic: 'Relationship Building',
        hofstedeDimension: 'Long-term Orientation (HU: 58)',
        scenario: 'You have a conference call scheduled with a new Hungarian business contact, Mr. Szabó. You have 45 minutes. You want to make the most of the time and get straight to the commercial proposal, which is well-prepared.',
        question: 'How should you structure the call?',
        options: [
          'Get straight to the proposal — the preparation speaks for itself and Hungarians respect efficiency.',
          'Spend the entire call on small talk and relationship building, leaving the proposal for next time.',
          'Open with a brief formal introduction, spend 10–15 minutes building rapport, then present the proposal.',
          'Send the full proposal by email before the call and use the call only for questions.'
        ],
        correct: 2,
        dutchTrap: 0,
        dutchTrapNote: 'Dutch business culture values efficiency and directness. Getting straight to the point is seen as respectful of someone\'s time. In Hungary, skipping relationship building signals that you see the contact as a transaction, not a partner.',
        explanation: 'The knowledge base states: "Relationship building — invest time in getting to know your counterpart before discussing terms." This is the first and most important stage of any Hungarian business interaction. Jumping straight into a commercial proposal in a first call signals that you prioritise the deal over the relationship — a significant cultural misstep. A 10–15 minute investment in rapport-building before the proposal is not wasted time; it is strategically essential.',
        hofstedeNote: 'Hungary\'s Long-term Orientation (58) reflects a preference for relationship-based business over short-term transactions. Trust is built before business is done — not the other way around.'
      },
      {
        id: 7,
        topic: 'Negotiations — Concessions',
        hofstedeDimension: 'Uncertainty Avoidance (HU: 82)',
        scenario: 'During a negotiation, your Hungarian partner pushes back on your pricing and asks for a 15% reduction. You have some flexibility in your pricing, and you want to show goodwill to move things forward.',
        question: 'What is the most effective response?',
        options: [
          'Immediately agree to the 15% reduction to show goodwill and close the deal quickly.',
          'Refuse entirely — any concession signals weakness in a negotiation.',
          'Offer a 10% reduction, unconditionally, as a gesture of goodwill.',
          'Indicate you can offer some flexibility on pricing, provided they commit to a longer contract term.'
        ],
        correct: 3,
        dutchTrap: 0,
        dutchTrapNote: 'Dutch negotiators often make goodwill concessions to maintain a positive atmosphere. In Hungary, an unconditional concession can be interpreted as a sign that your original price was inflated — and may invite further pressure.',
        explanation: 'The knowledge base states: "Make concessions gradually and deliberately; do not give too much too soon." Every concession should be linked to a condition: "We are willing to be flexible on [point], provided that [condition]." This preserves your negotiating position, signals strategic thinking, and prevents the impression that your original pricing had no basis. An immediate, unconditional concession (options A or C) undermines your credibility.',
        hofstedeNote: 'Hungary\'s high Uncertainty Avoidance (82) means Hungarians want to understand the logic behind every number. A conditional concession provides that logic and makes the revised offer feel more credible.'
      },
      {
        id: 8,
        topic: 'Written Agreements',
        hofstedeDimension: 'Uncertainty Avoidance (HU: 82)',
        scenario: 'After a productive final negotiation meeting, your Hungarian partner says: "I think we are in agreement on all the key points. We have a deal." You shake hands warmly. No contract has been signed yet.',
        question: 'How do you proceed?',
        options: [
          'The handshake confirms the deal. Begin implementation immediately.',
          'Send a formal email the same day summarising all agreed terms, and initiate the contract drafting process.',
          'Wait for them to contact you — they said the deal is done, so the next move is theirs.',
          'Announce the partnership publicly to create positive momentum before the contract is signed.'
        ],
        correct: 1,
        dutchTrap: 0,
        dutchTrapNote: 'In Dutch business culture, a verbal agreement between two parties is generally taken as a reliable commitment. Acting on it before formal documentation is common. In Hungary, verbal agreements carry very limited practical weight.',
        explanation: 'The knowledge base is explicit: "Formal agreements: everything agreed upon should be documented in writing." A verbal confirmation — even a warm handshake — is not a binding commitment in Hungarian business practice. The correct action is to immediately send a written summary of all agreed terms and initiate contract drafting. Beginning implementation or making public announcements before signing exposes you to serious risk.',
        hofstedeNote: 'Hungary\'s very high Uncertainty Avoidance (82) means written, signed contracts are essential. They reduce ambiguity, define accountability, and are the only form of agreement that is taken seriously in a formal Hungarian business context.'
      },
      {
        id: 9,
        topic: 'Meeting Preparation',
        hofstedeDimension: 'Uncertainty Avoidance (HU: 82)',
        scenario: 'You are preparing for an important meeting with a Hungarian company. You have a clear understanding of your own proposal but have not had time to research their company, industry position, or recent news in detail.',
        question: 'What should you do?',
        options: [
          'Attend the meeting anyway — your proposal is strong and you can learn about them during the discussion.',
          'Postpone the meeting until you have had sufficient time to prepare thoroughly.',
          'Prepare a strong presentation but acknowledge at the start that you are still learning about their business.',
          'Prepare as thoroughly as possible before the meeting, even if it means working late the night before.'
        ],
        correct: 3,
        dutchTrap: 0,
        dutchTrapNote: 'Dutch professionals are often comfortable with a more exploratory, discovery-based first meeting. Admitting you are "still learning" can even seem refreshingly honest in the Netherlands. In Hungary, it signals a lack of respect and seriousness.',
        explanation: 'The knowledge base states: "Preparation is key — arriving unprepared is seen as disrespectful." Hungarians respect expertise and thorough preparation above almost everything else. Attending a meeting without proper research on your counterpart signals that you do not value their time or the relationship. If a postponement is possible, it is better than attending underprepared. If not, prepare as much as possible before going.',
        hofstedeNote: 'Uncertainty Avoidance (HU: 82): Hungarians reduce uncertainty by being thoroughly prepared and expecting the same from their partners. Lack of preparation is not seen as flexibility — it is seen as a risk factor.'
      },
      {
        id: 10,
        topic: 'Communication Style',
        hofstedeDimension: 'Indulgence (HU: 31)',
        scenario: 'You have just closed a deal with a Hungarian partner after several months of negotiation. You are genuinely excited and want to express this in your closing email. You write: "This is absolutely fantastic news! We are SO excited to work with you and can\'t wait to get started!!"',
        question: 'Is this an appropriate closing email for a Hungarian business partner?',
        options: [
          'Yes — expressing genuine enthusiasm strengthens the relationship and shows commitment.',
          'Partially — the excitement is fine, but the exclamation marks are unnecessary.',
          'No — the tone is too casual and enthusiastic for a formal Hungarian business context.',
          'Yes — after months of negotiation, an informal celebratory tone is expected and welcomed.'
        ],
        correct: 2,
        dutchTrap: 0,
        dutchTrapNote: 'Dutch professionals are often expressive and open — sharing genuine excitement is seen as authentic and relationship-building. In Hungary, the same message reads as unprofessional and overly informal.',
        explanation: 'Hungary\'s low Indulgence score (31) indicates a restrained, formal culture where professional communication remains measured even in positive moments. "Absolutely fantastic", "SO excited", "can\'t wait", and double exclamation marks are all inappropriate in formal Hungarian business correspondence. A professional alternative: "We are very pleased to confirm this agreement and look forward to a productive and long-term collaboration." This conveys the same positive intent in an appropriately formal register.',
        hofstedeNote: 'Indulgence (HU: 31 vs NL: 68): The Netherlands has a high Indulgence score — expressive, enthusiastic communication is natural. Hungary\'s low score means emotional restraint is the professional norm. The same enthusiasm that builds rapport in the Netherlands can undermine credibility in Hungary.'
      },
      {
        id: 11,
        topic: 'Agenda & Meeting Structure',
        hofstedeDimension: 'Uncertainty Avoidance (HU: 82)',
        scenario: 'You are facilitating a meeting with a Hungarian delegation. Midway through, an interesting side discussion develops that is relevant but not on the agenda. The Hungarian participants seem engaged in the discussion.',
        question: 'What should you do as the meeting facilitator?',
        options: [
          'Let the discussion continue — engagement is more important than the agenda.',
          'Immediately shut down the discussion and return strictly to the agenda.',
          'Acknowledge the point, note it for follow-up, and politely steer back to the current agenda item.',
          'Abandon the agenda entirely and let the meeting run organically.'
        ],
        correct: 2,
        dutchTrap: 0,
        dutchTrapNote: 'Dutch meetings often allow organic discussions to develop — the agenda is a guide, not a rule. This flexibility is valued as being responsive. In Hungary, abandoning the agenda signals poor preparation and weak facilitation.',
        explanation: 'Hungarian meetings follow a strict agenda — deviating from it without agreement is seen as unprofessional. However, completely shutting down an engaged discussion can also be abrupt. The correct approach is to acknowledge the point positively, note it for the written follow-up, and redirect the meeting to the current agenda item. This respects both the structure and the participants. The phrase "Could we return to that point once we have addressed the current item?" is directly from the knowledge base for this scenario.',
        hofstedeNote: 'Uncertainty Avoidance (HU: 82): A clear structure and agenda reduce uncertainty. Unexpectedly abandoning the agenda — even for a good reason — increases discomfort and signals that you are not in control of the process.'
      },
      {
        id: 12,
        topic: 'Small Talk',
        hofstedeDimension: 'Indulgence (HU: 31)',
        scenario: 'You arrive at the offices of a Hungarian business partner for a first meeting. While waiting for the senior manager to join, you are seated with two junior Hungarian colleagues. You want to break the ice with some small talk.',
        question: 'Which topic is most appropriate for this situation?',
        options: [
          'Ask about their personal lives — family, weekend plans, hobbies.',
          'Make a joke about Hungarian stereotypes you have heard to show you have done some cultural research.',
          'Comment on your journey or travel to Budapest, or ask a general question about the current business climate.',
          'Jump straight into discussing the agenda to show you are focused and prepared.'
        ],
        correct: 2,
        dutchTrap: 0,
        dutchTrapNote: 'Dutch professionals are relatively comfortable with personal questions and direct humour as icebreakers. Both can feel invasive or inappropriate in a formal first meeting in Hungary.',
        explanation: 'The knowledge base states that small talk before meetings in Hungary is "brief and formal." Acceptable topics include travel, general business news, or current events. Personal questions (family, hobbies) are reserved for relationships that have already been established. Jokes — especially about cultural stereotypes — risk being seen as disrespectful. Jumping straight into the agenda (option D) skips the expected social formality, which also signals poor cultural awareness.',
        hofstedeNote: 'Indulgence (HU: 31): Hungarian culture is more reserved and formal. Small talk serves a social function, but it follows clear unwritten rules. Keeping it neutral and brief is the safest and most professional approach in a first meeting.'
      }
    ]
  }

};
