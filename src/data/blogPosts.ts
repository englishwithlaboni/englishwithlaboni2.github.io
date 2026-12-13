export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  tip?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  excerpt: string;
  date: string;
  isoDate: string;
  readTime: string;
  category: 'Study Tips' | 'Writing' | 'Literature' | 'Grammar' | 'Exam Prep';
  keywords: string[];
  image: string;
  imageAlt: string;
  intro: string;
  sections: BlogSection[];
  conclusion: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'mastering-reading-comprehension-strategies',
    title: 'Mastering Reading Comprehension: Strategies for Success',
    metaDescription:
      'Proven reading comprehension strategies for CBSE, ICSE, ISC, and BA English Honours students. Learn active reading, inference skills, and time management tips from Laboni.',
    excerpt:
      "Discover effective techniques to improve your reading speed, accuracy, and understanding of complex texts. Whether you're preparing for board exams or tackling BA Honours literature, these strategies will help you read smarter, not harder.",
    date: 'March 15, 2026',
    isoDate: '2026-03-15',
    readTime: '6 min read',
    category: 'Study Tips',
    keywords: [
      'reading comprehension strategies',
      'CBSE unseen passage tips',
      'ICSE English comprehension',
      'improve reading speed and accuracy',
      'English tuition Delhi NCR',
    ],
    image:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1000&auto=format&fit=crop',
    imageAlt:
      'Student studying reading comprehension passages with highlighted notes and open textbooks',
    intro:
      'Unseen passages carry significant weight in CBSE, ICSE, ISC, and IB English exams—yet many students lose easy marks because they read passively. Reading comprehension is not about reading every word twice; it is about reading with purpose, recognizing structure, and locating evidence quickly.',
    sections: [
      {
        heading: '1. Preview the Questions Before Reading the Passage',
        paragraphs: [
          'Before diving into a dense 600-word passage, spend 45 seconds skimming the questions. This primes your brain to spot dates, names, tone shifts, and central arguments as you read.',
          'Avoid reading the multiple-choice options during this preview—focus only on the question stems so your interpretation stays grounded in the text rather than distractors.',
        ],
        tip: 'Underline keywords in each question (such as "primary reason", "contrast", or "author’s tone") to know whether you need a literal fact or an inference.',
      },
      {
        heading: '2. Practice Active Reading and Paragraph Mapping',
        paragraphs: [
          'Every well-written paragraph has a job: it introduces a claim, offers an example, presents a counter-argument, or draws a conclusion. As you finish each paragraph, jot a two-to-three-word margin summary in your head or lightly in pencil.',
        ],
        bullets: [
          'Focus on the first and last sentences of each paragraph to grasp the main idea.',
          'Watch transition words like "however", "nevertheless", "consequently", and "in contrast"—exam questions frequently target these turning points.',
          'Distinguish between what the author believes and what the author is quoting from someone else.',
        ],
      },
      {
        heading: '3. Answer Inference and Vocabulary Questions Using Context',
        paragraphs: [
          'Students often panic when they encounter an unfamiliar word in a vocabulary question. Instead of guessing from memory, re-read the sentence before and after the word, cover the word, and substitute your own simple phrase that fits the meaning.',
          'For inference questions, remember the golden rule of comprehension: the right answer must be logically supported by the passage without making wild outside assumptions.',
        ],
      },
      {
        heading: '4. Build Daily Reading Stamina',
        paragraphs: [
          'Just like a sport, reading fluency improves with consistent daily practice. Spending just 15 minutes a day reading editorials, short essays, or quality fiction expands vocabulary and sharpens your ability to follow complex syntax effortlessly.',
        ],
      },
    ],
    conclusion:
      'With structured practice, unseen passages can become your highest-scoring section in any English exam. In my live online classes, we break down real board and university passages step by step so students build lasting confidence.',
  },
  {
    slug: 'art-of-creative-writing-finding-your-voice',
    title: 'The Art of Creative Writing: Finding Your Voice',
    metaDescription:
      'Learn how students can develop a distinctive creative writing voice, craft vivid narratives, and excel in CBSE/ICSE essays and storytelling with practical exercises.',
    excerpt:
      "Learn how to craft compelling narratives, develop unique characters, and express your ideas with clarity and flair. We'll explore exercises to unlock your imagination and build a strong, distinctive writing style.",
    date: 'March 02, 2026',
    isoDate: '2026-03-02',
    readTime: '5 min read',
    category: 'Writing',
    keywords: [
      'creative writing classes Delhi NCR',
      'how to improve creative writing for students',
      'ICSE narrative essay tips',
      'finding your writing voice',
      'storytelling techniques',
    ],
    image:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1000&auto=format&fit=crop',
    imageAlt:
      'Fountain pen resting on a notebook page for creative writing and essay composition',
    intro:
      'Many students believe good creative writing requires stuffing sentences with obscure dictionary words. In reality, memorable writing comes from clarity, sensory detail, and an authentic voice. Whether you are writing an ICSE narrative composition, a short story, or a persuasive essay, your voice is what makes a reader care.',
    sections: [
      {
        heading: '1. Show, Don’t Just Tell',
        paragraphs: [
          'Instead of telling the reader "Riya was nervous before the debate," show the feeling through physical detail: "Riya folded and refolded her cue cards until the corners went soft, watching the auditorium clock tick toward ten."',
          'Engaging the five senses—sound, texture, light, smell, and movement—anchors your reader inside the scene immediately.',
        ],
      },
      {
        heading: '2. Choose Precision Over Complicated Vocabulary',
        paragraphs: [
          'Examiners and readers alike appreciate exact verbs and nouns far more than forced adjectives. "She trudged" or "she darted" conveys far more energy than "she walked very slowly" or "she walked very quickly."',
        ],
        bullets: [
          'Replace weak verb + adverb pairs with a single strong verb.',
          'Vary your sentence length: pair a longer descriptive sentence with a crisp, short sentence for emotional impact.',
          'Read your draft aloud—if a sentence makes you stumble, simplify it.',
        ],
      },
      {
        heading: '3. Structure Gives Freedom to Imagination',
        paragraphs: [
          'Even the most imaginative story needs a clear spine: an engaging hook, rising tension or conflict, a turning point, and a resonant ending. Planning for five minutes before writing prevents stories from rambling or ending abruptly.',
        ],
        tip: 'Try the "10-minute observation journal": pick an everyday moment—a rainy metro station or a quiet morning balcony—and describe it in 150 words without using the words "very", "nice", or "good".',
      },
    ],
    conclusion:
      'Creative writing is a craft that anyone can learn in a supportive, feedback-rich environment. Once students stop fearing the blank page, their essays, stories, and academic writing all transform together.',
  },
  {
    slug: 'analyzing-literature-guide-ba-honours-students',
    title: 'Analyzing Literature: A Guide for BA Honours Students',
    metaDescription:
      'A practical guide for BA English Honours students across universities on close reading, literary theory, thesis statements, and structuring high-scoring academic essays.',
    excerpt:
      'A deep dive into critical theory, literary devices, and how to structure a winning academic essay. This guide covers everything from close reading techniques to integrating secondary sources effectively.',
    date: 'February 18, 2026',
    isoDate: '2026-02-18',
    readTime: '7 min read',
    category: 'Literature',
    keywords: [
      'BA English Honours online tuition',
      'BA English Hons essay guide',
      'how to analyze literature',
      'literary criticism and theory',
      'academic essay writing tips',
    ],
    image:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1000&auto=format&fit=crop',
    imageAlt:
      'Stack of classic English literature novels and critical theory books for BA Honours study',
    intro:
      'Transitioning from Class 12 English to BA English Honours at university can feel daunting. Suddenly, summarizing the plot is no longer enough—professors expect original arguments, nuanced close reading, historical context, and engagement with critical theory.',
    sections: [
      {
        heading: '1. Move From Plot Summary to a Defensible Thesis',
        paragraphs: [
          'The most common reason BA Honours essays score average marks is excessive plot retelling. Assume your examiner already knows what happens in Hamlet, Jane Eyre, or The Waste Land. Your job is to explain how and why the text creates meaning.',
          'A strong thesis makes an arguable claim—something another scholar could debate—and signals the exact analytical path your essay will follow.',
        ],
      },
      {
        heading: '2. Master Close Reading Before Adding Theory',
        paragraphs: [
          'Before applying Marxist, Feminist, Postcolonial, or Psychoanalytic lenses, anchor yourself in the primary text. Examine diction, imagery, meter, narrative perspective, silences, and structural ironies.',
        ],
        bullets: [
          'Quote short, potent phrases (3–10 words) rather than copying long block paragraphs.',
          'Always unpack every quote: explain what specific words or metaphors reveal about the theme.',
          'Connect form to content—for example, how fragmented syntax in modernist poetry mirrors psychological alienation.',
        ],
      },
      {
        heading: '3. Integrate Critical Theory Smoothly',
        paragraphs: [
          'Avoid name-dropping theorists like Foucault, Said, or Butler without connecting them to the text. Use secondary critics to sharpen, extend, or challenge your own reading—not to replace your voice.',
        ],
        tip: 'Use the P-E-A-L rhythm in every body paragraph: Point (claim), Evidence (textual quote), Analysis (close reading + theoretical lens), and Link (back to your thesis).',
      },
      {
        heading: '4. Situate the Text in Its Historical & Cultural Moment',
        paragraphs: [
          'Whether you are studying Elizabethan drama, Victorian realism, or Indian Writing in English, brief, accurate socio-historical context elevates your essay from good to distinction-level.',
        ],
      },
    ],
    conclusion:
      'As a BA English Honours college topper and MA English graduate from Calcutta University, I love helping undergraduates demystify dense texts and write articulate, well-argued papers that earn top university grades.',
  },
  {
    slug: 'common-english-grammar-mistakes-and-how-to-avoid-them',
    title: 'Common Grammar Mistakes and How to Avoid Them',
    metaDescription:
      'Fix the most frequent English grammar mistakes in CBSE, ICSE, and college writing—including subject-verb agreement, tense consistency, modifiers, and punctuation.',
    excerpt:
      'A comprehensive review of the most frequent grammatical errors made by students, complete with clear explanations and practical exercises to solidify your understanding.',
    date: 'January 25, 2026',
    isoDate: '2026-01-25',
    readTime: '6 min read',
    category: 'Grammar',
    keywords: [
      'common English grammar mistakes',
      'English grammar tuition Delhi NCR',
      'subject verb agreement rules',
      'CBSE ICSE grammar tips',
      'improve English accuracy',
    ],
    image:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1000&auto=format&fit=crop',
    imageAlt:
      'Open English grammar reference books and study notes on a wooden desk',
    intro:
      'Strong ideas lose their impact when grammatical slips distract the reader. The encouraging news is that most students repeat the same five or six core errors—once you learn to spot them, your writing accuracy improves dramatically.',
    sections: [
      {
        heading: '1. Subject-Verb Agreement With Collective & Compound Nouns',
        paragraphs: [
          'Students frequently match the verb to the nearest noun rather than the true subject. In "The bouquet of red roses smells lovely," the subject is "bouquet" (singular), not "roses".',
          'Similarly, words like "each", "everyone", "neither", and "either" take singular verbs: "Neither of the answers is correct."',
        ],
      },
      {
        heading: '2. Unintentional Tense Shifts',
        paragraphs: [
          'Jumping between past and present tense inside the same paragraph confuses timelines. When writing about literature, stick to the literary present tense ("Shakespeare portrays Macbeth as..."). When narrating a past event, keep your verbs consistently in the past tense unless a clear time shift occurs.',
        ],
      },
      {
        heading: '3. Confusing Commonly Mixed Words & Prepositions',
        paragraphs: [
          'Small errors with homophones and prepositions cost easy marks in board grammar sections and essays alike.',
        ],
        bullets: [
          'Its (possessive: "The dog wagged its tail") vs. It’s (contraction: "It’s raining").',
          'Affect (verb: "Weather affects mood") vs. Effect (noun: "The effect was immediate").',
          'Avoid redundant phrasing like "return back", "revert back", or "discuss about".',
          'Watch prepositions: "different from" (not "different than"), "angry with a person" / "angry at a situation".',
        ],
      },
      {
        heading: '4. Comma Splices and Run-On Sentences',
        paragraphs: [
          'Joining two complete sentences with only a comma ("I studied hard, I scored well") is a comma splice. Fix it using a period, a semicolon, or a coordinating conjunction ("I studied hard, so I scored well").',
        ],
        tip: 'Always leave 5 minutes at the end of every exam or assignment solely to proofread for verb tenses, articles (a/an/the), and punctuation.',
      },
    ],
    conclusion:
      'Grammar is not a list of intimidating rules to memorize—it is the architecture of clear thought. Building a rock-solid foundation early makes every future grade and competitive exam noticeably easier.',
  },
  {
    slug: 'preparing-for-cbse-icse-english-board-exams',
    title: 'Preparing for Board Exams: A Stress-Free Approach',
    metaDescription:
      'A calm, actionable study plan for Class 10 & Class 12 CBSE and ICSE English board exams. Learn time management, presentation tips, and revision habits to score 95+.',
    excerpt:
      'Practical advice on creating a study schedule, managing exam anxiety, and maximizing your revision time for CBSE and ICSE English exams.',
    date: 'January 10, 2026',
    isoDate: '2026-01-10',
    readTime: '6 min read',
    category: 'Exam Prep',
    keywords: [
      'CBSE Class 10 12 English board exam tips',
      'ICSE ISC English preparation',
      'how to score 95+ in English board exam',
      'English board exam tuition Delhi NCR',
      'stress free exam preparation',
    ],
    image:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=1000&auto=format&fit=crop',
    imageAlt:
      'Student writing a structured revision timetable for CBSE and ICSE English board exams',
    intro:
      'English is often treated as a "last-week subject" by Class 10 and Class 12 students—until pre-board marks reveal how easily percentage points slip away. Because English directly boosts your overall board aggregate, a calm, steady preparation plan can turn it into your strongest 95+ scoring subject.',
    sections: [
      {
        heading: '1. Divide Revision Into Three Focused Pillars',
        paragraphs: [
          'Rather than re-reading chapters passively, split your weekly English study time into three balanced blocks: Reading & Grammar, Writing Formats, and Literature.',
        ],
        bullets: [
          'Reading & Grammar: Solve 2 unseen passages and 1 grammar worksheet every week under timed conditions.',
          'Writing Section: Memorize exact CBSE/ICSE formats for formal letters, notices, reports, articles, and invitations—format accuracy secures instant marks.',
          'Literature: Create one-page mind maps per chapter/poem listing themes, key character traits, poetic devices, and 3–4 short memorizable quotes.',
        ],
      },
      {
        heading: '2. Master Answer Presentation & Word Limits',
        paragraphs: [
          'Examiners evaluate hundreds of answer scripts. Clean presentation makes your knowledge effortless to reward. Stick strictly to word limits, leave space between answers, and underline key literary terms or values naturally.',
        ],
      },
      {
        heading: '3. Practice Full 3-Hour Mock Papers',
        paragraphs: [
          'Time management is the number-one reason capable students leave long-answer literature questions rushed. Solving at least four full-length sample papers in exam conditions trains your pacing and eliminates exam-day anxiety.',
        ],
        tip: 'Use the 15-minute reading time wisely: read the unseen passage questions first and mentally outline your writing-section choices before the bell rings.',
      },
    ],
    conclusion:
      'Board preparation does not need late-night panic. With guided feedback, consistent weekly writing practice, and a calm mentor by your side, students from DPS, Amity, Lotus Valley, Apeejay, and schools across Delhi NCR regularly achieve outstanding board scores.',
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
