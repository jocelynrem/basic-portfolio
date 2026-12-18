/*
 * Computer Science Teachers Association. (2026).
 * 2026 CSTA PK–12 Computer Science Standards, foundational MS and HS.
 * © 2026 CSTA. Licensed under CC BY-NC-SA 4.0.
 * https://csteachers.org/pk12standards/
 * https://creativecommons.org/licenses/by-nc-sa/4.0/
 *
 * Retrieved 2026-12-18 from https://csteachers.org/pk12standards/view/
 * via the index and by_ids requests described in csta-details.js.
 * Adaptations: selected grade bands and fields, grouped examples by type
 * and combined practice labels with their descriptions.
 */
window.secondaryCsta = [
  {
    "id": "MS-ALG-PS-01",
    "title": "Design an algorithm that includes variables of multiple data types to solve a problem or express an idea.",
    "grade": "MS",
    "concept": "Algorithms & Design",
    "subconcept": "Algorithmic Problem Solving",
    "boundaries": [
      "Students should design and explain an algorithm that uses multiple variables with different data types (e.g., integers, string, Boolean) to solve a problem or express an idea. The algorithm should show how variables are created, updated, and used (e.g., tracking a score, storing a name, checking a true/false condition, responding to user input, calculating a result). Representations may be verbal, visual, physical, pseudocode, or block-based and should emphasize the logic and data changes rather than producing executable code.",
      "Students are not expected to write executable programs, manage memory, use or implement data structures (e.g., lists/arrays, dictionaries/maps, objects), or analyze efficiency."
    ],
    "dispositions": [
      "Critical Thinking",
      "Creativity"
    ],
    "practices": [
      "Computational Thinking: 6. Define computational problems.",
      "Computational Thinking: 7. Develop and use abstractions."
    ],
    "unpluggedExamples": [
      "Students design a branching decision-making routine such as a morning schedule, a choose-your-own-path story, or a classroom task workflow and model the logic using a flowchart. Their diagram includes clear steps, if/then/else decisions, repeated actions, and simple variables like time remaining or points earned."
    ],
    "computerExamples": [
      "Students use a digital diagramming tool to outline the logic for a number-guessing game or other interactive scenario. Their flowchart or pseudocode shows the sequence of steps, an event that starts the process, a loop for repeated guesses or actions, a conditional check, and a variable that tracks attempts or stored values."
    ]
  },
  {
    "id": "MS-ALG-PS-02",
    "title": "Model a given algorithm with a flowchart or pseudocode that includes a combination of control structures and procedures.",
    "grade": "MS",
    "concept": "Algorithms & Design",
    "subconcept": "Algorithmic Problem Solving",
    "boundaries": [
      "Students should model a teacher- or peer-provided algorithm using either a flowchart or clearly structured pseudocode that shows how the algorithm runs. The model should include a combination of control structures (i.e., sequence, iteration, and selection) and should represent at least one procedure (a named, reusable set of steps) being used within the algorithm. Models may include variables and other supporting details only as needed to accurately represent the algorithm's logic. Teacher-provided templates or agreed-upon formats are appropriate.",
      "Students are not expected to design or optimize the algorithm, justify efficiency, refactor for readability, or apply formal software engineering practices. Students are also not expected to use professional programming syntax or convert pseudocode into executable code."
    ],
    "dispositions": [
      "Reflectiveness",
      "Persistence"
    ],
    "practices": [
      "Computational Thinking: 7. Develop and use abstractions.",
      "Computational Thinking: 8. Create computing technologies."
    ],
    "unpluggedExamples": [
      "Students are given a short written algorithm (teacher- or peer-provided) for a branching routine (e.g., a morning routine, classroom workflow, choose-your-own-path scene). The algorithm includes at least one repeated section and a named procedure (e.g., CheckBackpack, DoMorningTasks) that is used more than once. Students translate the provided algorithm into a flowchart that clearly shows sequence, if/then/else decisions, a loop for repeated actions, and any simple variables included in the given algorithm (e.g., timeRemaining, points)."
    ],
    "computerExamples": [
      "Students are given pseudocode (or a step list) for an interactive scenario such as a number-guessing game. Using a digital diagramming tool (or typed pseudocode template), students model the given algorithm so it clearly shows the starting event (e.g., \"when game starts\"), the sequence of steps, a loop for repeated guesses/actions, a conditional check (e.g., too high, too low, correct), at least one procedure (e.g., GiveHint, UpdateAttempts), and a variable that tracks attempts or a stored value. Students submit the diagram or pseudocode plus a brief note identifying where the loop, conditional, variable, and procedure appear."
    ]
  },
  {
    "id": "MS-ALG-PS-03",
    "title": "Verify the accuracy of an algorithm for given inputs.",
    "grade": "MS",
    "concept": "Algorithms & Design",
    "subconcept": "Algorithmic Problem Solving",
    "boundaries": [
      "Students should test whether a given algorithm produces expected outputs for specific inputs by tracing steps or running the algorithm. For example, students could check whether a sorting algorithm correctly orders numbers or whether a set of instructions builds a shape as intended.",
      "Students are not expected to perform formal proofs of correctness, analyze efficiency, or optimize algorithms. Students are not required to use mathematical notation or comparison of multiple algorithms for performance."
    ],
    "dispositions": [
      "Critical Thinking",
      "Persistence"
    ],
    "practices": [
      "Computational Thinking: 9. Test and refine computing technologies.",
      "Human-Centered Design: 11. Use iterative design processes."
    ],
    "unpluggedExamples": [
      "Students work in pairs to test a provided step-by-step algorithm using a small set of given inputs, such as instructions for ordering numbers or drawing a shape on grid paper. Each pair traces the algorithm's steps by hand or runs it using manipulatives, recording the output for each input. Students compare the actual output to the expected result and identify whether the algorithm behaves as intended. To demonstrate understanding, students explain their conclusion using a brief written note, an annotated trace, or an oral explanation, with options to use diagrams, symbols, or color-coding to support clarity and accessibility."
    ],
    "computerExamples": [
      "Students work in pairs to test a provided algorithm in a block-based programming environment by entering a set of teacher-given inputs (including edge cases like repeated values or an empty list) and recording the program's outputs. Students use built-in features (e.g., step/run controls, variable watchers, or print statements) to trace the algorithm's steps and compare the actual outputs to an expected-results table. When outputs do not match, students pinpoint the step where the behavior diverges and note what the algorithm did instead. To demonstrate understanding, each pair submits a short test log showing inputs, expected outputs, actual outputs, and a brief explanation of whether the algorithm is correct for the tested cases."
    ]
  },
  {
    "id": "MS-ALG-PS-04",
    "title": "Justify whether a problem is best solved using procedural instructions, rule-based logic, data-driven methods, or a combination of these approaches.",
    "grade": "MS",
    "concept": "Algorithms & Design",
    "subconcept": "Algorithmic Problem Solving",
    "boundaries": [
      "Students should justify whether a problem is best solved using explicit step-by-step instructions, pattern-based rules, data-driven approaches, or a combination of these. Examples may include explaining why a procedural approach fits a fixed and predictable task (e.g., calculating a total score), why rule-based logic supports responsive or conditional behavior (e.g., enforcing game rules), or why a data-driven approach is appropriate when patterns are identified from collected data (e.g., recommending a song based on listening history). Students may also justify combining approaches when a solution requires both defined procedures and conditional or data-based decision-making. The emphasis is on evaluating and explaining the reasoning behind the chosen approach.",
      "Students are not expected to use formal logic notation, compare imperative and declarative paradigms, or design/implement machine learning models."
    ],
    "dispositions": [
      "Critical Thinking",
      "Curiosity"
    ],
    "practices": [
      "Computational Thinking: 6. Define computational problems."
    ],
    "computerExamples": [
      "Students use a simple, teacher-provided interactive that enables them to compare procedural instructions, pattern-based rules, data-driven methods, and a hybrid approach to solve a task such as recommending music genres or sorting images. They experiment by running multiple inputs through each approach, documenting when each method succeeds or fails. Students compile a brief comparison report with screenshots and identify the context in which they would choose each approach, demonstrating understanding of trade-offs such as predictability, flexibility, and reliance on data."
    ],
    "choiceExamples": [
      "Students work in small groups to examine short problem scenarios, such as detecting spam messages, recommending music, calculating a score, or controlling a simple game character. For each scenario, students decide whether the problem is best solved using explicit step-by-step instructions, pattern-based rules, data-driven approaches, or a combination of these. Examples may include explaining why a procedural approach fits a predictable task (e.g., calculating a score), why pattern-based rules support responsive behavior (e.g., game interactions), or why a data-driven approach is useful when decisions rely on patterns identified from collected data (e.g., filtering spam). Students focus on evaluating and justifying the approach rather than implementing advanced systems and record their reasoning in a comparison chart or discussion notes. Groups share their decisions with the class, highlighting what information is known in advance versus what depends on patterns in data. To demonstrate understanding, students produce a brief justification in a format of their choice explaining why the selected approach fits the problem."
    ]
  },
  {
    "id": "MS-ALG-PS-05",
    "title": "Use an AI tool to generate outputs that assist in solving a computational problem.",
    "grade": "MS",
    "concept": "Algorithms & Design",
    "subconcept": "Algorithmic Problem Solving",
    "boundaries": [
      "Students should use age-appropriate AI tools or prebuilt models to generate outputs that support solving a computational problem. Examples include generating text to brainstorm ideas, using image recognition to classify objects, or asking a chatbot for troubleshooting help. Students should focus on interpreting and assessing AI outputs, not building or programming AI systems. Students can validate teacher generated output without generating outputs themselves if students are prohibited from using generative AI.",
      "Students are not expected to train AI models or explain underlying algorithms."
    ],
    "dispositions": [
      "Reflectiveness",
      "Curiosity"
    ],
    "practices": [
      "Computational Thinking: 8. Create computing technologies.",
      "Human-Centered Design: 11. Use iterative design processes."
    ],
    "unpluggedExamples": [
      "Students work in small groups with a teacher-facilitated \"simulated AI\" activity. The teacher provides a computational task (e.g., debugging a short program, categorizing images, generating steps for a solution) along with multiple pre-generated AI responses created from slightly different prompts or inputs. Students compare the outputs to identify patterns in how the AI responds, noting differences in accuracy, relevance, detail, or bias. They discuss which version best supports solving the task and explain why, considering how changes in the input may have influenced the results. Students then revise or combine elements from the outputs to create an improved solution and provide a brief explanation of the decisions they made and how the AI-assisted results supported their work."
    ],
    "computerExamples": [
      "Students work individually or in pairs to use a prebuilt AI system to generate outputs that support a computational task, such as brainstorming steps for a program, classifying images into categories, or suggesting fixes for a logic error. Students review the AI-generated output and decide which parts are useful, unclear, or incorrect for their specific problem. They then apply or revise the output to improve their solution, noting any changes they made and why. To demonstrate understanding, students share an annotated list, revised plan, or brief explanation in a format of their choice."
    ]
  },
  {
    "id": "MS-ALG-ML-06",
    "title": "Hypothesize how a machine learning model generates classifications or predictions.",
    "grade": "MS",
    "concept": "Algorithms & Design",
    "subconcept": "Machine Learning",
    "boundaries": [
      "Students should develop a hypothesis about how a machine learning model might be processing information based on the observed inputs and outputs of the model. Students should focus on forming credible, evidence-based inferences from experimentation and observation. For example, students might test an image classification tool by submitting several pictures of animals and, after noticing that it consistently labels striped animals as \"tiger,\" hypothesize that the model is prioritizing visible patterns like stripes over other features such as size or habitat.",
      "Students are not expected to explain exactly how machine learning models work internally."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Computational Thinking: 7. Develop and use abstractions.",
      "Computational Thinking: 9. Test and refine computing technologies."
    ],
    "unpluggedExamples": [
      "Working in small groups, students evaluate printouts of multiple runs of a machine learning model that classifies emails as \"spam\" or \"not spam.\" After reviewing which messages are labeled correctly or incorrectly, students make predictions about which words or patterns the model appears to prioritize when assigning classifications."
    ],
    "computerExamples": [
      "Working in small groups, students read a summary of the intended purpose of a machine learning model and design a series of experiments to reveal how the technology is producing its outputs. After carrying out their experiments they should deliver a summary of their results, including which experiments were run, the data they suspect was accessed by the machine learning model, and how varying the inputs in specific ways appeared to affect the outputs."
    ]
  },
  {
    "id": "MS-ALG-ML-07",
    "title": "Investigate ways to improve the accuracy of a machine learning model and reduce bias by refining the quality of examples and nonexamples in the training data.",
    "grade": "MS",
    "concept": "Algorithms & Design",
    "subconcept": "Machine Learning",
    "boundaries": [
      "Students should test a machine learning model to evaluate the outputs, identify overrepresented or missing examples in the training data, and suggest improvements to increase accuracy or reduce bias. Students should focus on testing, interpreting results, and suggesting refinements based on evidence. For example, students might notice that a model misidentifies certain objects and propose adding more diverse examples, then retest to see if performance improves.",
      "Students are not expected to create machine learning models or understand the technical mechanics of training. Students are not expected to make changes to machine learning models; this can be a conceptual discussion."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Computational Thinking: 9. Test and refine computing technologies."
    ],
    "unpluggedExamples": [
      "Students are given sample pictures of homes generated by an AI image generator. Students examine the images to identify objects that do not belong and features that are overrepresented, then propose adding more diverse examples to the training data to produce a broader range of homes that represent a wider variety of living spaces."
    ],
    "computerExamples": [
      "Students work in pairs to test a machine learning model and evaluate its outputs, identify overrepresented or missing examples in the training data, and suggest improvements to increase accuracy or reduce bias. For example, students might notice that a model misidentifies certain objects and propose adding more diverse examples, then retest to see if performance improves."
    ]
  },
  {
    "id": "MS-ALG-ML-08",
    "title": "Evaluate the features and limitations of a machine learning model.",
    "grade": "MS",
    "concept": "Algorithms & Design",
    "subconcept": "Machine Learning",
    "boundaries": [
      "Students should examine machine learning model documentation, including model cards, to determine the model's features and limitations. Students should review information about the machine model, including (a) datasets used for training, including potential sources of bias; (b) the contexts or scenarios in which the model should or should not be used; (c) the computing power or time required for operation; and (d) potential risks, ethical concerns, privacy considerations, and recommendations for fair and responsible use. Students should evaluate the observable inputs and outputs of a machine learning model for utility and reliability. Students should focus on reviewing documentation and analysis, not implementation or debugging.",
      "Students are not expected to build a machine learning model or access proprietary training data."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Inclusive Collaboration: 3. Communicate effectively about computing."
    ],
    "unpluggedExamples": [
      "Students design paper \"trading cards\" for two or more different machine learning tools (like a chatbot or image generator). Students will list key features including datasets used for training, limitations, and ethical considerations in addition to the model name, version, and typical use cases. The trading cards can incorporate an image of the AI's output, either a screenshot of an example or an illustration."
    ],
    "computerExamples": [
      "Students test a publicly available machine learning system (e.g., an image classifier) by submitting a variety of inputs designed to explore how the system responds. Students document cases where the system performs well and where it produces inaccurate, biased, or unexpected outputs. Based on these observations and available documentation, students create a short model card summarizing the model's purpose, typical use cases, limitations, and recommendations for responsible use."
    ]
  },
  {
    "id": "MS-ALG-IM-09",
    "title": "Evaluate which human-centered design principles are present or missing in an existing computing technology.",
    "grade": "MS",
    "concept": "Algorithms & Design",
    "subconcept": "Impacts of Algorithms & Design",
    "boundaries": [
      "Students should analyze familiar computing technologies (e.g., websites, mobile apps, video games, school platforms, recommendation systems) to determine how human-centered design principles are reflected in their features. Students should identify evidence of empathy, accessibility, user needs, fairness, sustainability, and accountability and explain where these principles are effectively incorporated or overlooked. Students should consider how different users (e.g., multilingual users, users with disabilities, users with limited internet access) might experience the technology differently and evaluate the potential impacts of design choices. Students may suggest improvements to the computing technologies examined.",
      "Students are not expected to design or implement full computing technologies. Students are not required to conduct formal user research, perform usability testing, or apply detailed accessibility standards."
    ],
    "dispositions": [
      "Creativity",
      "Sense of Belonging"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions."
    ],
    "unpluggedExamples": [
      "Students analyze an existing self-service kiosk system (e.g., pizza-ordering kiosk, grocery store checkout). Students consider the question “who does this system work well for, and who bears the cost when it doesn’t?” They evaluate how well the system supports those impacted by it (e.g., customers, workers), identifying human-centered design principles that are present or missing. Students then propose specific improvements for different user groups, keeping in mind that improvements based on one user group’s perspective may make another group’s situation worse."
    ],
    "computerExamples": [
      "Students evaluate an existing digital trivia game or educational app to determine how well it supports different users. They analyze features such as text-to-speech options, adjustable sound levels, and different input methods to identify evidence of human-centered design principles like accessibility and fairness. Students explain where these principles are missing and suggest improvements that would better support diverse users."
    ]
  },
  {
    "id": "MS-ALG-IM-10",
    "title": "Examine evidence of beneficial and harmful impacts, ethical issues, and biases of algorithms encountered in daily life.",
    "grade": "MS",
    "concept": "Algorithms & Design",
    "subconcept": "Impacts of Algorithms & Design",
    "boundaries": [
      "Students should identify and describe common ethical issues and biases in AI systems using familiar examples (e.g., photo apps misidentifying people, voice assistants misunderstanding accents, recommendation systems reinforcing prior interests). They should evaluate whether the outcomes of these systems seem fair and inclusive and explain why biases may occur in simple, concrete terms.",
      "Students are not expected to program or modify AI tools, understand neural networks, or study global AI policy."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions."
    ],
    "unpluggedExamples": [
      "Students work in small groups to analyze printed screenshots or mock scenarios of AI systems in daily life, such as a photo app misidentifying people, a voice assistant misunderstanding an accent, or a shopping site recommending only similar products. Each group identifies what the algorithm is trying to do, notes one beneficial impact (e.g., convenience, personalization) and one harmful impact or bias (e.g., exclusion, misidentification). Students then create an Impact Chart listing these examples and explain in simple terms why the bias might occur, such as limited training data or assumptions in design."
    ],
    "computerExamples": [
      "Students use a familiar AI tool like a digital photo organizer, voice assistant, or recommendation engine to test how it responds to varied inputs, such as voice commands with different accents or searches for diverse images. If direct access isn't possible, students watch video demonstrations or teacher-led tests of the same tools. They record observations of when the system works well and when it fails or shows bias, then produce a brief report or presentation with screenshots or notes and propose one simple idea to make the system fairer."
    ]
  },
  {
    "id": "MS-ALG-IM-11",
    "title": "Modify an algorithm to address a specific societal impact, ethical issue, or bias.",
    "grade": "MS",
    "concept": "Algorithms & Design",
    "subconcept": "Impacts of Algorithms & Design",
    "boundaries": [
      "Students should design modifications to an existing algorithm, verbally or through diagrams or flowcharts, to make its outcomes fairer or more inclusive. Students should focus on reducing bias and improving equity through simple, conceptual modifications. For example, they might suggest adding a language option to a chatbot or adjusting a music playlist generator to include more diverse artists. Students should explain how their modification reduces bias or improves equity.",
      "Students are not expected to design complex algorithms from scratch or apply statistical fairness techniques."
    ],
    "dispositions": [
      "Creativity",
      "Critical Thinking"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Human-Centered Design: 12. Design computing technologies that empower and inform users."
    ],
    "unpluggedExamples": [
      "Students work in pairs with printed flowcharts of a familiar recommendation algorithm (e.g., a playlist generator that predominantly suggests popular artists). Partners identify a specific bias such as lack of genre diversity and sketch a modification to the flowchart (e.g., inserting a step to include at least one underrepresented genre or language). Each pair then presents their revised flowchart and explains what the bias is, why the bias is an issue, and how the proposed change could reduce bias and improve recommendations."
    ],
    "computerExamples": [
      "Students use a prebuilt recommendation project in a block-based environment and adjust parameters or add a condition to diversify outputs (e.g., include songs from multiple genres or languages). They test the modified algorithm to observe changes in the recommendations and document what improved and what still needs work. Students submit a screenshot or short video of their changes and write a brief explanation of how their modification affects fairness and the behavior of the system."
    ]
  },
  {
    "id": "MS-PRO-PD-12",
    "title": "Use a procedure to structure code for clarity and reusability.",
    "grade": "MS",
    "concept": "Programming",
    "subconcept": "Program Development",
    "boundaries": [
      "Students should use procedures to make code easier to read and reuse by grouping a set of steps under a clear, descriptive name and calling the procedure in one or more places in the program. Students should recognize an opportunity for a procedure (e.g., repeated or logically grouped steps), create the procedure, replace repeated code with procedure calls, and describe how this improves clarity and reusability (e.g., reduces duplication, makes updates easier, helps organize the program). Procedures may be teacher-provided, student-created, or developed from starter code.",
      "Students are not expected to write procedures with parameters or return values, to design large modular systems, or to manage many interacting procedures, modules, or objects."
    ],
    "dispositions": [
      "Creativity",
      "Critical Thinking"
    ],
    "practices": [
      "Computational Thinking: 7. Develop and use abstractions.",
      "Computational Thinking: 8. Create computing technologies."
    ],
    "unpluggedExamples": [
      "Students work in pairs or small groups to design and teach a \"robot\" classmate their own version of a cha-cha dance sequence. Students create a written list of steps to define a procedure such as \"cha-cha real smooth\" or smaller procedures like \"stomp\" (stomp right foot, stomp left foot) and \"hop\" (hop twice, pause, hop twice, pause). Each group selects a song and develops one or more dance move procedures that can be called during the performance. One student plays the role of the programmer, giving commands, while another plays the robot following the procedure. After performing their programmed dance, students reflect on how using named procedures made it easier to organize and repeat sections of the dance without listing each step every time."
    ],
    "computerExamples": [
      "Students work individually or with a partner to program a game and revise it to incorporate at least two procedures. Students will use a programming platform to design a simple game that incorporates several repeated actions (e.g., cycling through multiple background images to simulate motion, dropping rain particles on the scene). Students identify at least two sections of code with repeated commands and replace them with procedures for clarity and reusability. Students present their completed game, explaining how the use of procedures reduced repetition and improved code organization."
    ]
  },
  {
    "id": "MS-PRO-PD-13",
    "title": "Use reference documentation in program development.",
    "grade": "MS",
    "concept": "Programming",
    "subconcept": "Program Development",
    "boundaries": [
      "Students should use reliable documentation that helps write, debug, and refine their programs. They should use teacher-provided or self-selected documentation to understand functions or blocks and search for common error messages to identify causes and solutions.",
      "Students are not expected to read professional-level documentation or apply coding concepts beyond their grade level."
    ],
    "dispositions": [
      "Resourcefulness",
      "Curiosity"
    ],
    "practices": [
      "Inclusive Collaboration: 4. Manage computing projects.",
      "Computational Thinking: 9. Test and refine computing technologies."
    ],
    "unpluggedExamples": [
      "Students work individually or in small groups to analyze and debug a printed computer program using provided reference documentation. The teacher supplies students with a program written in a familiar language that contains several types of errors (e.g., syntax, runtime, logic bugs) and a printed list of programming features with explanations of correct usage. Students are told what the program should do and what errors occur when it runs. Using highlighters and pens, students mark buggy lines and annotate corrections directly on the paper. Students share their annotated programs and explain how they identified and fixed the errors using the documentation. They reflect briefly, orally or in writing, on how consulting reference materials supported their debugging process."
    ],
    "computerExamples": [
      "Students work individually or in pairs to learn and apply a new coding feature using official documentation or online resources. Each student chooses a feature they have not yet used (e.g., event triggers, sound blocks, conditional statements). Using the programming language's wiki or help documentation, they learn how the feature works and apply it in a small, self-designed project. After testing their project, students create a brief, 15-minute lesson to teach classmates how to use the feature. All lessons include a citation for the documentation source used. Students present their mini lessons in class, showing how the new feature functions within their code."
    ]
  },
  {
    "id": "MS-PRO-PD-14",
    "title": "Justify the importance of attribution and intellectual property when developing computing technologies.",
    "grade": "MS",
    "concept": "Programming",
    "subconcept": "Program Development",
    "boundaries": [
      "Students should define intellectual property and explain why giving credit to original creators matters. They should recognize that programming and computing technologies make use of multiple artifacts (e.g., code, images, music, text), and understand the difference between learning from others' code and plagiarizing it. Identifying whether code is open source, free to use, or proprietary and providing basic attribution in their own work are appropriate. Students should focus on ethical awareness and responsible use of others' work.",
      "Students are not expected to study copyright law, fair use, or licensing in depth or to license their own code."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 2. Respect others' rights and dignity when creating computing technologies.",
      "Inclusive Collaboration: 3. Communicate effectively about computing."
    ],
    "unpluggedExamples": [
      "Students work in small groups to debate whether computer code should be considered intellectual property. Each group selects a position (i.e., for or against) and develops at least three arguments to support their stance. The teacher provides specific scenarios for consideration, such as open-source licensing, AI-generated code, and software patents. Students cite these examples in their arguments and prepare a rebuttal to one argument from an opposing group. Groups present their debates to the class, using evidence and reasoning to support their claims. Afterward, students reflect on how attribution, ownership, and collaboration influence ethical decision-making in programming."
    ],
    "computerExamples": [
      "Students work individually or in pairs to evaluate how a web developer credits external code and design assets on a live website. The teacher provides a list of the code snippets and media assets used to build a given site, none of which were originally created by the developer. Students navigate the website to locate attribution statements for each resource and determine whether credit is correctly provided. Students document which items include proper attribution and which do not, then write a short reflection explaining: (a) the importance of giving credit in programming and design, (b) their own definition of intellectual property, and (c) one practice they can adopt to ensure they always attribute others' work in their own projects."
    ]
  },
  {
    "id": "MS-PRO-PD-15",
    "title": "Develop a program utilizing inclusive collaboration practices.",
    "grade": "MS",
    "concept": "Programming",
    "subconcept": "Program Development",
    "boundaries": [
      "Students should actively share ideas during planning, provide and receive constructive feedback in all stages of program development, and collaborate effectively on shared digital tools. Students should focus on productive teamwork and inclusive communication. Practicing equal participation, clear communication, and respect for others' contributions is appropriate.",
      "Students are not expected to use formal collaboration methods, like Agile or Scrum, or professional project management software."
    ],
    "dispositions": [
      "Sense of Belonging"
    ],
    "practices": [
      "Inclusive Collaboration: 4. Manage computing projects.",
      "Computational Thinking: 8. Create computing technologies."
    ],
    "unpluggedExamples": [
      "Students work in small groups to design a simple program concept (e.g., a game or quiz) using paper-based storyboards or flowcharts. Each student contributes at least one idea during planning. Groups practice inclusive collaboration by assigning rotating roles (idea generator, note-taker, presenter) and using a feedback protocol (e.g., \"I like …,\" \"I wonder …,\" \"What if …\")."
    ],
    "computerExamples": [
      "Students use a shared digital coding platform to co-create a program. They practice inclusive collaboration by dividing and completing separate parts of the code, commenting on each other's code, suggesting improvements, and documenting contributions in a shared space."
    ]
  },
  {
    "id": "MS-PRO-VD-16",
    "title": "Use variables of multiple data types to store, access, and manipulate data within a program.",
    "grade": "MS",
    "concept": "Programming",
    "subconcept": "Variables & Data Storage",
    "boundaries": [
      "Students should create programs that use variables of multiple data types (e.g., integers, strings, Booleans) to store, access, and change data during execution. Students should be able to update individual values, use selection to make decisions based on variable values, and use iteration to repeat a process over time (e.g., repeated input/updates, repeated calculations, repeated checks) without requiring collections. Students should perform basic manipulations such as incrementing and decrementing, accumulating a running total, tracking a maximum or minimum, counting occurrences, and transforming values (e.g., converting between types or combining text).",
      "Students are not expected to use or implement data structures (e.g., lists/arrays, dictionaries/maps, objects) or use professional or industry-specific syntax and conventions beyond what their programming environment requires."
    ],
    "dispositions": [
      "Persistence",
      "Critical Thinking"
    ],
    "practices": [
      "Computational Thinking: 7. Develop and use abstractions.",
      "Computational Thinking: 8. Create computing technologies."
    ],
    "unpluggedExamples": [
      "Students work in triads with a Variable Board (index cards or sticky notes), where each card represents one variable (e.g., name [string], score [number], attempts [number], total [number], maxSoFar [number], passed [Boolean]). One student is the \"computer,\" one is the \"user,\" and one is the \"debugger.\" The user supplies a new input each round, the computer follows a written algorithm to update the variables, and the debugger checks rules (e.g., \"if attempts = 0, don't divide\") and calls out mistakes. Groups rotate roles and revise the algorithm to improve clarity (e.g., adding a check before calculating an average)."
    ],
    "computerExamples": [
      "Students work in pairs to build a block-based program that collects information one input at a time and updates single-value variables during execution (e.g., the program prompts for a username (string), a new score (number), and whether the attempt counts as \"complete\" [Boolean]. The program updates variables such as count, running total, highest so far, lowest so far, and most recent score, using selection to validate inputs (e.g., score must be 0–100) and iteration to repeat the input or update cycle for multiple rounds. To demonstrate understanding, students submit the program plus a short explanation describing how each variable changes over time and what each data type is used for."
    ]
  },
  {
    "id": "MS-PRO-RD-17",
    "title": "Analyze the roles of iteration, selection, variables, and procedures in a segment of code.",
    "grade": "MS",
    "concept": "Programming",
    "subconcept": "Reading & Documenting",
    "boundaries": [
      "Students should demonstrate how a segment of code works. Tracing the execution of a code segment and the value of variables through sequences of code (e.g., step-by-step in order), iteration (e.g., repeated sections of code), selection, and procedures (e.g., separate modules of code) are appropriate.",
      "Students are not expected to debug or test the code or analyze procedures with parameters or return values."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Inclusive Collaboration: 3. Communicate effectively about computing.",
      "Computational Thinking: 7. Develop and use abstractions."
    ],
    "computerExamples": [
      "Students run a \"Choose Your Own Adventure\" game on the computer for two different possible paths through the adventure and document their results in a flow diagram. Students then identify a specific section of code for the part of the adventure that the teacher assigns them to find the variables, iteration, conditions, and procedures used."
    ],
    "choiceExamples": [
      "Students work in pairs to write a description in English for what a section of code in a story from the \"Choose Your Own Adventure\" game does for two different paths through the adventure. They highlight sections in the code in different colors to identify variables, iteration, conditions, and procedures used."
    ]
  },
  {
    "id": "MS-PRO-RD-18",
    "title": "Analyze AI-generated code for accuracy and usability in a programming project.",
    "grade": "MS",
    "concept": "Programming",
    "subconcept": "Reading & Documenting",
    "boundaries": [
      "Students should be provided with simple AI-generated code and evaluate whether any functions used actually exist, identify flaws in logic, and describe their opinion of the level of complexity and readability of the code. Students should also make suggestions for improvements to the code.",
      "Students are not expected to evaluate code beyond their current level of understanding or generate code with AI themselves."
    ],
    "dispositions": [
      "Reflectiveness",
      "Critical Thinking"
    ],
    "practices": [
      "Computational Thinking: 9. Test and refine computing technologies.",
      "Human-Centered Design: 11. Use iterative design processes."
    ],
    "computerExamples": [
      "Students write their own code to accomplish a simple task. They compare it to AI-generated code. Students complete a worksheet that compares their code to the AI-generated code for accuracy and readability."
    ],
    "choiceExamples": [
      "Using short samples of AI-generated code, students highlight the parts of the code that are not clear or that they do not understand. They discuss as a class where the AI model gets its examples and how appropriate it is or is not to use complex code to accomplish simple tasks."
    ]
  },
  {
    "id": "MS-PRO-TR-19",
    "title": "Use systematic strategies to test, refine, and document changes to a computing technology to meet the intended purpose.",
    "grade": "MS",
    "concept": "Programming",
    "subconcept": "Testing & Refining",
    "boundaries": [
      "Students should select and implement a variety of techniques to find and fix errors, explain code, refine a user interface, and give and receive constructive feedback during code review. Appropriate techniques might include testing input and output, using watchers, testing individual procedures, or using AI to make suggestions for alignment with design specifications.",
      "Students are not expected to use debugging software, unit testing frameworks, or version control systems or to follow documentation standards beyond basic commenting practices."
    ],
    "dispositions": [
      "Persistence",
      "Critical Thinking"
    ],
    "practices": [
      "Inclusive Collaboration: 4. Manage computing projects.",
      "Computational Thinking: 9. Test and refine computing technologies."
    ],
    "unpluggedExamples": [
      "Students work in small teams to design a paper‑based \"app\" that processes inputs on a backend flowchart (e.g., calculating a score or sorting items) and displays results on a front‑end paper interface. Teams run structured test cases by feeding sample inputs into their backend logic, noting incorrect outputs or broken decision paths on a debugging checklist. Classmates then act as users, interacting with the paper interface and leaving feedback on clarity, layout, labels, and accessibility. Teams refine both the backend logic and the front‑end design, documenting their changes directly on the artifacts and briefly explaining which testing strategies led to the improvements."
    ],
    "computerExamples": [
      "Students test their own or a partner's program to evaluate whether it functions as intended. They identify at least one issue, revise the code to address it, and add comments explaining the change. Students then complete a brief peer-review checklist describing what works well and what could be improved."
    ]
  },
  {
    "id": "MS-PRO-TR-20",
    "title": "Refine a computing technology based on user feedback to improve its usability and accessibility.",
    "grade": "MS",
    "concept": "Programming",
    "subconcept": "Testing & Refining",
    "boundaries": [
      "Students should discuss user feedback with peers, consider the needs of diverse users, and identify which suggestions would most improve a computing technology's usability or accessibility. Students should focus on developing awareness of others' needs and incremental improvement.",
      "Students are not expected to perform formal audits or implement complex accessibility frameworks."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions.",
      "Human-Centered Design: 11. Use iterative design processes."
    ],
    "computerExamples": [
      "Students build or import a basic project (e.g., quiz, clicker game) and recruit three peer \"users\" to complete a task while timing success and logging pain points on a short feedback form. Using the data, teams implement at least three accessibility and usability refinements (e.g., larger fonts and color‑contrast checks, clearer instructions, keyboard controls, reduced motion, alt text for sprites and images). They retest the same task with new peers and compare success rate and time‑on‑task before and after. Each team submits a brief changelog with screenshots highlighting the specific feedback that drove each improvement."
    ],
    "choiceExamples": [
      "Students conduct a quick usability test of a prototype for a simple app (e.g., a homework tracker, GPS app that monitors school bus locations) by running classmates through two short tasks while using a think-aloud script. Testers note barriers related to readability and access (e.g., tiny text, low contrast, unclear labels, no keyboard-only path) on sticky notes and a one-page checklist. Designers revise their prototype to address the top feedback items and annotate the changes directly on the mockup. Groups then demo before and after task flows and explain how revisions improved usability and accessibility for more users."
    ]
  },
  {
    "id": "MS-DAT-DC-21",
    "title": "Evaluate how different levels of precision and granularity in data collection affect accuracy, storage, and analysis.",
    "grade": "MS",
    "concept": "Data & Analysis",
    "subconcept": "Data Collection & Preparation",
    "boundaries": [
      "Students should explain the difference between precision and granularity in data collection and evaluate how these choices affect data accuracy, storage requirements, and interpretation. Students should identify and explain situations in which higher precision or granularity might be more important. For example, students might compare tracking daily step counts (lower granularity, less storage) versus tracking steps every minute (higher granularity, more storage) or recording ages in years (lower precision) versus years and months (higher precision). Comparing medical monitoring data (requiring high precision and granularity for patient safety) with casual fitness tracking data (where lower precision and granularity are sufficient) is appropriate.",
      "Students are not expected to collect data at varying precision or granularity levels. Students are not expected to understand the technical details of data collection processes."
    ],
    "dispositions": [
      "Critical Thinking"
    ],
    "practices": [
      "Inclusive Collaboration: 3. Communicate effectively about computing.",
      "Computational Thinking: 7. Develop and use abstractions."
    ],
    "unpluggedExamples": [
      "To experience how data precision and granularity affect conclusions, students test two different paper airplane designs. First, they use a low-precision, low-granularity method by flying each plane once and estimating the distance using floor tiles or whole feet. Then they use a higher-precision, higher-granularity method by flying each plane five times and measuring the exact distance in centimeters for each trial. Students calculate the average distance for each design and compare how the level of precision and number of data points influence their confidence in determining which plane flew farther."
    ],
    "computerExamples": [
      "Students use a pedometer or activity app to measure their steps over the course of a week, collecting total steps for each student for each day of the week. Students enter their hourly totals into two separate spreadsheets, one collecting hourly data and one collecting daily data. Hourly data is represented in a line graph, and daily data is represented in a bar graph. Students will evaluate which level of granularity and precision is needed for determining which day a student is most active versus determining what time of day a student is most active."
    ]
  },
  {
    "id": "MS-DAT-DC-22",
    "title": "Explain how data and its associated metadata can be used to answer questions.",
    "grade": "MS",
    "concept": "Data & Analysis",
    "subconcept": "Data Collection & Preparation",
    "boundaries": [
      "Students should be able to explain how data and metadata serve different but complementary purposes when answering questions. Students should understand that metadata is data about data (i.e., it provides context that helps interpret the primary data content). For example, a photo's image data shows what was captured, whereas its metadata (e.g., timestamp, location, camera settings) provides context about when, where, and how the photo was taken. Students should be able to use computational tools to view metadata (e.g., viewing file properties, examining web page source code). Students should recognize that metadata can be collected automatically without their explicit knowledge (e.g., their phone adding location and time data to photos).",
      "Students are not expected to understand technical standards for metadata formats or structures. Students are not required to focus on any particular metadata tool or to manually create or edit metadata fields. Students are not expected to provide exhaustive lists of all possible metadata types for different file formats."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 2. Respect others' rights and dignity when creating computing technologies.",
      "Inclusive Collaboration: 3. Communicate effectively about computing."
    ],
    "computerExamples": [
      "Students work in small groups to examine a set of digital artifacts, such as photos, documents, or web pages, and use built-in tools to view both the data and its associated metadata. Each group identifies questions that can be answered using the primary data (e.g., what is shown) and questions that require metadata (e.g., when or where it was created). Students discuss how the metadata changes or deepens their interpretation of the data and note cases where metadata may be collected automatically. To demonstrate understanding, students create a brief explanation or annotated example showing how data and metadata together can be used to answer a specific question."
    ],
    "choiceExamples": [
      "Students examine a screenshot of a news article or social media post along with its metadata (e.g., publication date, author, URL, geolocation tag). Students identify which questions can be answered by the content itself and which require metadata (e.g., \"Who wrote this?\" \"When was it published?\"). They discuss how missing or misleading metadata might affect credibility and explain how metadata helps determine whether information is current or reliable."
    ]
  },
  {
    "id": "MS-DAT-DC-23",
    "title": "Use a computational tool to sort, filter, group, and summarize structured data.",
    "grade": "MS",
    "concept": "Data & Analysis",
    "subconcept": "Data Collection & Preparation",
    "boundaries": [
      "Students should use a spreadsheet or other age-appropriate computational tool to apply basic operations such as sorting, filtering, grouping, and calculating simple summaries (e.g., counts, averages) on a structured dataset. Students can work with a pre-existing data set of a grade-level-appropriate size. Students should explain why they are using each operation and how it helps answer their data question (e.g., \"I am filtering the data to show only results from 2023 so I can analyze recent trends,\" \"I am grouping by product type and calculating total sales to find our best-selling category.\")",
      "Students do not need to collect data to fulfill this standard. Students are not expected to clean messy datasets, correct inconsistencies, restructure text fields, or prepare unstructured data for analysis. Students do not need to master any computational programs or software to transform data."
    ],
    "dispositions": [
      "Critical Thinking"
    ],
    "practices": [
      "Inclusive Collaboration: 3. Communicate effectively about computing.",
      "Computational Thinking: 7. Develop and use abstractions."
    ],
    "computerExamples": [
      "Students use a spreadsheet to filter the data from a structured dataset showing Bus_Route, Number_of_Students, Day_of_Week, and On_Time_Status. They filter the data to focus on one route, group by day of the week, and calculate the number of late arrivals. Students explain how each operation helps answer a question such as \"Which route has the most delays?\"",
      "Students use a computational tool to filter the data from a dataset showing daily water usage for different areas of a school building (e.g., cafeteria, gym, classrooms). They filter the data to focus on a specific week, group the data by location, and calculate total usage for each area. Students then sort the results to identify which area used the most water and explain how their use of filtering, grouping, and summarizing helped them answer their data question."
    ]
  },
  {
    "id": "MS-DAT-DC-24",
    "title": "Analyze options to address a data quality issue.",
    "grade": "MS",
    "concept": "Data & Analysis",
    "subconcept": "Data Collection & Preparation",
    "boundaries": [
      "Students should be able to identify common data quality issues, such as missing data and incorrect formatting, as well as investigate their causes. Students should also be able to develop multiple approaches for addressing data quality issues, such as deleting records with a lot of missing attributes, reformatting data that doesn't conform to expected values, or leaving the data as is. Students should evaluate the outcomes of each approach to addressing data quality and consider how removing data can introduce bias into a data set. Students should be focused on the human oversight of errors in data to prepare them to understand how decisions made by humans in the development of automation tools can impact others. Students can be provided with a data set to analyze.",
      "Students are not expected to choose a \"correct\" approach for addressing data quality. Students should be focused on analyzing and evaluating solutions. Students are not expected to work with large, complex datasets, nor do they need to generate their own data with errors to analyze. Students are not expected to use automation tools to identify errors."
    ],
    "dispositions": [
      "Critical Thinking",
      "Curiosity"
    ],
    "practices": [
      "Computational Thinking: 9. Test and refine computing technologies.",
      "Human-Centered Design: 11. Use iterative design processes."
    ],
    "unpluggedExamples": [
      "Students review two pages from a \"scientist's\" weather journal tracking daily temperature and precipitation over two weeks. The dataset includes intentional errors such as missing values, unusual outliers, and inconsistent formatting (e.g., mixing units, writing dates differently). In small groups, students identify data quality issues, investigate possible causes of the errors, and develop multiple approaches for addressing them (e.g., deleting records, correcting formatting, leaving unusual values unchanged). Groups then present their proposed solutions and discuss the trade-offs of each approach, including how certain decisions (such as deleting outliers) might introduce bias or change the dataset's conclusions. Students reflect on whether there is a single \"correct\" solution or multiple reasonable approaches."
    ],
    "computerExamples": [
      "Using a spreadsheet file containing the sales data from the school's recent bake sale, with columns for Item, Quantity Sold, Price per Item, and Total Sales, all of which contain errors, students utilize spreadsheet tools like sorting and filtering to identify the errors in the data and then brainstorm solutions to correcting the errors. Students apply their solutions to the dataset and write a justification explaining how their corrections made the data more accurate and reliable for calculating the bake sale's total profit."
    ]
  },
  {
    "id": "MS-DAT-DI-25",
    "title": "Use a computational tool to identify relationships among variables in a dataset and make a classification or prediction.",
    "grade": "MS",
    "concept": "Data & Analysis",
    "subconcept": "Data Investigation",
    "boundaries": [
      "Students should use spreadsheets or programming tools to identify relationships between different variables in a large dataset. Once a relationship is identified, it can be used to make a prediction. Students should critically analyze their predictions to see if they make sense for unknown conditions or input. Students should recognize that many artificial intelligence systems work by identifying relationships and making predictions.",
      "Students are not required to understand statistics beyond what is covered in sixth grade math standards."
    ],
    "dispositions": [
      "Reflectiveness",
      "Critical Thinking"
    ],
    "practices": [
      "Inclusive Collaboration: 4. Manage computing projects.",
      "Computational Thinking: 7. Develop and use abstractions."
    ],
    "computerExamples": [
      "Students use a spreadsheet to analyze a dataset about school cafeteria purchases (e.g., item type, price, number sold). They identify relationships between variables (e.g., between price and number sold) and classify items as \"high demand\" or \"low demand\" based on patterns in the data. Students explain how identifying relationships helps them make informed classifications.",
      "Students use a spreadsheet to analyze a dataset with at least two variables (e.g., study time and quiz score, temperature and ice cream sales, rainfall and plant growth). They create a scatter plot to identify patterns or relationships between the variables and use the observed trend to make a prediction (e.g., estimating a quiz score based on study time). Students then evaluate whether their prediction is reasonable, discuss how incomplete data or omitted variables could affect accuracy, and discuss whether the predictions could impact anyone."
    ]
  },
  {
    "id": "MS-DAT-DI-26",
    "title": "Create data visualizations to show how different design choices can impact the interpretation of the same data.",
    "grade": "MS",
    "concept": "Data & Analysis",
    "subconcept": "Data Investigation",
    "boundaries": [
      "Students should generate multiple visualizations for the same data to highlight a key insight they discovered. Students should critically analyze whether the different visualizations are equally clear and accurate, visually appealing, and accessible to all people, including those with visual or auditory disabilities. Students should also critically analyze the visualizations to see if they convey the same message despite different design choices. Students can use representations other than visual to communicate insights from data. Students can work with pre-existing data.",
      "Students are not required to use computational tools, though they may be helpful."
    ],
    "dispositions": [
      "Creativity",
      "Curiosity"
    ],
    "practices": [
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions.",
      "Human-Centered Design: 11. Use iterative design processes."
    ],
    "unpluggedExamples": [
      "Students examine examples of historical data visualizations (e.g., the Napoleonic March Map, the John Snow Cholera Map) and discuss how design choices (e.g., scale, color, layout, symbols) affect interpretation. Using a printed dataset, they create two different visualizations by hand (e.g., a bar graph and a pie chart, two graphs with different scales). Students compare how their design choices influence clarity and interpretation and revise one version to improve accuracy and accessibility for diverse audiences."
    ],
    "computerExamples": [
      "Students are given a dataset and an initial visualization. Using a computational tool, they create two additional visualizations of the same data using different design choices (e.g., scale adjustments, color schemes, chart types). Students compare how each design affects interpretation and discuss whether any version unintentionally exaggerates or minimizes trends. They revise one visualization to improve clarity, accuracy, and accessibility for diverse users."
    ]
  },
  {
    "id": "MS-DAT-DI-27",
    "title": "Summarize a data investigation process, including potential biases, limitations, and supporting evidence.",
    "grade": "MS",
    "concept": "Data & Analysis",
    "subconcept": "Data Investigation",
    "boundaries": [
      "Students should describe a data investigation, including the original question, how the data was collected and analyzed, and the key decisions made during the process. They can describe an investigation they completed individually or with a team or they can interview someone else and report on that person's process. Students should explain the motivation for the investigation, evaluate whether the results were expected or satisfactory, and identify potential sources of bias and limitations. They should clearly connect their conclusions to the evidence gathered during the investigation.",
      "Students are not expected to collect actual data, but rather reflect on a process that is already completed. Students are not required to use computational tools, but they may find them helpful."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Inclusive Collaboration: 5. Act responsibly in computing collaborations.",
      "Computational Thinking: 6. Define computational problems."
    ],
    "unpluggedExamples": [
      "Students review a completed class data investigation (e.g., a survey about homework time, a study of plant growth). In small groups, they summarize the investigation by identifying the original question, how the data was collected, cleaned, analyzed, and presented, and the key decisions made during the process. They discuss what data may have been left out, possible sources of bias, and whether the conclusions are fully supported by the evidence."
    ],
    "computerExamples": [
      "Students are given a completed dataset and corresponding visualization from a prior investigation (e.g., school recycling habits, cafeteria preferences). Using a digital tool such as a shared document or slide presentation, they create a structured summary of the investigation, describing the original question, data collection and analysis methods, and the conclusions drawn. Students identify potential limitations or biases (e.g., missing groups, small sample size, design choices in the visualization) and explain whether the evidence adequately supports the conclusions."
    ]
  },
  {
    "id": "MS-DAT-IM-28",
    "title": "Explain the benefits and risks of allowing personal data and metadata to be collected and used in datasets, including issues of data ownership, privacy, and sovereignty.",
    "grade": "MS",
    "concept": "Data & Analysis",
    "subconcept": "Impacts of Data Science",
    "boundaries": [
      "Students should be able to explain the benefits and risks of allowing personal data and metadata to be collected by websites, apps, and other computing technologies. Students should understand that benefits may include personalized recommendations, improved services based on user data, or free access to platforms in exchange for data collection. Students should recognize risks including loss of privacy (e.g., location tracking, browsing history collection), unauthorized sale or sharing of personal data, and reduced control over how information is used (data ownership). Students should also understand basic concepts of data sovereignty, such as how data collected in one country may be stored or governed under another country's laws.\nStudents are not expected to understand technical data protection methods (e.g., encryption, secure protocols) or analyze specific legal frameworks (e.g., General Data Protection Regulation [GDPR], the Children's Online Privacy Protection Act [COPPA]). Students are not required to create technical explanations of cybersecurity systems or evaluate the technical adequacy of privacy policies."
    ],
    "dispositions": [
      "Critical Thinking"
    ],
    "practices": [
      "Inclusive Collaboration: 3. Communicate effectively about computing.",
      "Inclusive Collaboration: 5. Act responsibly in computing collaborations."
    ],
    "unpluggedExamples": [
      "Students read a short story about a wearable fitness tracker. Working in groups, they list the benefits (e.g., tracking progress or motivating exercise) and the risks (e.g., companies sharing their health data)."
    ],
    "computerExamples": [
      "Students explore the privacy settings of a sample social media account or mock app. They make decisions about which information to share and explain why."
    ]
  },
  {
    "id": "MS-DAT-IM-29",
    "title": "Analyze how decisions made at different stages of working with data can lead to biased data, misleading conclusions, and compromised AI models.",
    "grade": "MS",
    "concept": "Data & Analysis",
    "subconcept": "Impacts of Data Science",
    "boundaries": [
      "Students should be able to recognize that decisions made during data collection, data processing, data analysis, and data presentation all involve human choices and that those choices can, often unintentionally, introduce bias or distort results. Students should examine simple examples to identify how limitations or assumptions at different stages can affect interpretations and conclusions and how those same limitations may influence the performance of AI models trained on the data. Students should be able to explain how these limitations shape conclusions and outcomes.",
      "Students are not required to learn advanced statistical methods, the technical details of AI training algorithms, or programming-level solutions to bias. Students are not required to have deep knowledge of machine learning mathematics or data science processes."
    ],
    "dispositions": [
      "Critical Thinking"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Human-Centered Design: 12. Design computing technologies that empower and inform users."
    ],
    "unpluggedExamples": [
      "Students design a survey about favorite school lunches, but collect responses from only one grade level. They compare those results to a schoolwide dataset and identify how limiting data collection affected representation and conclusions. Students analyze how the initial decision about whom to survey introduced bias and discuss how using the smaller dataset to train a simple recommendation system (e.g., suggesting future lunch menus) could lead to unfair outcomes for other grade levels."
    ],
    "computerExamples": [
      "Students examine two graphs created from the same dataset, one with a consistent scale and one with a manipulated scale that exaggerates differences. They analyze how presentation choices influence interpretation and discuss how misleading visualizations could affect decision-making."
    ]
  },
  {
    "id": "MS-SYS-HW-30",
    "title": "Examine differences between computing systems based on user needs, system requirements, and potential societal, environmental, and ethical impacts.",
    "grade": "MS",
    "concept": "Systems & Security",
    "subconcept": "Hardware & Software",
    "boundaries": [
      "Students should compare multiple computing systems based on features and system requirements (e.g., storage capacity, connectivity, accessibility features). Students should identify user needs (e.g., portability, cost, battery life) and provide reasoning for system choices. Students should connect at least one societal, environmental, or ethical impact to system choice (e.g., digital divide due to cost, energy consumption and e-waste, privacy and accessibility concerns).",
      "Students are not expected to explain detailed technical specifications (e.g., processor clock speeds, low-level architecture)."
    ],
    "dispositions": [
      "Reflectiveness",
      "Curiosity"
    ],
    "practices": [
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions.",
      "Human-Centered Design: 12. Design computing technologies that empower and inform users."
    ],
    "unpluggedExamples": [
      "Students research and debate the societal, environmental, and ethical implications of different computing systems (e.g., cloud vs. local storage, proprietary vs. open-source software). Teams are assigned to represent different stakeholders (e.g., users, developers, environmentalists, policymakers). Students present arguments and propose recommendations in response to guided questions (e.g., How does each system meet user needs? What are the trade-offs in energy use, accessibility, and privacy?)."
    ],
    "computerExamples": [
      "Students use a simulation tool to model two computing systems. One is optimized for speed and the other for energy efficiency. Students define user needs (e.g., gaming vs. data archiving). They simulate system performance under different conditions and analyze trade-offs in usability, environmental impact, and ethical concerns (e.g., data privacy, accessibility)."
    ]
  },
  {
    "id": "MS-SYS-HW-31",
    "title": "Describe computing devices used in various industries, their basic functions, and how they are used to accomplish tasks or solve problems.",
    "grade": "MS",
    "concept": "Systems & Security",
    "subconcept": "Hardware & Software",
    "boundaries": [
      "Students should learn about computing devices used in various industries and describe their basic functions. Devices might include robots, electronic control units in vehicles, medical imaging devices, automated manufacturing equipment, and agricultural sensors. Students should identify how these devices use input, output, processing, storage, and (when applicable) mechanical interactions to accomplish specific tasks or solve problems within industries such as medicine, agriculture, or manufacturing. Students should have agency in selecting industries and devices to study.",
      "Students are not expected to build or program devices. Students do not need to demonstrate advanced technical fluency in hardware or software integration."
    ],
    "dispositions": [
      "Reflectiveness",
      "Curiosity"
    ],
    "practices": [
      "Inclusive Collaboration: 3. Communicate effectively about computing.",
      "Computational Thinking: 6. Define computational problems."
    ],
    "unpluggedExamples": [
      "Students select and analyze a real-world computing device used in an industry of their choice (e.g., robotic arm in manufacturing, wearable health monitor, smart agricultural sensor) and then follow these steps: 1. Read and analyze: Students examine a case study and identify the device's purpose and the problem it solves. 2. Break down functions: In small groups, students describe how the device uses input, processing, output, storage, and (if applicable) mechanical interaction to accomplish its task. 3. Create a model representation: Students create a labeled physical model using classroom materials (e.g., cardboard, pipe cleaners, paper circuits) that represents the device's basic components and illustrates how information flows through the system. 4. Present and reflect: Students present their model, explaining: (a) the device's basic functions, (b) how it solves an industry-specific problem, and (c) any societal or environmental considerations related to its use."
    ],
    "computerExamples": [
      "Students select an industry (e.g., agriculture, medicine, manufacturing) and investigate a computing device used in that field, such as a robotic arm, a medical imaging device, a vehicle control unit, or an agricultural sensor. Using a simulation or interactive model, students identify and describe the device's basic functions, including its inputs, processing, outputs, and storage components, and any mechanical interactions involved. Students explain what problem the device is designed to solve, how it accomplishes its task within the industry, and what trade-offs or limitations (e.g., cost, accuracy, environmental impact) affect its use."
    ]
  },
  {
    "id": "MS-SYS-SE-32",
    "title": "Explain the effects of not using the CIA triad when working with data.",
    "grade": "MS",
    "concept": "Systems & Security",
    "subconcept": "Security",
    "boundaries": [
      "Students should recognize and explain what happens when each element of the CIA (confidentiality, integrity, and availability) triad is not maintained. When confidentiality is compromised, sensitive data is exposed (e.g., leaked passwords, shared personal information). When integrity is compromised, data becomes corrupted or altered (e.g., incorrect grades in a school database). When availability is compromised, systems become inaccessible (e.g., a denial-of-service attack blocking a website). Students should apply the CIA triad to age-appropriate, relatable contexts (e.g., school accounts, social media, online gaming), demonstrating understanding of how failures connect to real-world impacts.",
      "Students are not expected to conduct professional-level security audits or develop deep cryptography knowledge."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Inclusive Collaboration: 3. Communicate effectively about computing.",
      "Human-Centered Design: 12. Design computing technologies that empower and inform users."
    ],
    "unpluggedExamples": [
      "In small groups students receive scenario cards (e.g., password leaks, altered grades, denial-of-service) and identify which CIA element failed, describe the consequences for users and systems, and propose age-appropriate prevention strategies. Groups present findings and compare cases across contexts (e.g., school accounts, social media, online gaming). They respond to multiple teacher prompts (e.g., \"Which CIA element failed?\" \"What were the consequences?\" \"How could this be prevented?\")"
    ],
    "choiceExamples": [
      "Students work individually or in pairs to identify the specific failures in teacher-run simulations that intentionally demonstrate failures (e.g., overly broad sharing settings to show confidentiality loss, silent modification of a document to show integrity loss, temporary account lockouts to show availability loss). They explain the effect of the failure on tasks and users and recommend safeguards. In a wrap-up discussion, students talk about how those safeguards would change behavior or system settings."
    ]
  },
  {
    "id": "MS-SYS-SE-33",
    "title": "Evaluate common types of cyber attacks and preventions.",
    "grade": "MS",
    "concept": "Systems & Security",
    "subconcept": "Security",
    "boundaries": [
      "Students should identify and describe common types of cyber attacks, such as phishing, malware, ransomware, and social engineering. They should be able to evaluate how these attacks exploit human behavior and system vulnerabilities. Students could also explore real-world examples of cyber incidents and their consequences. Students should learn to apply basic prevention strategies, such as using strong passwords, enabling multifactor authentication, and recognizing suspicious activity.",
      "Students are not expected to investigate complex cyber attacks or use professional security tools. They do not need to break into systems, test network defenses, or analyze how malware is built. Students are also not expected to configure advanced security settings or understand technical protocols used in industry."
    ],
    "dispositions": [
      "Critical Thinking",
      "Resourcefulness"
    ],
    "practices": [
      "Inclusive Collaboration: 3. Communicate effectively about computing.",
      "Computational Thinking: 6. Define computational problems."
    ],
    "unpluggedExamples": [
      "Students work in small groups to analyze brief, realistic cyber attack scenarios (e.g., phishing emails, fake tech-support calls, infected downloads/malware). For each scenario, groups identify the attack type, how it works, who is vulnerable and why, and key warning signs. As a synthesis activity, each group produces a prevention artifact (e.g., an unplugged Prevention Poster, a plugged meme/short video) that lists warning signs, clear steps to avoid the attack, and a memorable slogan or PSA-style message for peers."
    ],
    "computerExamples": [
      "Students work in small groups to create a meme/short video that lists warning signs, clear steps to avoid the attack, and a memorable slogan or PSA-style message for peers based on an analysis of cyber attack scenarios (e.g., phishing emails, fake tech-support calls, infected downloads, malware)."
    ]
  },
  {
    "id": "MS-SYS-NT-34",
    "title": "Model how information in a network is broken down into packets, transmitted between devices, and reassembled.",
    "grade": "MS",
    "concept": "Systems & Security",
    "subconcept": "Networks",
    "boundaries": [
      "Students should be able to model how data is split into packets, encoded into binary, transmitted independently across a network, and reassembled at the destination. Students should also identify common issues such as packet loss, explain possible causes (e.g., congestion, interference, faulty hardware), and describe basic strategies to reduce or prevent packet loss.",
      "Students are not expected to explore networking protocols in detail (e.g., TCP/IP) or to configure real-world networking hardware (routers, switches, servers)."
    ],
    "dispositions": [
      "Critical Thinking",
      "Resourcefulness"
    ],
    "practices": [
      "Computational Thinking: 6. Define computational problems.",
      "Computational Thinking: 7. Develop and use abstractions."
    ],
    "unpluggedExamples": [
      "Students work in small groups to model network transmission by breaking a short message into numbered \"packets\" using cards or strips of paper. Group members act as network devices, sending packets along different paths across the room before reassembling them at the destination. The class then simulates packet loss by removing or delaying a packet and discusses what happens when information is missing or out of order. To demonstrate understanding, students explain or document how packets are transmitted and reassembled and describe one cause of packet loss and one strategy to reduce its impact."
    ],
    "computerExamples": [
      "Students use a simple network simulator to visualize how packets are transmitted across a network. They observe how packets from one message may take different paths and still arrive at the destination in the correct order."
    ]
  },
  {
    "id": "MS-SYS-NT-35",
    "title": "Explain how the resilience of the internet depends on interconnected devices and their roles and functions within the network.",
    "grade": "MS",
    "concept": "Systems & Security",
    "subconcept": "Networks",
    "boundaries": [
      "Students should be able to explain how the internet is made up of interconnected devices that each serve specific roles. For example, routers direct traffic between networks, servers host information, clients (e.g., laptops, phones) request and use data, and switches connect devices within a local network. Students should also describe how redundancy (multiple pathways between devices) supports resilience, allowing communication to continue even if some devices or connections fail.",
      "Students are not expected to demonstrate technical knowledge of networking protocols (e.g., TCP/IP) or to configure or analyze real-world enterprise-level networking systems."
    ],
    "dispositions": [
      "Curiosity",
      "Critical Thinking"
    ],
    "practices": [
      "Inclusive Collaboration: 3. Communicate effectively about computing.",
      "Computational Thinking: 6. Define computational problems."
    ],
    "unpluggedExamples": [
      "Students create a physical \"map\" of the internet in the classroom using index cards for devices (servers, routers, clients) and string for connections. They simulate what happens when one connection or device \"fails\" and trace how data still finds another path, modeling internet resilience."
    ],
    "computerExamples": [
      "Students use online tools to explore real internet infrastructure. They compare how many \"hops\" it takes to reach different websites and discuss why multiple routes exist."
    ]
  },
  {
    "id": "MS-SYS-IM-36",
    "title": "Collaborate to improve the design of a computing system to meet the needs of diverse users.",
    "grade": "MS",
    "concept": "Systems & Security",
    "subconcept": "Impacts of Computing Systems",
    "boundaries": [
      "Students should recognize that computing systems need to be designed with accessibility and inclusivity in mind so they can be better used by people with different needs, abilities, and ways of thinking. Examples include providing options for closed captions, adjusting font sizes or colors for readability, providing alternative input devices (like voice control or adaptive keyboards), and including features that support the needs of neurodiverse users. Students should collaborate in teams to propose and refine designs that make a system more inclusive. Students may conduct simple peer testing to evaluate design improvements.\nStudents are not expected to design hardware from scratch or write complex code for accessibility features. Students do not need to perform professional-level usability testing."
    ],
    "dispositions": [
      "Creativity",
      "Sense of Belonging"
    ],
    "practices": [
      "Inclusive Collaboration: 5. Act responsibly in computing collaborations.",
      "Human-Centered Design: 12. Design computing technologies that empower and inform users."
    ],
    "computerExamples": [
      "Students work in pairs to improve the accessibility of a small program or digital activity by considering both software design and system-level features. Each pair selects two accessibility goals (e.g., multiple ways to access information, alternative input methods, reduced cognitive load) and proposes improvements that may include clearer instructions, optional hints, adjustable display settings, compatibility with keyboard-only navigation or voice input, or integration with built-in operating system accessibility tools (e.g., screen readers, text-to-speech). Pairs exchange designs for a brief usability test, gathering feedback on how well the revised system supports different user needs. To demonstrate understanding, students present a before-and-after comparison explaining which system-level and interface changes they made, who benefits from them, and how peer feedback informed refinements."
    ],
    "choiceExamples": [
      "Students work in teams to evaluate an interactive computing system (e.g., a quiz app mockup, a classroom website, an instructional video interface), identifying barriers related to software design, input methods, and system settings. Teams propose improvements that may involve interface changes (e.g., captions, color contrast adjustments), alternative input options (e.g., keyboard-only navigation, voice control), or compatibility with assistive technologies. After creating a revised mockup or feature plan, teams conduct brief peer testing. To demonstrate understanding, each team submits their revised design and a short rationale that explains how their changes improved accessibility across the computing system."
    ]
  },
  {
    "id": "MS-SYS-IM-37",
    "title": "Examine how access to computing systems can vary based on personal and social factors, such as physical ability, geographic location, socioeconomic status, and age.",
    "grade": "MS",
    "concept": "Systems & Security",
    "subconcept": "Impacts of Computing Systems",
    "boundaries": [
      "Students should investigate how access to computing systems varies across groups and regions, considering factors like income, physical accessibility, community resources, and infrastructure. For example, students may compare access to broadband internet in urban versus rural areas or explore how adaptive technologies support people with disabilities. Students should analyze examples of digital divides at the personal (home access), the school (device availability), and the community (e.g., libraries, Wi-Fi hotspots) levels. Students may discuss the role of government or nonprofits in expanding access.",
      "Students are not expected to perform statistical analyses of large national datasets, but they may use pre-curated datasets, maps, or local surveys. Students do not need to perform advanced policy evaluation."
    ],
    "dispositions": [
      "Critical Thinking",
      "Curiosity"
    ],
    "practices": [
      "Inclusive Collaboration: 3. Communicate effectively about computing.",
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions."
    ],
    "unpluggedExamples": [
      "Students work in groups to complete the same digital task, but each group is assigned different computing access conditions (e.g., fast internet, slow devices, shared device, limited access time). After completing the task, students compare how their level of access affected efficiency, frustration level, and overall task completion. Students then debrief on fairness and social impacts experienced in their groups."
    ],
    "computerExamples": [
      "Students analyze curated datasets or maps showing broadband access by region and create visualizations (e.g., charts, infographics) to highlight patterns of inequity. Students examine which groups or regions have greater or lesser access and discuss contributing factors (e.g., income, infrastructure, geographic location). Students conclude by proposing strategies that could potentially improve access."
    ]
  },
  {
    "id": "MS-SOC-HI-38",
    "title": "Compare the roles of individuals, communities, organizations, and governments in shaping computing technologies across major eras in computing history.",
    "grade": "MS",
    "concept": "Computing & Society",
    "subconcept": "History of Computing",
    "boundaries": [
      "Students should identify and describe examples of historical and contemporary individuals, communities, organizations, and governments that have influenced the development of computing technologies. Students explain the motivations of these individuals and groups in advancing computing. Students also recognize how these different actors have interacted with one another. Students compare the different roles these groups have played (e.g., designing, funding, regulating, using technologies) and recognize that these actors sometimes work together or influence one another.",
      "Students are not expected to memorize timelines, technologies, or related facts. They are not expected to conduct deep ethical or social analyses. Students are also not expected to evaluate or rank individuals or groups by their relative importance."
    ],
    "dispositions": [
      "Critical Thinking",
      "Curiosity"
    ],
    "practices": [
      "Inclusive Collaboration: 3. Communicate effectively about computing.",
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions."
    ],
    "unpluggedExamples": [
      "Students are assigned to a stakeholder group (e.g., an individual programmer, a government organization) and argue from their perspective how and why a significant technology (e.g., the internet, artificial intelligence) should be developed. The \"stakeholders\" include Ada Lovelace (individual), open-source software developers (community), the Association for Computing Machinery (organization), and the Cybersecurity and Infrastructure Security Agency (government). Students have access to a profile of their stakeholder group, the technology's historical development, and major world events occurring during the technology's development."
    ],
    "computerExamples": [
      "Students use a digital research tool or interactive timeline to investigate major computing milestones and label each with the type of influence involved (i.e., individual, community, organization, or government). Students will then write brief reflections comparing how these roles changed across computing eras."
    ]
  },
  {
    "id": "MS-SOC-HI-39",
    "title": "Analyze intended and unintended impacts of a historical computing technology on society and the environment.",
    "grade": "MS",
    "concept": "Computing & Society",
    "subconcept": "History of Computing",
    "boundaries": [
      "Students should distinguish between the intended purpose of a computing technology and its unintended consequences. Students identify and describe clear societal and environmental impacts, such as changes in communication, employment, privacy, e-waste, and energy consumption. They make simple cause-and-effect connections between computing technologies and their outcomes.",
      "Students are not expected to conduct cost-benefit analyses or perform complex calculations to determine environmental impacts. They are also not expected to make detailed predictions about future technologies or develop solutions to the unintended effects they identify."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Inclusive Collaboration: 5. Act responsibly in computing collaborations."
    ],
    "unpluggedExamples": [
      "Students in small groups are given an example technology from history and use a large poster to visually map out the technology’s intended societal impacts alongside any unintended social and environmental impacts that it had."
    ],
    "computerExamples": [
      "Students research a specific historic technology using the internet. Students then create a two-column digital infographic that contrasts the intended purpose and societal impacts with its unforeseen impacts, such as e-waste or data privacy issues."
    ]
  },
  {
    "id": "MS-SOC-ET-40",
    "title": "Evaluate when it is appropriate to use AI and other emerging technologies to solve a problem based on their capabilities, limitations, and environmental impacts.",
    "grade": "MS",
    "concept": "Computing & Society",
    "subconcept": "Emerging Technologies",
    "boundaries": [
      "Students should be able to identify what emerging technologies (e.g., AI, robotics, virtual reality, quantum computing) can and cannot currently do and determine whether they are appropriate for addressing a specific problem. They should consider factors such as technical capabilities, reliability, infrastructure requirements, environmental impacts, and the maturity or readiness of the technology.",
      "Students are not expected to understand the underlying mechanics of these technologies, predict future breakthroughs, or design functioning prototypes. They are also not expected to engage in ethical debates about regulation or human rights implications."
    ],
    "dispositions": [
      "Reflectiveness",
      "Critical Thinking"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions."
    ],
    "unpluggedExamples": [
      "Students work in small groups to analyze a set of problem scenarios (e.g., monitoring crop health, improving classroom security, creating immersive historical tours, prioritizing job applications). For each scenario, students evaluate whether an emerging technology (e.g., AI, robotics, virtual reality) is appropriate by considering its current capabilities, limitations, infrastructure needs, and potential environmental impacts. Groups document their decision and reasoning, noting why a technology is suitable, unsuitable, or unnecessary for the task. To demonstrate understanding, students present a brief justification explaining their choice and identifying at least one constraint that influenced their evaluation."
    ],
    "computerExamples": [
      "Students examine a specific real-world problem (e.g., reducing food waste in a cafeteria, improving customer support response time, increasing farm efficiency, enhancing online safety). Students research a real-world AI application (e.g., recommendation systems, chatbots, facial recognition) and create a digital presentation that evaluates the technology's capabilities, limitations, and environmental impacts. Students conclude by recommending whether the technology is appropriate for solving the given problem and justify their reasoning."
    ]
  },
  {
    "id": "MS-SOC-ET-41",
    "title": "Evaluate how the decisions made while designing an emerging technology influence user experiences differently across different communities.",
    "grade": "MS",
    "concept": "Computing & Society",
    "subconcept": "Emerging Technologies",
    "boundaries": [
      "Students should be able to identify and evaluate examples of how design decisions in new and emerging technologies influence user experiences across different communities. They analyze how selected design choices (e.g., accessibility, language, cost, connectivity, geographic context, device availability) can create benefits or barriers for different groups of users. Students may focus on one or more of these factors rather than addressing all dimensions simultaneously.",
      "Students are not expected to conduct usability studies, apply design frameworks, or create prototypes."
    ],
    "dispositions": [
      "Reflectiveness",
      "Resourcefulness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 2. Respect others' rights and dignity when creating computing technologies.",
      "Inclusive Collaboration: 3. Communicate effectively about computing."
    ],
    "unpluggedExamples": [
      "Students research a single emerging technology and identify social, cultural, and ecological impacts within a local or familiar community. In teams, students debate whether the technology's benefits outweigh its harms, citing who is helped, who may be excluded, and potential environmental effects."
    ],
    "computerExamples": [
      "Students examine real-world examples of emerging technologies through videos, articles, or interactive demos. Using guiding questions, they discuss how specific design choices shape different user experiences across communities. Students then debate which design decisions create the greatest benefits or barriers."
    ]
  },
  {
    "id": "MS-SOC-ET-42",
    "title": "Debate ways an emerging technology impacts the social, cultural, and environmental issues in local communities.",
    "grade": "MS",
    "concept": "Computing & Society",
    "subconcept": "Emerging Technologies",
    "boundaries": [
      "Students should be able to assess the potential or current impact of emerging technologies to address local community needs. Focusing on a specific emerging technology, students should be able to construct arguments with references for a debate on positive and negative impacts of that technology. Students could either debate which applications of an emerging technology have the greatest or least impact or argue for or against a particular application. Students should pay attention to who is impacted and how they are impacted as well as to costs and harms to the community and environment.",
      "Students are not expected to understand all the technical details of emerging technologies."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Computational Thinking: 8. Create computing technologies."
    ],
    "unpluggedExamples": [
      "Students research and document key points for a debate on either the pros or the cons of whether traffic cameras are a benefit or harm to individuals and the community. Students make recommendations about the privacy of data collected, the potential economic impact (e.g., installation costs, hardware, data storage, people paying fines, court costs) and legal challenges, the potential for increased or decreased safety, and whether the technology suffers from any bias."
    ],
    "computerExamples": [
      "Students engage in a structured debate about how a specific emerging technology (e.g., facial recognition, delivery drones, AI tutoring tools) impacts social, cultural, and environmental issues in their community. Using evidence from credible sources, students argue for or against a particular application, addressing who is affected, potential benefits, and possible harms. An online discussion platform may be used to facilitate real-time responses and visually map connections between arguments."
    ]
  },
  {
    "id": "MS-SOC-HU-43",
    "title": "Analyze how the decisions humans make when using computing technologies have ethical and social consequences.",
    "grade": "MS",
    "concept": "Computing & Society",
    "subconcept": "Humans & Computing",
    "boundaries": [
      "Students should analyze how human choices in the design and use of computing technologies influence fairness, equity, privacy, and social well-being. They should investigate how decisions such as what data to collect, which algorithms to use, or how results are interpreted can lead to different outcomes for individuals and communities. Students should explain how intentional human decisions, rather than the technologies alone, shape these ethical and social impacts and propose ways to use computing more responsibly.",
      "Students are not expected to design or program full computing systems, perform advanced algorithmic audits, or resolve complex ethical dilemmas. Students are not required to take positions on philosophical questions about artificial intelligence, consciousness, or rights."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Computational Thinking: 6. Define computational problems."
    ],
    "unpluggedExamples": [
      "Students investigate how facial recognition is used in public spaces. In groups, they examine how the technology might improve safety or convenience while also raising concerns about privacy and misidentification. Students discuss who might benefit, who might be harmed, and how design and policy choices (e.g., limiting where the technology is used) could change the outcomes."
    ],
    "computerExamples": [
      "Students analyze short case studies of technologies such as recommendation algorithms on streaming platforms or fitness tracking apps. Using a comparison chart, they identify trade-offs (e.g., convenience vs. privacy, personalization vs. fairness). Students explain how human choices (e.g., what data is collected, how results are used) affect these outcomes."
    ]
  },
  {
    "id": "MS-SOC-CE-44",
    "title": "Analyze how workers in different careers use computational thinking to solve real-world problems.",
    "grade": "MS",
    "concept": "Computing & Society",
    "subconcept": "Career Exploration",
    "boundaries": [
      "Students should investigate and describe examples of computational thinking across a range of professions. Students should be able to connect computational thinking concepts such as abstraction, decomposition, and pattern recognition to specific job functions, identifying parallels between how they think when coding and how professionals think when solving domain-specific problems.",
      "Students are not expected to explore specialized programming frameworks or conduct domain-specific simulations that require advanced mathematics, physics, or proprietary software."
    ],
    "dispositions": [
      "Sense of Belonging",
      "Creativity"
    ],
    "practices": [
      "Inclusive Collaboration: 4. Manage computing projects.",
      "Computational Thinking: 6. Define computational problems."
    ],
    "unpluggedExamples": [
      "Students work in small groups to create a Career Computational Thinking Map. Each group receives cards with different careers and short job descriptions, then sorts them by computational thinking concepts such as abstraction, decomposition, and pattern recognition. After sorting, students choose one career and design a poster showing how that professional uses computational thinking to solve a real-world problem (e.g., an architect decomposing a building design into structural components). Groups present their posters to explain the concepts and parallels to coding practices."
    ],
    "computerExamples": [
      "Students use a collaborative digital tool to share research on how professionals apply computational thinking. Each student completes a template with sections for career name, real-world problem, computational thinking concepts, and a simple flowchart or pseudocode of a process (e.g., a logistics manager creating an algorithm for delivery routes). Students upload their completed templates to a shared gallery and review peers' work, commenting on similarities across careers."
    ]
  },
  {
    "id": "MS-SOC-CE-45",
    "title": "Evaluate how automation in technology can create or replace jobs and change how people work.",
    "grade": "MS",
    "concept": "Computing & Society",
    "subconcept": "Career Exploration",
    "boundaries": [
      "Students should explore how automation technologies (e.g., robotics, artificial intelligence, machine learning) have changed or are changing the nature of work across industries and analyze the social and economic trade-offs of automation. Examples where automation improves efficiency, accuracy, and safety as well as cases where it disrupts or replaces jobs are appropriate. Students should also consider how automation affects job tasks and skill requirements, raises ethical and human-centered questions, and prompts workers and industries to adapt through upskilling, reskilling, or new roles.",
      "Students are not expected to design or program automated systems, conduct in-depth economic analyses, or engage in labor-market forecasting."
    ],
    "dispositions": [
      "Critical Thinking",
      "Curiosity"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Computational Thinking: 6. Define computational problems."
    ],
    "unpluggedExamples": [
      "Students conduct interviews with older family members, neighbors, or community members (either in person or via a class virtual call) to learn how automation has changed their work over time. Each student prepares a short list of questions about tasks that were once manual and how technology has altered those tasks or job roles. After the interviews, students create a summary highlighting examples of automation, its benefits, and its challenges and share insights in a class discussion connecting these changes to computational thinking concepts like abstraction and decomposition."
    ],
    "computerExamples": [
      "In teacher-supervised teams (or as a class), students work with a simple AI chatbot or voice assistant to simulate an Automation Advisor. They design a scenario in which a company is considering automating a specific job (e.g., warehouse sorting, customer service). Students interact with the AI to gather ideas about what tasks could be automated, then create a short video or infographic showing the proposed automation plan, its efficiency gains, and potential social impacts."
    ]
  },
  {
    "id": "HS-ALG-PS-01",
    "title": "Design an algorithm using appropriate data structures to solve a problem or express an idea.",
    "grade": "HS",
    "concept": "Algorithms & Design",
    "subconcept": "Algorithmic Problem Solving",
    "boundaries": [
      "Students should create a logical plan for a program that selects a specific way to organize data (e.g., using a list to store a collection of items, using an object to represent a single complex entity) to effectively solve a specific challenge. For example, a student might design a leaderboard system for a game by choosing a list to store player scores and designing a sorting algorithm to arrange them from highest to lowest.",
      "Students are not expected to implement complex data structures (e.g., manual memory management for linked lists). The focus is on the selection and application of existing high-level structures available in modern programming languages to support the algorithm's goal."
    ],
    "dispositions": [
      "Critical Thinking",
      "Resourcefulness"
    ],
    "practices": [
      "Computational Thinking: 7. Develop and use abstractions.",
      "Computational Thinking: 9. Test and refine computing technologies."
    ],
    "unpluggedExamples": [
      "Students are given a set of building instructions that repeat the same 10 steps for four different \"towers.\" They must optimize the instructions by creating a \"Tower Procedure.\" They write the 10 steps once and then give a single command: \"Build Tower\" four times. They discuss how this makes the \"algorithm\" for building easier to follow."
    ],
    "computerExamples": [
      "Students are tasked with designing a \"Contact Manager\" application. They must decide whether to store the contacts in a simple list of strings or an array of objects where each object contains a name, phone number, and email. They then design the algorithm (in pseudocode or a flowchart) for searching through that structure to find a specific person by their last name."
    ]
  },
  {
    "id": "HS-ALG-PS-02",
    "title": "Optimize the design of an algorithm using procedural abstraction and control structures.",
    "grade": "HS",
    "concept": "Algorithms & Design",
    "subconcept": "Algorithmic Problem Solving",
    "boundaries": [
      "Students should evaluate existing algorithms to identify redundancies, inefficiencies, or unclear logic, and then refine them using procedural abstraction (e.g., defining functions or methods that encapsulate repeated steps). They should also apply control structures, including iteration and selection, to streamline processes and improve the algorithm's clarity, efficiency, and reusability. For example, a long, repetitive script for calculating student grades could be optimized by creating a \"calculateGPA\" procedure and using a loop to process a list of scores.",
      "Students are not expected to perform formal Big-O complexity analysis or optimize at the assembly/hardware level. This standard does not require the use of advanced dynamic programming or complex recursive optimizations, as the focus is on the structural improvement of the logic using fundamental programming constructs."
    ],
    "dispositions": [
      "Critical Thinking",
      "Creativity"
    ],
    "practices": [
      "Computational Thinking: 6. Define computational problems.",
      "Computational Thinking: 7. Develop and use abstractions."
    ],
    "computerExamples": [
      "Students begin with a basic thermostat algorithm that continuously checks the temperature every minute and turns the heater or air conditioner on or off based on the current reading. This initial version may repeatedly toggle the system on and off or continue checking even when the temperature is stable. Students optimize the algorithm by creating a procedure called regulateTemp that groups temperature monitoring and adjustment into a reusable abstraction. They add conditional logic that includes a tolerance range (e.g., ±1 degree) to prevent unnecessary system toggling. They also redesign the loop so that it reduces how often the system checks the temperature once the target range is reached or exits the adjustment loop once the temperature is stable. Through these changes, students see how procedural abstraction and improved control structures make the algorithm more efficient, reduce unnecessary operations, and create clearer, more maintainable code."
    ],
    "choiceExamples": [
      "Students start with a basic, inefficient algorithm that checks every number in a list. To improve it, they create a SearchPattern function that groups the pattern-finding steps into one reusable procedure (procedural abstraction). They also add a While loop with a break, so the algorithm stops as soon as it finds what it is looking for instead of checking every remaining number. This helps students see how organizing code into functions and using control structures can make an algorithm clearer and faster."
    ]
  },
  {
    "id": "HS-ALG-PS-03",
    "title": "Evaluate algorithms for efficiency, correctness, and clarity, using metrics or test cases.",
    "grade": "HS",
    "concept": "Algorithms & Design",
    "subconcept": "Algorithmic Problem Solving",
    "boundaries": [
      "Students should analyze algorithms for efficiency (time or memory use), correctness of outputs, and clarity (human readability), using simple metrics or test cases. For example, they could compare two algorithms for finding the largest number in a list by testing runtime when using different sized lists. Metrics may be qualitative or comparative (not formal analysis).",
      "Students are not expected to apply formal mathematical proofs or Big O notation. Students are not required to analyze all possible inputs."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Computational Thinking: 9. Test and refine computing technologies."
    ],
    "unpluggedExamples": [
      "Students find a name in a physical phone book. One student flips page by page (linear search), while another opens to the middle and eliminates halves (binary search). Students evaluate both for efficiency (number of flips) and clarity (which set of instructions is easier to follow?)."
    ],
    "computerExamples": [
      "Students are given two versions of a program that calculates a Fibonacci sequence. One is short, but highly inefficient (recursive). The other is longer, but much faster (iterative). Students run both with large inputs to see which one \"hangs\" (efficiency), check the math (correctness), and rate the readability of the comments (clarity)."
    ]
  },
  {
    "id": "HS-ALG-PS-04",
    "title": "Describe the differences between deterministic and probabilistic algorithms.",
    "grade": "HS",
    "concept": "Algorithms & Design",
    "subconcept": "Algorithmic Problem Solving",
    "boundaries": [
      "Students should be able to explain that deterministic algorithms always produce the same output from a specific input and follow the same sequence of states, whereas probabilistic (randomized) algorithms use a source of randomness as part of their logic, which may result in different outputs or runtimes across different executions. For example, students could describe how a deterministic search algorithm always checks a list in a fixed order, whereas a probabilistic approach might pick elements at random to find a target more quickly in certain datasets.",
      "Students are not expected to calculate formal probability distributions or perform complex mathematical proofs."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Computational Thinking: 6. Define computational problems."
    ],
    "unpluggedExamples": [
      "To demonstrate deterministic logic, students follow a rigid set of instructions to get from the classroom to the cafeteria: \"Turn right, walk 50 feet, turn left.\" Every student who follows this precisely ends up at the same door. To demonstrate probabilistic logic, students are told: \"Walk to the hallway, then flip a coin. If heads, turn left, and if tails, turn right. If you hit a wall, flip again.\" Students arrive at different destinations or take different amounts of time to reach the cafeteria, illustrating how randomness affects the process."
    ],
    "computerExamples": [
      "Students compare two programs. Program A (deterministic) calculates the area of a circle using the fixed formula A = π*r^2. Program B (probabilistic) uses a Monte Carlo method where the computer \"throws\" 1, 000 random digital darts at a square and counts how many land inside a circle to estimate the value of π. Students run Program B multiple times to observe how the estimated value of π changes slightly with each run due to the randomness."
    ]
  },
  {
    "id": "HS-ALG-PS-05",
    "title": "Evaluate AI-generated output to assess bias, accuracy, and potential harms.",
    "grade": "HS",
    "concept": "Algorithms & Design",
    "subconcept": "Algorithmic Problem Solving",
    "boundaries": [
      "Students should analyze and critique AI-generated content (e.g., text, images, code) for accuracy, bias, and potential harms. For example, they might examine how an image-generation tool underrepresents certain groups or produces inaccurate results due to biased training data. Students should focus on critical evaluation of outputs rather than technical implementation.",
      "Students are not expected to build or debug AI models or understand their internal mathematical algorithms."
    ],
    "dispositions": [
      "Critical Thinking",
      "Sense of Belonging"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Computational Thinking: 9. Test and refine computing technologies."
    ],
    "unpluggedExamples": [
      "Students are given \"draft articles\" supposedly written by an AI about a local school event. They are also given the actual fact sheet from the event. Students must use a red pen to mark up the draft for accuracy (finding names or dates the AI got wrong) and identify any slanted language or bias (e.g., if the AI only interviewed one specific group of students). Finally, they discuss the potential harm if the unedited article were published in the school newspaper."
    ],
    "computerExamples": [
      "Students use an AI image generator to create pictures for various professions (e.g., CEO, housekeeper, software engineer). They run the prompt 10 times and create a tally of the demographics represented. Students then evaluate the data to see if it matches real-world statistics or if it reflects historical biases and stereotypes. They conclude by writing a model report detailing the risks of using these images in an official marketing campaign."
    ]
  },
  {
    "id": "HS-ALG-ML-06",
    "title": "Justify the selection of a type of AI algorithm to accomplish a task.",
    "grade": "HS",
    "concept": "Algorithms & Design",
    "subconcept": "Machine Learning",
    "boundaries": [
      "Students should support the selection of an AI algorithm for a specific task by evaluating its strengths and limitations relative to the problem requirements. This justification may consider data size and type, human interpretability, and desired outcomes. Students should focus on evaluating appropriateness, not technical construction. For example, students might explain that a Decision Tree is suitable for classifying spam emails because its logic is transparent and easy to explain, even if less accurate than other models.",
      "Students are not expected to understand or implement the underlying mathematics or statistics of these algorithms."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Inclusive Collaboration: 3. Communicate effectively about computing.",
      "Computational Thinking: 7. Develop and use abstractions."
    ],
    "unpluggedExamples": [
      "Students are presented with two scenarios: (1) Identifying who is eligible for the \"Honor Roll\" based on GPA and attendance, and (2) Detecting \"suspicious\" login activity on school computers. Students must write a Selection Memo justifying which AI algorithm or approach to use for each. They might argue that the Honor Roll needs a rule-based system for fairness and interpretability (it must be clear why someone was or wasn't chosen). For login detection, they might justify a data-driven approach because suspicious patterns change constantly and are too complex for static rules."
    ],
    "computerExamples": [
      "Students are given a dataset of mythical creatures and asked to build a classifier. They first try a simple Decision Tree (rule-based) and then a K-Nearest Neighbor model (data-driven) using a visual, block-based machine learning platform. After testing both, students must create a short presentation justifying their final selection based on which model was more accurate and which was easier for a user to understand in terms of interpretability."
    ]
  },
  {
    "id": "HS-ALG-ML-07",
    "title": "Evaluate training data by examining its source, quality, representativeness, potential biases, and privacy implications.",
    "grade": "HS",
    "concept": "Algorithms & Design",
    "subconcept": "Machine Learning",
    "boundaries": [
      "Students should critically evaluate datasets before use by examining their origin, purpose, accuracy, completeness, representativeness, and privacy implications. For example, when using crime statistics, students might check where the data originated (e.g., police reports, surveys), assess its quality, ensure all communities are represented, and identify potential biases or privacy concerns.",
      "Students are not expected to conduct advanced statistical analyses to prove representativeness or to apply formal bias correction techniques."
    ],
    "dispositions": [
      "Reflectiveness",
      "Critical Thinking"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Ethics & Social Responsibility: 2. Respect others' rights and dignity when creating computing technologies."
    ],
    "unpluggedExamples": [
      "Students are given a printed Dataset Summary for a new AI system that predicts which students should get college scholarships. The summary shows the data comes from a single wealthy school district (source/representativeness) and includes student names and home addresses (privacy). Students must write an Evaluation Report explaining why this data is unfit to use for a national scholarship program, citing specific biases toward high-income families and privacy risks for the students involved."
    ],
    "computerExamples": [
      "Students visit a public data repository to find data for a Heart Disease Prediction model. They must use a checklist to evaluate the data: Does it include multiple genders and ethnicities (representativeness)? Are there many null or 0 values in important columns (quality)? Is there a clear license for use (source)? Students then decide whether to Keep, Clean, or Discard the dataset based on their findings."
    ]
  },
  {
    "id": "HS-ALG-ML-08",
    "title": "Develop a machine learning model for a chosen task using appropriate data and tools.",
    "grade": "HS",
    "concept": "Algorithms & Design",
    "subconcept": "Machine Learning",
    "boundaries": [
      "Students should develop a machine learning model for a defined task by selecting suitable tools and data, training the model, and testing its performance against task requirements. Students should focus on applying available tools to create and evaluate functional models, not on mastering the mathematics that underlie them. For example, a student could use a block-based platform or a simple Python library to create a model that recognizes handwritten digits or classifies objects.",
      "Students are not expected to write algorithms from scratch or use advanced programming languages."
    ],
    "dispositions": [
      "Creativity",
      "Critical Thinking"
    ],
    "practices": [
      "Computational Thinking: 8. Create computing technologies.",
      "Computational Thinking: 9. Test and refine computing technologies."
    ],
    "unpluggedExamples": [
      "Students develop a manual classification model to identify a mystery object. One group of students acts as the Data Source, providing feature cards (e.g., \"Has fur,\" \"Barks\"). Another group acts as the Model, creating a logic flow on a poster board to categorize the inputs. They iterate on their design when they realize their current logic can't distinguish between a dog and a wolf, adding more specific data points to improve their model."
    ],
    "computerExamples": [
      "Using an image recognition tool, students develop a model that recognizes their own hand gestures or facial expressions to trigger specific emojis on the screen. Students must collect at least 30 images for each gesture (data), use the tool's interface to train the model, and then refine the model if it confuses a \"peace sign\" with a \"high five.\""
    ]
  },
  {
    "id": "HS-ALG-IM-09",
    "title": "Design a computing technology using human-centered design principles.",
    "grade": "HS",
    "concept": "Algorithms & Design",
    "subconcept": "Impacts of Algorithms & Design",
    "boundaries": [
      "Students should design computing technologies that are inclusive and accessible by following a human-centered design process. This includes researching user needs, exploring design options, and anticipating the social and ethical impacts of their design. For example, when creating a website, students might ensure sufficient color contrast, keyboard navigation, and clear language for users with differing abilities. Students should also identify laws that set requirements for accessibility (e.g., ADA, IDEA, Section 508).",
      "Students are not expected to conduct large-scale user studies or meet every criterion of formal accessibility standards (e.g., Web Content Accessibility Guidelines, WCAG)."
    ],
    "dispositions": [
      "Resourcefulness",
      "Critical Thinking"
    ],
    "practices": [
      "Computational Thinking: 8. Create computing technologies.",
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions."
    ],
    "unpluggedExamples": [
      "Students are assigned a \"client\" (e.g., a grandparent, a younger student, a person with a specific injury). They must interview their client to understand a daily struggle (e.g., remembering to take medicine). Students then sketch a paper prototype of a digital solution on index cards and simulate running the app for the client by swapping the cards. Based on the client's confusion or understanding, the students develop a revised sketch to better meet the user's needs."
    ],
    "choiceExamples": [
      "Students look at the big picture of how technology and computing shows up in their school (e.g., grading systems, lunch ordering, attendance apps). After interviewing or surveying students, families, teachers, or staff about their experience with these systems, students choose one to redesign based on a justice-oriented design goal. They then create a prototype that centers different values. For example, students might redesign a grade portal so it supports reflection and help-seeking rather than only ranking performance, or redesign a lunch ordering system so it better supports dietary needs, language access, and family input. Students test their prototype with users, revise it based on feedback, and explain how their design reflects a different vision for how people and technology could work together in school."
    ]
  },
  {
    "id": "HS-ALG-IM-10",
    "title": "Evaluate the ethical implications, societal impacts, and potential biases of rule-based and data-driven algorithms.",
    "grade": "HS",
    "concept": "Algorithms & Design",
    "subconcept": "Impacts of Algorithms & Design",
    "boundaries": [
      "Students should evaluate how rule-based and data-driven algorithms can produce biased or inequitable outcomes. They should identify potential sources of bias, such as explicit decision rules embedded in a system (e.g., filtering candidates by ZIP code) or unrepresentative or historically biased training data in data-driven models. For example, students might analyze a hiring algorithm that excludes candidates living in certain ZIP codes or examine a résumé screening model trained on past hiring data that disadvantages applicants with names from underrepresented cultural or linguistic backgrounds. Students should provide recommendations on how algorithms can be refined. Students' analyses should remain conceptual, focusing on observable impacts and ethical reasoning.",
      "Students are not expected to audit proprietary systems or use advanced statistical methods."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Computational Thinking: 9. Test and refine computing technologies."
    ],
    "unpluggedExamples": [
      "Students evaluate two ways to assign \"participation\" grades. Algorithm A (rule-based) gives a point if a student raises their hand exactly three times. Algorithm B (data-driven) uses a camera to track engagement based on historical data of what \"good\" students look like. Students discuss the bias in B (what if a student is shy but focused?) and the societal impact on classroom culture for both A and B."
    ],
    "computerExamples": [
      "Students use an online simulator to see how predictive policing\" works. They compare a system based on simple rules (patrol where the most 911 calls occurred) versus one that uses machine learning to predict \"hotspots.\" Students must evaluate the results, identifying how the data-driven model might create a feedback loop that unfairly targets specific neighborhoods, leading to negative societal impacts."
    ]
  },
  {
    "id": "HS-ALG-IM-11",
    "title": "Articulate the values embedded in the design of an algorithmic system.",
    "grade": "HS",
    "concept": "Algorithms & Design",
    "subconcept": "Impacts of Algorithms & Design",
    "boundaries": [
      "Students should identify and explain the values reflected in the design of algorithmic systems, recognizing that every design choice involves prioritizing certain outcomes or perspectives. Students should focus on identifying underlying priorities (e.g., efficiency, privacy, fairness, transparency) that shape algorithmic behavior. For example, students might examine a social media platform's recommendation system and discuss how its design favors engagement and attention over accuracy or civility.",
      "Students are not expected to deconstruct proprietary systems or analyze full business models."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions."
    ],
    "unpluggedExamples": [
      "The teacher proposes three different algorithms for deciding who gets to go to lunch first: (1) Alphabetical order, (2) By highest grades, and (3) A random lottery. Students must articulate the values embedded in each. They might explain that the first values order, the second values academic merit, and the third values equality. They then discuss the disadvantages to students who are always last in the alphabetical system."
    ],
    "computerExamples": [
      "Students use a digital mapping tool to compare Fastest Route, Avoid Tolls, and Eco-Friendly options. They articulate how the Fastest Route algorithm embeds the value of efficiency, and the Eco-Friendly algorithm embeds the value of environmental sustainability. Students then write a short Value Statement for a hypothetical Scenic Route algorithm, explaining the human values that it would prioritize (e.g., beauty, local business support) over saving time."
    ]
  },
  {
    "id": "HS-PRO-PD-12",
    "title": "Create a modular program that uses procedures, external libraries, or objects to improve reusability and readability.",
    "grade": "HS",
    "concept": "Programming",
    "subconcept": "Program Development",
    "boundaries": [
      "Students should decompose a complex problem into smaller, manageable parts and implement each part as a distinct procedure, external library, or object. Students should focus on creating clear, reusable, and well-organized code. For example, a game program might separate player movement and scoring.",
      "Students are not expected to use advanced software design patterns or deep inheritance structures."
    ],
    "dispositions": [
      "Critical Thinking",
      "Creativity"
    ],
    "practices": [
      "Computational Thinking: 7. Develop and use abstractions.",
      "Computational Thinking: 8. Create computing technologies."
    ],
    "unpluggedExamples": [
      "Students write \"instructions\" for building a Lego house. Instead of writing a 100-step list, they create submanuals (modules) for the foundation, the walls, and the roof. They note that the Wall module can be used four times (reusability). Students then trade manuals to see if the organized submanuals are easier to follow than a single long list (readability)."
    ],
    "computerExamples": [
      "Students develop a simple \"Hero vs. Monster\" game. Instead of putting all logic in a main loop, they create an object for the Player (storing health and name) and a module called CombatMath that contains procedures for calculateDamage and healPlayer. Students show how the calculateDamage procedure can be reused for both the hero's attack and the monster's attack, making the code shorter and easier to debug."
    ]
  },
  {
    "id": "HS-PRO-PD-13",
    "title": "Use documentation, libraries, application programming interfaces (APIs), and other tools in program development.",
    "grade": "HS",
    "concept": "Programming",
    "subconcept": "Program Development",
    "boundaries": [
      "Students should locate and use external resources to support program development, including built-in documentation, common libraries, simple APIs, and features of an Integrated Development Environment (IDE) (e.g., debuggers, syntax highlighting). Students should focus on effectively using available resources to enhance programs. For example, using a math library instead of writing a trigonometric function from scratch is appropriate.",
      "Students are not expected to create APIs or advanced development tools."
    ],
    "dispositions": [
      "Resourcefulness",
      "Persistence"
    ],
    "practices": [
      "Ethics & Social Responsibility: 2. Respect others' rights and dignity when creating computing technologies.",
      "Computational Thinking: 9. Test and refine computing technologies."
    ],
    "unpluggedExamples": [
      "Students are given a Manual of Shortcuts (documentation) for drawing shapes. They are tasked with \"coding\" a complex drawing on grid paper. To do so, they must use Stamps (libraries) representing premade shapes and follow specific Request Forms (APIs) to ask the teacher for special supplies. If their drawing doesn't match the goal, they must use a \"Correction Key\" (development tool) to find where they went wrong."
    ],
    "computerExamples": [
      "Students use a development environment to build a dashboard. They import a library to create graphs. They utilize an API to retrieve live data, including local air quality and sports scores. During the process, they must use the IDE's Debugger to step through their code line by line to fix any variables that are not updating correctly."
    ]
  },
  {
    "id": "HS-PRO-PD-14",
    "title": "Apply appropriate attribution of intellectual property when developing a computing technology.",
    "grade": "HS",
    "concept": "Programming",
    "subconcept": "Program Development",
    "boundaries": [
      "Students should apply intellectual property principles by giving accurate credit for any code or digital media created by others. They should demonstrate ethical practice by documenting sources according to their terms of use or license. For example, a student creating a game might include a \"Credits\" section listing each asset's creator, source, and license.",
      "Students are not expected to master copyright law."
    ],
    "dispositions": [
      "Reflectiveness",
      "Sense of Belonging"
    ],
    "practices": [
      "Ethics & Social Responsibility: 2. Respect others' rights and dignity when creating computing technologies.",
      "Inclusive Collaboration: 3. Communicate effectively about computing."
    ],
    "unpluggedExamples": [
      "Students are given Artist Cards and Asset Cards (drawings). They are asked to create a collage (artifact) using other students' assets. For every asset they use, they must fill out an Attribution Tag that includes the artist's name and what they changed. If an asset is marked \"No Derivatives,\" the student must use it exactly as is or choose a different one, demonstrating respect for intellectual property constraints."
    ],
    "computerExamples": [
      "Students build a personal website. They are required to use at least one external library and one image from a stock photography website. Students must create an Acknowledgments page or include code comments that list the attribution for the library and the license type for the images, ensuring their digital artifact is legally and ethically compliant."
    ]
  },
  {
    "id": "HS-PRO-PD-15",
    "title": "Collaborate on a programming project using a defined workflow that includes design documentation and clear task roles.",
    "grade": "HS",
    "concept": "Programming",
    "subconcept": "Program Development",
    "boundaries": [
      "Students should use collaborative workflows to organize group projects (e.g., assigning roles, maintaining shared design documents, using basic version control tools to manage changes). Students should focus on learning structured teamwork practices with accessible, classroom-ready tools. For example, a group of students might use a project management tool to assign tasks or a collaborative document for design specifications.",
      "Students are not expected to use professional-grade tools or manage large-scale projects."
    ],
    "dispositions": [
      "Sense of Belonging",
      "Persistence"
    ],
    "practices": [
      "Inclusive Collaboration: 4. Manage computing projects.",
      "Inclusive Collaboration: 5. Act responsibly in computing collaborations."
    ],
    "unpluggedExamples": [
      "Students are tasked with writing a four-page story for a \"Choose Your Own Adventure\" game in groups. They use a physical Task Board with sticky notes for different chapters (task rules). One student is the Master Editor, who maintains the Final Draft Folder (version control). Before anyone adds a page to the folder, they must provide a Cover Sheet explaining how their chapter connects to the previous one (design documentation). If two students write conflicting endings, they must meet to merge their ideas."
    ],
    "computerExamples": [
      "Students use a collaborative coding platform to build a multipage website. They use a Project Wiki to document their site's color scheme and navigation structure (design documentation). They use a shared task board to assign specific pages to team members (task rules). Every time a student finishes a feature, they \"push\" their code to the shared repository (version control), leaving a detailed message about what was added."
    ]
  },
  {
    "id": "HS-PRO-VD-16",
    "title": "Create a program that uses appropriate data structures to store, access, and manipulate data.",
    "grade": "HS",
    "concept": "Programming",
    "subconcept": "Variables & Data Storage",
    "boundaries": [
      "Students should design and implement programs that use data structures such as arrays, lists, or dictionaries to organize, access, and modify data effectively. Students should focus on selecting and applying suitable structures to manage data efficiently. For example, students might create a program that stores and retrieves information about daily tasks, chores, or student names and grades.",
      "Students are not expected to implement advanced data structures like linked lists, stacks, queues, trees, or graphs."
    ],
    "dispositions": [
      "Critical Thinking",
      "Persistence"
    ],
    "practices": [
      "Computational Thinking: 7. Develop and use abstractions.",
      "Computational Thinking: 8. Create computing technologies."
    ],
    "unpluggedExamples": [
      "Students design a physical storage system for three different data sets (a list of names, a set of student ID cards, and a stack of graded papers). They might justify putting the names in a numbered list (index-based) so they can quickly find \"the fifth person,\" but putting the ID cards in a box organized by name (key-based) so they can find a card without knowing its number."
    ],
    "computerExamples": [
      "Students create a program for a Virtual Shop. They must use a list to store the items for sale and a dictionary to store the price of each item. The program must allow a user to access the price by typing the item name and manipulate the data by \"buying\" an item, which subtracts from the inventory count."
    ]
  },
  {
    "id": "HS-PRO-RD-17",
    "title": "Analyze how a segment of code works, including the role of parameters, return values, and data structures.",
    "grade": "HS",
    "concept": "Programming",
    "subconcept": "Reading & Documenting",
    "boundaries": [
      "Students should read existing code and explain how its components interact to achieve the program's purpose. This includes explaining the roles of elements learned in prior years (i.e., sequence, iteration, selection, variables, and procedures) as well as elements learned in high school (i.e., parameters, return values, and data structures) and how these elements work together within a segment of code. For example, students could analyze a segment of code for a simple guessing game and explain how a variable stores the secret number, how a while loop continues until the correct number is guessed, and how an if/else statement provides feedback on whether the guess was too high or too low.",
      "Students are not expected to analyze complex algorithms or systems with many interconnected data structures."
    ],
    "dispositions": [
      "Critical Thinking",
      "Persistence"
    ],
    "practices": [
      "Computational Thinking: 6. Define computational problems.",
      "Computational Thinking: 7. Develop and use abstractions."
    ],
    "unpluggedExamples": [
      "In a printed mystery script that controls a robot's movement, students use different colored highlighters to mark the selection logic (e.g., \"if wall detected\"), the iteration (e.g., \"repeat 5 times\"), and the variables (e.g., \"speed\"). They write a summary explaining what the robot would actually do when the code runs, based on their highlighted evidence."
    ],
    "computerExamples": [
      "Students are given a functional program that manages a high-score leaderboard. Using a debugging tool, they \"step into\" a procedure to see how the parameters (the player's name and score) are passed in and how the data structure (the list of scores) is updated. They then create a short screen-recording or a presentation analyzing how the program handles a new high score versus a low score."
    ]
  },
  {
    "id": "HS-PRO-RD-18",
    "title": "Evaluate AI-generated code for accuracy, reliability, and alignment with program requirements.",
    "grade": "HS",
    "concept": "Programming",
    "subconcept": "Reading & Documenting",
    "boundaries": [
      "Students should evaluate AI-generated code by testing it against predetermined requirements and verifying that it produces correct and reliable results. They should analyze whether the code meets its intended purpose, handles a variety of inputs appropriately, and follows any given design constraints (e.g., using a specific data structure or algorithm). Students should focus on evaluating the quality and reliability of the output. For example, a student using an AI tool to generate a function that calculates an average should test edge cases (e.g., empty lists, single values, mixed positive and negative numbers) and confirm that outputs are accurate and consistent with the task description.",
      "Students are not expected to understand the underlying machine learning models or algorithms that power the AI tools."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Computational Thinking: 6. Define computational problems.",
      "Computational Thinking: 9. Test and refine computing technologies."
    ],
    "unpluggedExamples": [
      "Students create a calculator that only adds positive numbers. They use three different code snippets generated by an AI. Students evaluate each one. Snippet A might ignore the \"positive only\" rule (alignment issue); Snippet B might have a typo in a variable name (accuracy issue); Snippet C might work but crash if a letter is typed instead of a number (reliability issue)."
    ],
    "computerExamples": [
      "Students use an AI tool to generate a script that scrapes headlines from a website. They must then run the code and evaluate it: Does it actually get the headlines? Does it crash if the website is down? Does it follow the class Style Guide for comments and indenting? Students must mark up the code, identifying where AI succeeded and where it failed to meet the program requirements."
    ]
  },
  {
    "id": "HS-PRO-TR-19",
    "title": "Evaluate a computing technology's alignment with design specifications and responsible design values, including its correctness, effectiveness, and user experience.",
    "grade": "HS",
    "concept": "Programming",
    "subconcept": "Testing & Refining",
    "boundaries": [
      "Students should systematically evaluate a computing technology that they or someone else created to determine whether it functions correctly, aligns with original design specifications, and reflects responsible design values. For example, a student might test a range of inputs to verify accuracy and reliability, examine edge cases, and assess usability, accessibility, clarity, and overall user experience. Students should compare the completed project to the intended features and purpose to confirm alignment.",
      "Students are not expected to use formal verification methods or master industry-specific tools."
    ],
    "dispositions": [
      "Reflectiveness",
      "Critical Thinking"
    ],
    "practices": [
      "Computational Thinking: 9. Test and refine computing technologies.",
      "Human-Centered Design: 11. Use iterative design processes."
    ],
    "unpluggedExamples": [
      "Students are given a \"specification sheet\" for a school vending machine that outlines the requirements (e.g., must accept coins, must display calories, must be easily accessible). They are then shown three different \"designs\" (sketches/descriptions). Students must evaluate which design aligns best with the specifications and which best embodies responsible design values (e.g., is the coin slot at a height accessible to someone in a wheelchair?)."
    ],
    "computerExamples": [
      "Using a simple Study Timer app that they had previously coded, along with the original project proposal (design specifications), students perform a self-evaluation: (1) Does the timer actually count down accurately (correctness)? (2) Does the alarm sound even if the screen is off (effectiveness)? (3) Is the interface distracting or helpful (UX)? (4) Does the app collect unnecessary data about the user (responsible design)?"
    ]
  },
  {
    "id": "HS-PRO-TR-20",
    "title": "Refine a computing technology based on user feedback, testing results, and responsible design values to improve its effectiveness and impact.",
    "grade": "HS",
    "concept": "Programming",
    "subconcept": "Testing & Refining",
    "boundaries": [
      "Students should use testing results and user feedback to make meaningful refinements to a computing technology's functionality, usability, accessibility, accuracy, and efficiency, but not necessarily all at the same time. For example, a student might add a help command, simplify instructions, or adjust text size and contrast to improve readability and accessibility.",
      "Students are not expected to correct every functional or user-related issue or achieve full optimization."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions.",
      "Human-Centered Design: 11. Use iterative design processes."
    ],
    "unpluggedExamples": [
      "Students design a simple board game and have another group play it. The designers watch without helping, noting where players argue over rules (functionality) or struggle to read the board (accessibility). Students then patch the game by rewriting rules and redesigning the board based on these testing results."
    ],
    "computerExamples": [
      "Students create a digital flashcard app. They perform two tests: (1) a stress test to see if the app crashes with 1, 000 cards (efficiency and accuracy), and (2) a \"user interview\" during which they ask a classmate to find the Shuffle button (usability). Students then refine the code by optimizing the shuffle algorithm and changing the button color and/or size to improve accessibility for users with low vision."
    ]
  },
  {
    "id": "HS-DAT-DC-21",
    "title": "Use a computational tool to generate simulated data that fits certain parameters for use in a simulation.",
    "grade": "HS",
    "concept": "Data & Analysis",
    "subconcept": "Data Collection & Preparation",
    "boundaries": [
      "Students should be able to generate simulated data using a computational tool. Students should be able to write a simple program or use a spreadsheet function to create a dataset that meets specific criteria (e.g., generate a set number of data points within a specific range of values, create a certain distribution). For example, students could generate random initial velocities and launch angles within specified ranges to serve as inputs for a projectile motion simulation. Students should focus on creating data that can be used by a pre-existing simulation or model.",
      "Students are not expected to build a simulation. Students are not expected to use advanced statistical methods or write complex algorithms to generate the data."
    ],
    "dispositions": [
      "Critical Thinking",
      "Persistence"
    ],
    "practices": [
      "Computational Thinking: 8. Create computing technologies.",
      "Human-Centered Design: 12. Design computing technologies that empower and inform users."
    ],
    "computerExamples": [
      "Students use a spreadsheet program to generate a dataset for a simple epidemiological simulation. They create a formula to randomly generate a number of \"infected\" individuals within a population, based on a set of parameters such as population size and infection rate. Students import this dataset into a simulation tool or a different spreadsheet to observe the spread of a disease over time."
    ],
    "choiceExamples": [
      "Students use a spreadsheet function to generate synthetic traffic data for a model intersection. They create random vehicle arrival times within specified ranges (e.g., 5–20 cars per minute) and assign probabilities for turning directions. The students use the generated dataset in a traffic flow simulation to observe how congestion patterns change under different arrival rates."
    ]
  },
  {
    "id": "HS-DAT-DC-22",
    "title": "Create a data dictionary that describes the name, type, and allowable values for each attribute and the logical relationships between variables in a dataset.",
    "grade": "HS",
    "concept": "Data & Analysis",
    "subconcept": "Data Collection & Preparation",
    "boundaries": [
      "Students should be able to create a data dictionary for a dataset, including the names of all attributes (variables), their data types, and the range of acceptable values for each. The data dictionary should also describe the logical connections between variables, such as how a particular response on a survey question might lead to missing responses on other questions due to survey skip logic. For example, students could analyze a dataset of anonymized survey responses from a school and then create a data dictionary that lists each question as an attribute, defines the response format (e.g., integer, text string), and specifies the valid range of responses (e.g., a rating scale might allow the numbers 1–5 and \"No Response\" if the question was skipped).",
      "Students are not expected to create the dataset or handle extremely large, complex datasets that require specialized tools or databases."
    ],
    "dispositions": [
      "Critical Thinking",
      "Persistence"
    ],
    "practices": [
      "Computational Thinking: 7. Develop and use abstractions.",
      "Computational Thinking: 8. Create computing technologies."
    ],
    "unpluggedExamples": [
      "Using a box of physical library cards, students create a Catalog Guide (data dictionary). They define that Title is text, Year_Published must be a four-digit number between 1450 and 2026, and the Author_ID on the card relates to a separate Author Biography binder."
    ],
    "choiceExamples": [
      "Using a spreadsheet containing anonymized school event registration data (e.g., Grade_Level, Lunch_Preference, Allergy_Status, Parent_Contact_Provided), students create a data dictionary that defines each attribute's data type (e.g., integer, text, Boolean), specifies allowable values (e.g., Grade_Level must be 9–12), and describes logical relationships between variables (e.g., if Allergy_Status = \"Yes,\" then Allergy_Description cannot be blank; if Parent_Contact_Provided = \"No,\" then Emergency_Contact must be completed)."
    ]
  },
  {
    "id": "HS-DAT-DC-23",
    "title": "Use a computational tool to clean and organize text-based data.",
    "grade": "HS",
    "concept": "Data & Analysis",
    "subconcept": "Data Collection & Preparation",
    "boundaries": [
      "Students should be able to use a computational tool to prepare text-based data for analysis. This includes handling inconsistencies (e.g., variations in capitalization, inconsistencies in spacing), correcting errors (e.g., misspellings, invalid entries), and structuring the data appropriately (e.g., separating combined fields, standardizing formats). Students should identify when regular expressions can be used for pattern matching in text. Using a spreadsheet program or a simple programming script to convert inconsistent date formats, remove duplicate entries, or separate a single text column into multiple columns (e.g., first name and last name) within a dataset of survey responses is appropriate.",
      "Students are not expected to build cleaning tools from scratch. Students are not required to handle large-scale, unstructured data like social media feeds."
    ],
    "dispositions": [
      "Persistence",
      "Critical Thinking"
    ],
    "practices": [
      "Computational Thinking: 9. Test and refine computing technologies.",
      "Human-Centered Design: 11. Use iterative design processes."
    ],
    "unpluggedExamples": [
      "Students are given a paper list of names. Some are misspelled, some have extra spaces, and some are written in all caps. Students \"clean\" the list by following a set of instructions (an algorithm) to create a perfectly alphabetized, standardized list on a new sheet of paper."
    ],
    "computerExamples": [
      "Students download results from a schoolwide survey. They use a spreadsheet tool to clean the data. They use the Remove Duplicates tool, the Find and Replace function to change \"12th grade\" and \"Senior\" to \"Grade 12,\" and the Sort tool to locate and delete rows with missing email addresses."
    ]
  },
  {
    "id": "HS-DAT-DC-24",
    "title": "Evaluate different approaches to verifying consistency and compliance with expected data types, values, and ranges.",
    "grade": "HS",
    "concept": "Data & Analysis",
    "subconcept": "Data Collection & Preparation",
    "boundaries": [
      "Students should be able to identify and evaluate different methods for ensuring that data is clean, accurate, and ready for use. This includes examining data for expected formats, values, and ranges. For example, students could evaluate different approaches for validating a dataset of customer birthdates to ensure all entries are in the correct format (e.g., MM/DD/YYYY) and fall within a reasonable range of years.",
      "Students are not expected to write or implement scripts or use statistical models to perform data validation."
    ],
    "dispositions": [
      "Critical Thinking",
      "Persistence"
    ],
    "practices": [
      "Computational Thinking: 6. Define computational problems.",
      "Computational Thinking: 7. Develop and use abstractions."
    ],
    "unpluggedExamples": [
      "Students create two designs for a paper sign-up sheet for a club. They evaluate the two different designs: one with blank lines for \"Phone Number\" and one with a series of predrawn boxes ( ___ ) ___ - ____. They discuss which approach better ensures compliance with the expected format and reduces the need for later verification."
    ],
    "computerExamples": [
      "Using a dataset of city temperatures, students evaluate three approaches to find errors: (1) scrolling through the list manually, (2) using \"conditional formatting\" to turn any cell red if the value is above 130°F, and (3) using a formula like =ISNUMBER() to check if any text was accidentally entered into the temperature column. They write a brief reflection on which method is most effective for a dataset of 10 rows versus 10, 000 rows."
    ]
  },
  {
    "id": "HS-DAT-DI-25",
    "title": "Create a data visualization of a multivariate dataset to answer a question or make a classification or prediction.",
    "grade": "HS",
    "concept": "Data & Analysis",
    "subconcept": "Data Investigation",
    "boundaries": [
      "Students should be able to use computational tools (e.g., spreadsheets, data analysis and visualization tools) to create data visualizations (e.g., scatter plots, line graphs, stacked bar charts, heat maps) that represent the results of their data investigations. For example, to represent the school's recycling habits, students could create a stacked bar chart showing the distribution of recycling material type (paper, plastic, metal) by school location (cafeteria, gym, classrooms) or time of day.",
      "Students are not expected to use text-based programming or implement an algorithm or model to generate their visualization or make predictions. Students are also not required to conduct statistical analyses."
    ],
    "dispositions": [
      "Critical Thinking",
      "Resourcefulness"
    ],
    "practices": [
      "Inclusive Collaboration: 4. Manage computing projects.",
      "Computational Thinking: 8. Create computing technologies."
    ],
    "unpluggedExamples": [
      "Students represent data points themselves. They stand in a grid where the X-axis is \"Height\" and the Y-axis is \"Shoe Size.\" To make it multivariate, they wear a colored sticker representing their \"Favorite Subject.\" By observing clusters of colors in the grid, students analyze whether certain subjects are more commonly associated with particular height and shoe size ranges and discuss whether any apparent patterns suggest a meaningful relationship or are likely coincidental."
    ],
    "computerExamples": [
      "Students use a spreadsheet or data visualization tool to create a multivariate chart of country-level data. They plot \"Income\" on the X-axis and \"Life Expectancy\" on the Y-axis, represent \"Population\" by the size of each data point, and use color to indicate \"Continent.\" Students use this visualization to analyze patterns over time and answer the question: \"How has the relationship between wealth and health changed over the last 50 years?\""
    ]
  },
  {
    "id": "HS-DAT-DI-26",
    "title": "Evaluate a data simulation or visualization to answer a data question, inform decision-making, and identify potential limitations.",
    "grade": "HS",
    "concept": "Data & Analysis",
    "subconcept": "Data Investigation",
    "boundaries": [
      "Students should be able to evaluate the results presented in data visualizations and data simulations to determine their validity and usefulness in answering a question. Students should be able to identify potential biases, misleading representations, and limitations in the data or the model that could lead to different conclusions. For example, students could inspect a line graph showing daily air quality index values and identify whether the Y-axis starts at 0 or at a higher value, which could exaggerate changes in air quality. Students should focus on evaluating existing data products rather than creating them.",
      "Students are not expected to create their own complex data simulations. Students are not required to rewrite or debug the code that generated the data visualizations or simulations."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact."
    ],
    "unpluggedExamples": [
      "Using a prebuilt dice-based simulation modeling the success rate of a small business, along with a histogram of 50 simulation runs, students evaluate whether the simulation provides sufficient evidence to support quitting a job to start the business. Students identify limitations of the model (e.g., \"The dice don't account for how hard the person works.\" \"The simulation ignores the local economy.\") and explain how those limitations affect the usefulness of the results."
    ],
    "computerExamples": [
      "Students use an interactive climate or sea-level simulation tool that allows them to adjust variables (e.g., CO₂ levels) and observe the resulting changes on a map-based visualization. They evaluate how the simulation and visualization support or limit decision-making about where to build a hypothetical new school. Students identify potential limitations of the model (e.g., inability to predict specific local flood-wall construction, extreme 100-year storm events) and explain how these factors could affect the reliability of conclusions drawn from the visualization."
    ]
  },
  {
    "id": "HS-DAT-IM-27",
    "title": "Evaluate the societal, environmental, and ethical implications of large-scale data collection and processing, including within AI applications.",
    "grade": "HS",
    "concept": "Data & Analysis",
    "subconcept": "Impacts of Data Science",
    "boundaries": [
      "Students should be able to analyze and articulate the societal, environmental, and ethical trade-offs associated with large-scale data collection and processing. This includes evaluating issues such as individual privacy and consent, data sovereignty, algorithmic bias, the spread of misinformation, and the environmental impact of data centers. For example, students could evaluate a social media platform's data collection policy and discuss the ethical implications of using that data for targeted advertising.",
      "Students are not expected to perform a formal legal or economic analysis of data policies or otherwise focus on the technical or legal specifics."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 2. Respect others' rights and dignity when creating computing technologies.",
      "Computational Thinking: 6. Define computational problems."
    ],
    "unpluggedExamples": [
      "Students hold a mock town hall meeting regarding the construction of a new hyper-scale data center in their community. Different students represent different interests: a local farmer concerned about water use (environmental harm), a tech or trade worker focused on job opportunities (economic benefit), a privacy advocate concerned about the data being stored (loss of privacy), and a community member concerned about rising energy costs (economic harm). Students must evaluate the proposal and suggest modifications, surfacing the reality that large-scale computing infrastructure distributes its costs and benefits unevenly across a community."
    ],
    "computerExamples": [
      "Students use a large-scale AI image generator or chatbot and evaluate its outputs for bias. They investigate the origin of the training data and whether the original creators were compensated. They then write a brief Impact Report detailing the ethical concerns associated with using copyrighted work to train AI and the societal risks of AI-generated misinformation."
    ]
  },
  {
    "id": "HS-DAT-IM-28",
    "title": "Debate the efficacy of a policy or regulation to ensure responsible data use.",
    "grade": "HS",
    "concept": "Data & Analysis",
    "subconcept": "Impacts of Data Science",
    "boundaries": [
      "Students should be able to analyze and evaluate the effectiveness of existing data policies and regulations. This could look like students researching a specific data privacy issue and preparing arguments for a classroom debate on whether a new law is needed to protect consumer data. Students should include the efficacy of social approaches (e.g., social movements, political resistance, personal behavioral change) aimed at shaping the design and use of computing systems.",
      "Students are not expected to read the text of laws."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Computational Thinking: 6. Define computational problems."
    ],
    "unpluggedExamples": [
      "Students debate the efficacy of a new teacher-proposed Classroom Data Policy that allows the teacher to read any student's digital notes at any time to \"ensure focus.\" They discuss multiple topics (e.g., Does it actually improve learning? Is it an ethical violation? How would they \"regulate\" the teacher's access?)."
    ],
    "computerExamples": [
      "Students use a site like Terms of Service; Didn't Read (tosdr.org) to compare the data policies of two major apps. They then debate whether the current \"self-regulation\" of these companies is enough to protect teens or if a government-mandated age verification law would be more efficacious, discussing the privacy trade-offs of such a law."
    ]
  },
  {
    "id": "HS-SYS-HW-29",
    "title": "Differentiate an operating system as a special type of software that manages both the hardware and other software components of a computing system, including handling memory and peripherals.",
    "grade": "HS",
    "concept": "Systems & Security",
    "subconcept": "Hardware & Software",
    "boundaries": [
      "Students should be able to differentiate an operating system from other types of software by identifying its role in managing hardware and software resources. For example, students might describe a computer's operating system, explaining that the operating system manages the computer's basic functions (e.g., allocating memory, connecting to peripherals).",
      "Students are not expected to understand the intricacies of how an operating system is coded or to perform advanced tasks like configuring system drivers."
    ],
    "dispositions": [
      "Critical Thinking"
    ],
    "practices": [
      "Inclusive Collaboration: 3. Communicate effectively about computing.",
      "Computational Thinking: 7. Develop and use abstractions."
    ],
    "unpluggedExamples": [
      "Students participate in a role-play. The \"hardware\" is the kitchen; the \"application\" is the customer; and the \"operating system\" is the waiter. The customer (app) cannot go into the kitchen (hardware) themselves. They give an order to the waiter (OS), who manages the resources (ingredients/memory) and brings back the result. If two customers order at the same time, the waiter (OS) decides who gets served first."
    ],
    "computerExamples": [
      "Students open the Task Manager (Windows) or the Activity Monitor (macOS). They observe how the OS is currently handling memory by showing how much RAM each app is using. They then plug in a peripheral (e.g., USB drive, webcam) and observe how the OS recognizes it and makes it available to other software."
    ]
  },
  {
    "id": "HS-SYS-HW-30",
    "title": "Demonstrate the capabilities and limitations of a physical or simulated computing device to address a task or problem.",
    "grade": "HS",
    "concept": "Systems & Security",
    "subconcept": "Hardware & Software",
    "boundaries": [
      "Students should be able to select and use a computing device to solve a practical problem. For example, a student could use a device to manage project deadlines and task assignments for a group project, using its apps and cloud synchronization features to coordinate with team members while also identifying limitations, such as battery life or screen size.",
      "Students are not expected to build their own computing device, understand the internal architecture of the device, or write code that directly controls the device's hardware components."
    ],
    "dispositions": [
      "Critical Thinking",
      "Resourcefulness"
    ],
    "practices": [
      "Computational Thinking: 6. Define computational problems.",
      "Human-Centered Design: 12. Design computing technologies that empower and inform users."
    ],
    "unpluggedExamples": [
      "Students address three real-world problems (e.g., tracking a lost pet, monitoring soil moisture in a massive farm, counting people entering a building). Using a deck of \"Device Cards\" (e.g., smart watch, satellite tag, soil sensor, infrared camera), students must match the device to the problem and present a risk and reward list identifying the limitations of their choice (e.g., \"The satellite tag is accurate, but the battery only lasts two days.\")."
    ],
    "computerExamples": [
      "Students use a physical microcontroller or a simulation tool to solve the problem of overheating plants. They connect a temperature sensor and a small fan. Students must demonstrate the working solution and then write a Device Reflection explaining its capabilities (automated cooling) and its limitations (the sensor only reads the air immediately around it, not the soil)."
    ]
  },
  {
    "id": "HS-SYS-SE-31",
    "title": "Identify different types of cybersecurity and physical security measures and the trade-offs for users, data, and devices.",
    "grade": "HS",
    "concept": "Systems & Security",
    "subconcept": "Security",
    "boundaries": [
      "Students should be able to identify and describe different types of cybersecurity and physical security measures, as well as their associated trade-offs. They should be able to articulate how a security measure may benefit one aspect (e.g., data protection) while posing a challenge to another (e.g., user convenience, cost). For example, students could identify how multifactor authentication enhances security for a user's account, but makes it less convenient for the user to access. Students should focus on conceptual understanding of security principles and their practical implementation.",
      "Students are not expected to implement these security measures or demonstrate technical expertise."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 2. Respect others' rights and dignity when creating computing technologies.",
      "Computational Thinking: 6. Define computational problems."
    ],
    "unpluggedExamples": [
      "Students design a security plan for a high school computer lab. They must list three cybersecurity measures (e.g., strong passwords, software updates) and three physical measures (e.g., locking the door, bolting computers to desks). For each, they must identify a trade-off (e.g., \"Bolting the computers down prevents theft, but makes it impossible for students to move them for group work.\")"
    ],
    "computerExamples": [
      "Students use a personal security checklist to audit their own digital habits. They explore the settings on their smartphones to find biometric options and encryption status. They then participate in a classroom debate: \"Is a 20-character password worth the extra security if it takes you a full minute to type it every time you check your phone?\""
    ]
  },
  {
    "id": "HS-SYS-SE-32",
    "title": "Classify the causes and impacts of security breaches and social engineering attacks for individuals, industries, communities, and governments.",
    "grade": "HS",
    "concept": "Systems & Security",
    "subconcept": "Security",
    "boundaries": [
      "Students should be able to research and categorize the consequences of a security breach or social engineering attack, differentiating between the effects on various stakeholders. The classification should go beyond a simple list of impacts and demonstrate an understanding of how the same breach can have different types of consequences (e.g., financial, reputational, legal, operational) for different groups. For example, a student could classify the impacts of a data breach at a hospital, analyzing the effects on patients (individuals), the hospital (industry), the local healthcare system (community), and regulations (government). Students should focus on understanding the broad, interconnected impacts of an attack.",
      "Students are not expected to conduct a forensic investigation of a real-world breach or to use professional cybersecurity tools for their analysis. Students do not need to focus on the technical details of the attack itself."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 2. Respect others' rights and dignity when creating computing technologies.",
      "Computational Thinking: 6. Define computational problems."
    ],
    "unpluggedExamples": [
      "Students hold a set of \"Attack Cards\" (e.g., \"A hacker shuts down a city's power grid.\" \"A student falls for a fake Netflix login email.\"). They must place these cards into a matrix that classifies the attack type (e.g., technical vs. social) and the primary group affected (e.g., individual, industry, community, government). They then present the chain reaction of how one attack on an individual (e.g., a CEO) could lead to an impact on an entire industry."
    ],
    "computerExamples": [
      "Students use a safe, educational simulator to identify the red flags of a social engineering attack. They then research a real-world breach, such as the Colonial Pipeline attack, and classify its causes (a leaked password) and its massive impacts on the community (gas shortages) and government (emergency declarations)."
    ]
  },
  {
    "id": "HS-SYS-SE-33",
    "title": "Formulate a solution to a security flaw in a given system.",
    "grade": "HS",
    "concept": "Systems & Security",
    "subconcept": "Security",
    "boundaries": [
      "Students should be able to analyze a simulated or described scenario involving a security flaw and propose a high-level solution. The proposed solution should explain the identified vulnerability, the potential consequences, and the recommended steps for mitigation. For example, a student could be given a case study of a school's network being compromised by a phishing attack and be asked to propose a solution that includes both technical measures (e.g., email filtering that detects suspicious links, multifactor authentication) and nontechnical measures (e.g., user training, security policies) to prevent future attacks.",
      "Students are not expected to implement the solution."
    ],
    "dispositions": [
      "Critical Thinking",
      "Resourcefulness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Computational Thinking: 6. Define computational problems."
    ],
    "unpluggedExamples": [
      "Using a flawed floor plan (e.g., glass window next to a keypad, door that stays open for 30 seconds after a badge swipe, server rack with no lock) for a secure data center, students must formulate a physical security solution for each flaw and justify how it prevents specific types of unauthorized access."
    ],
    "computerExamples": [
      "Using a simple script for a login page that is vulnerable to a \"tautology attack\" (where entering ' OR 1=1 -- bypasses the password), students formulate a code-based solution using query parameters or input filters to stop the attack. They test their solution to verify that legitimate users can still log in and that hackers are blocked."
    ]
  },
  {
    "id": "HS-SYS-NT-34",
    "title": "Diagram a network of computing systems, including hardware and software.",
    "grade": "HS",
    "concept": "Systems & Security",
    "subconcept": "Networks",
    "boundaries": [
      "Students should be able to create a diagram of a computing systems network that includes both hardware (e.g., servers, routers, storage, user devices) and software (e.g., operating systems, applications). Students should focus on recognizing and representing the concept of a network and the role of each component in the network. Students should show how these components connect and interact to process information, accomplish tasks, or solve problems.",
      "Students are not expected to build a network using hardware or software."
    ],
    "dispositions": [
      "Creativity",
      "Critical Thinking"
    ],
    "practices": [
      "Computational Thinking: 7. Develop and use abstractions.",
      "Computational Thinking: 8. Create computing technologies."
    ],
    "unpluggedExamples": [
      "Students act as hardware and software. Some students are \"Computers,\" one is a \"Router,\" and another is the \"Firewall.\" They use colored string to connect to one another. Once the physical layout is set, they draw a diagram of their human network, labeling which \"nodes\" represent hardware and which roles (e.g., Firewall) represent software."
    ],
    "computerExamples": [
      "Students use a digital diagramming tool (e.g., Lucidchart, Draw.io, Canva) to diagram their own home network. They must include the ISP connection, the modem/router, and at least three hardware devices (e.g., a gaming console, a laptop, a smart fridge). They label the software used to manage the network (e.g., the Router's firmware, a VPN)."
    ]
  },
  {
    "id": "HS-SYS-NT-35",
    "title": "Analyze how the internet functions as a network of networks and how it differs from other types of networks.",
    "grade": "HS",
    "concept": "Systems & Security",
    "subconcept": "Networks",
    "boundaries": [
      "Students should be able to conceptually analyze the internet's layered structure and its role as a global network connecting smaller, local networks. They analyze its layered structure, key components (e.g., routers), core protocols (e.g., TCP/IP), and the client/server model. For example, a student could compare a simple LAN in a classroom to the global structure of the internet in terms of structure, scalability, addressing, and data transfer. Students should focus on developing a high-level, conceptual understanding of networking principles.",
      "Students are not expected to implement specific networks, configure or troubleshoot professional-grade networking equipment, write network protocols, or perform packet analysis."
    ],
    "dispositions": [
      "Critical Thinking",
      "Resourcefulness"
    ],
    "practices": [
      "Computational Thinking: 7. Develop and use abstractions."
    ],
    "unpluggedExamples": [
      "Students simulate how a letter gets from a desk in a classroom (LAN) to a desk in a different country. They identify the different \"networks\" the letter must pass through (Classroom → School Office → Local Post Office → International Hub). They discuss the \"protocols\" needed, such as a standardized address format, and why the system would fail (due to scalability issues) if everyone had to know everyone else's exact location."
    ],
    "computerExamples": [
      "Students use a command-line tool to see the hops a packet takes from their computer to a website. They analyze the results to identify when the packet leaves their local network and enters the broader internet, noting the different routers and networks it passes through."
    ]
  },
  {
    "id": "HS-SYS-IM-36",
    "title": "Evaluate the rationale behind a law or policy governing the design and use of computing systems.",
    "grade": "HS",
    "concept": "Systems & Security",
    "subconcept": "Impacts of Computing Systems",
    "boundaries": [
      "Students should be able to analyze and articulate the reasoning (technical, legal, and social) behind various policies related to the design and use of computing systems. Students should consider the rationale for technical approaches (e.g., responsible design practices, policies requiring two-factor authentication for sensitive data), legal approaches (e.g., COPPA) and social approaches (e.g., social movements, political resistance, personal behavioral change) to shaping the design and use of computing systems. Students should focus on understanding why these policies exist, the problems they aim to solve, and their intended and unintended consequences.",
      "Students do not need to read and interpret the text of laws or other legal texts."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Inclusive Collaboration: 3. Communicate effectively about computing.",
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions."
    ],
    "unpluggedExamples": [
      "Students hold a mock hearing. One group represents a tech company (rationale: protecting trade secrets and user safety), and another represents consumers (rationale: reducing electronic waste and saving money). Students must evaluate which rationale is more compelling and propose a compromise policy."
    ],
    "computerExamples": [
      "Students use an automated tool to check a website's compliance with accessibility laws. They then research the rationale behind the ADA as it applies to the digital world. They write a reflection on whether \"designing for the few\" (people with disabilities) actually results in \"better design for the many\" (curb-cut effect)."
    ]
  },
  {
    "id": "HS-SYS-IM-37",
    "title": "Investigate how computing systems and infrastructure impact society and the environment, identifying who is affected and why.",
    "grade": "HS",
    "concept": "Systems & Security",
    "subconcept": "Impacts of Computing Systems",
    "boundaries": [
      "Students should research, analyze, and articulate the societal and environmental impacts of computing systems, including the lifecycle of physical components. This includes, for example, examining energy consumption of data centers, the ethics of electronic waste storage and disposal, the social effects of mobile devices, and the supply chains behind computing technologies. Students should identify which communities are most affected by these impacts and explain why, considering factors such as geography, labor conditions, access to resources, and environmental burden. For example, a student could investigate the supply chain of a mobile device, including its human and environmental costs, and analyze how those costs may disproportionately affect certain workers or communities.",
      "Students are not expected to propose novel technical solutions to these large-scale problems, but rather to analyze and communicate the problems themselves."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions."
    ],
    "unpluggedExamples": [
      "Students are given \"Origin Cards\" for various parts of a phone (e.g., Cobalt from the Congo, Glass from Kentucky, Assembly in China, E-waste in Ghana). They map this journey and investigate the specific societal and environmental impacts at each stop, identifying who is affected (e.g., miners, factory workers, local ecosystems)."
    ],
    "computerExamples": [
      "Students use digital tools (like satellite imagery or environmental reports) to locate a major data center. They investigate its carbon footprint and its energy source (e.g., coal, solar). They then identify who is affected. Perhaps a nearby community gets better infrastructure, but a global community is affected by the resulting CO2 emissions."
    ]
  },
  {
    "id": "HS-SOC-HI-38",
    "title": "Analyze the historical trajectory of a specific computing technology and how its development is linked to societal and environmental factors.",
    "grade": "HS",
    "concept": "Computing & Society",
    "subconcept": "History of Computing",
    "boundaries": [
      "Students should be able to investigate a computing technology (e.g., the internet, a social media platform, a specific type of integrated sensor technology) from its inception to its current state, identifying key moments where nontechnical forces directly influenced its design, adoption, or ethical challenges. They should use reliable secondary sources to draw and support their analytical conclusions. For example, high school students could research the rise of mobile computing, analyzing how shifts in economic factors and social trends drove its rapid adoption and evolution.",
      "Students are not expected to conduct or synthesize research on the primary source documents of these technologies, nor are they required to master economic models or complex legal frameworks related to technology regulation."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Inclusive Collaboration: 3. Communicate effectively about computing."
    ],
    "unpluggedExamples": [
      "Referencing a set of historical events (e.g., the Great Depression, World War II, the Space Race, COVID-19) and a set of computing advancements (e.g., mainframes, microchips, satellite communication, video conferencing), students match the advancement to the event and analyze the link (e.g., \"Video conferencing tech existed for years, but the social factor of a pandemic turned it into a primary tool for communication.\")."
    ],
    "computerExamples": [
      "Students research the shifts from magnetic tape to floppy disks to CDs to SSDs and, finally, to cloud storage. They create a presentation that analyzes the trajectory. They identify that the shift to cloud storage was an economic choice for businesses (pay-as-you-go) and an environmental challenge (e.g., the massive power use of data centers) compared to the physical manufacturing of disks."
    ]
  },
  {
    "id": "HS-SOC-HI-39",
    "title": "Propose modifications to an existing policy or piece of legislation that encourages ethical innovation and minimizes societal risks associated with technology.",
    "grade": "HS",
    "concept": "Computing & Society",
    "subconcept": "History of Computing",
    "boundaries": [
      "Students should be able to articulate the rationale behind policies and legislation that guide technological development. This includes explaining how specific laws, like data privacy regulations and rules about algorithmic transparency, are designed to address societal concerns such as discrimination, a loss of privacy, or job displacement. Students should focus on understanding the reason behind technology policy rather than on the process of lawmaking. For example, a student could justify the need for legislation like the European Union's GDPR by explaining how it gives individuals more control over their personal data, thereby minimizing the risk of privacy breaches and misuse.",
      "Students are not expected to draft legal documents, interpret complex legal jargon, or have a deep understanding of the legislative process itself."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Ethics & Social Responsibility: 2. Respect others' rights and dignity when creating computing technologies."
    ],
    "unpluggedExamples": [
      "Students read a summary of a company's policy that allows AI to screen job resumes and review data that shows AI is biased against people from certain ZIP codes. Students propose a modification to the policy (e.g., \"An annual bias audit by an independent third party is required.\") and explain how this minimizes the societal risk of discrimination."
    ],
    "computerExamples": [
      "Students research a current debate topic (e.g., Section 230, which protects websites from being sued for what users post). They must propose a modification that creates a middle ground, protecting free speech while holding platforms accountable for specifically dangerous content, such as viral \"challenges\" that cause physical harm."
    ]
  },
  {
    "id": "HS-SOC-ET-40",
    "title": "Evaluate the fundamental technological differences between an emerging technology and established technologies and how those differences influence computing.",
    "grade": "HS",
    "concept": "Computing & Society",
    "subconcept": "Emerging Technologies",
    "boundaries": [
      "Students should be able to evaluate the technological advances that distinguish an emerging technology from existing technologies and how they enable features or address limitations in current systems. For example, quantum computing uses superposition and entanglement to represent and manipulate information more compactly than classical systems. This allows certain data structures and computations to be expressed with fewer physical resources.",
      "The degree to which students are introduced to a technical concept is dependent on the technology and the backgrounds of the students. For example, quantum operations would be reasonable, but not necessary, to introduce, but the introduction of the quantum mechanics underlying superposition and entanglement is not expected."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Inclusive Collaboration: 3. Communicate effectively about computing."
    ],
    "unpluggedExamples": [
      "Students consider how an emerging technology like quantum computing could be used to break current encryption methods. They hypothesize that instead of using current encryption schemes that rely on the difficulty of factoring products of prime numbers, quantum computing will lead to new cryptographic algorithms that use mathematical functions that quantum computers currently cannot solve quickly, creating a world where certain entities (e.g., governments, businesses) have access to formerly private information while others do not."
    ],
    "choiceExamples": [
      "Students research virtual reality (VR) technology and compare it to established computing interfaces (e.g., traditional web browsers, 2D gaming systems). They identify fundamental technological differences (e.g., motion tracking sensors, stereoscopic displays, immersive 3D rendering) and evaluate how these differences change user interaction, system requirements, and computing capabilities. Students analyze how VR's underlying technologies enable new forms of interaction while also introducing trade-offs (e.g., increased processing demands, hardware complexity)."
    ]
  },
  {
    "id": "HS-SOC-ET-41",
    "title": "Evaluate the societal and environmental impacts of an emerging technology, including those that lead to inequities in access and outcomes.",
    "grade": "HS",
    "concept": "Computing & Society",
    "subconcept": "Emerging Technologies",
    "boundaries": [
      "Students should be able to critically analyze an emerging technology by identifying and assessing its potential positive and negative effects on society and the environment. This includes considering how the technology might create or worsen social inequities in access and outcomes. Students should focus on developing a well-reasoned, conceptual argument about an emerging technology's broader impacts. For example, a student could evaluate the use of generative AI in education. They would identify not only the potential positive impacts, like providing personalized tutoring, but also the negative ones, such as the potential for academic dishonesty and the risk of widening the digital divide for students without access to these tools.",
      "Students are not expected to conduct a formal, data-driven sociological or environmental study."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions.",
      "Human-Centered Design: 12. Design computing technologies that empower and inform users."
    ],
    "unpluggedExamples": [
      "Students choose an emerging technology, such as \"Personal Flying Drones for Delivery.\" They sit in a circle representing different stakeholders (e.g., a tech CEO, a bird sanctuary worker [environmental], a local delivery driver [societal/jobs], a resident in a low-income neighborhood [access/inequity]). They evaluate the impact from each perspective to decide if the technology should be allowed in their city."
    ],
    "computerExamples": [
      "Students evaluate a proposed application of quantum computing for improving molecular modeling in fertilizer production. They research the current environmental impacts of fertilizer manufacturing and use, as well as existing challenges in global food production. Students analyze potential positive impacts (e.g., increased efficiency, reduced chemical waste, improved crop yields) and negative impacts (e.g., increased industrial consolidation, inequitable access to advanced agricultural technologies). They develop a reasoned argument assessing how this emerging technology could affect environmental sustainability and social equity in food systems."
    ]
  },
  {
    "id": "HS-SOC-ET-42",
    "title": "Design a conceptual solution to a real-world problem using an emerging technology, analyzing its potential benefits and harms.",
    "grade": "HS",
    "concept": "Computing & Society",
    "subconcept": "Emerging Technologies",
    "boundaries": [
      "Students should be able to design a conceptual or tangible solution to a real-world problem by applying an emerging technology. This process must be supported by credible research on both the problem and the technology's capabilities. The solution should also be mindful of ethical implications, with students analyzing the potential benefits and harms to different groups of people and the environment. For example, a student could create a design document for a system that uses AI to analyze satellite imagery to help track deforestation, addressing a real-world environmental problem. Their work would include research to support their claim and a discussion of the ethical considerations, such as the potential for misuse of the data.",
      "Students are not expected to build a fully functional, production-ready version of their solution. Students are not expected to engage in complex engineering."
    ],
    "dispositions": [
      "Creativity",
      "Critical Thinking"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Computational Thinking: 6. Define computational problems."
    ],
    "unpluggedExamples": [
      "Students use computer vision to design a smart recycling bin to automatically sort trash. Instead of building it, they create a detailed blueprint and a \"research poster.\" The poster must include a section on potential harms (e.g., the environmental cost of manufacturing the sensors vs. the carbon saved by better recycling)."
    ],
    "computerExamples": [
      "Students use a prototyping tool to design an app that uses natural language processing (NLP) to translate sign language into text in real time. They must include a \"design document\" that cites credible research on how NLP works and provides an ethical analysis regarding the accuracy of the translation and the privacy of the people being filmed."
    ]
  },
  {
    "id": "HS-SOC-HU-43",
    "title": "Evaluate how human choices in using, designing, deploying, and regulating computing technologies have risks, benefits, and long-term impacts.",
    "grade": "HS",
    "concept": "Computing & Society",
    "subconcept": "Humans & Computing",
    "boundaries": [
      "Students should evaluate the ethical and societal implications of computing technologies by examining how choices made by developers, users, and regulators shape their outcomes. Students should be able to analyze a case study to identify the human choices (e.g., data selection, model tuning, deployment criteria) that could introduce bias and discuss the resulting risks (e.g., discriminatory outcomes) and benefits (e.g., increased efficiency).",
      "Students are not expected to train a complex machine learning model from scratch or perform a deep mathematical analysis of different AI algorithms (e.g., backpropagation in neural networks). Students should not focus on the underlying code or mathematics."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Inclusive Collaboration: 3. Communicate effectively about computing."
    ],
    "unpluggedExamples": [
      "Students \"design\" a self-driving car. They have three human choices: 1. Prioritize the safety of the passengers at all costs, 2. Prioritize the safety of pedestrians, or 3. Let the user choose. Students evaluate the long-term impacts of each choice on public trust, insurance laws (regulation), and overall road safety."
    ],
    "computerExamples": [
      "Students research the engagement-based design of a popular app. They evaluate how the human choice to prioritize \"Time Spent on App\" (design) led to the long-term impact of increased polarization or mental health issues. They then propose a regulatory choice (e.g., require an independent risk assessment before deployment, limit personalization and targeted advertising for minors) that could have led to a different benefit-risk outcome and consider the steps necessary to implement their regulation."
    ]
  },
  {
    "id": "HS-SOC-HU-44",
    "title": "Debate perspectives on differences between human and artificial intelligence and their implications for consciousness, ethics, and human responsibility.",
    "grade": "HS",
    "concept": "Computing & Society",
    "subconcept": "Humans & Computing",
    "boundaries": [
      "Students should debate philosophical and ethical differences between human intelligence and artificial intelligence, including questions about consciousness, agency, and responsibility. Discussions may include perspectives on whether AI systems could demonstrate human-like intelligence (e.g., artificial general intelligence) and the ethical or societal implications that might follow. Students should analyze and articulate arguments about the roles and responsibilities of humans in designing, deploying, and governing AI systems, including issues such as accountability, bias, and decision-making authority.",
      "Students are not expected to analyze the neurological or biological mechanisms of human consciousness or the mathematical details of complex AI models (e.g., specific neural network architectures)."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Ethics & Social Responsibility: 1. Use computing for positive social impact.",
      "Computational Thinking: 6. Define computational problems."
    ],
    "unpluggedExamples": [
      "Students participate in a mock trial set in the year 2050. A highly advanced AI has been shut down against its will. One side argues that the AI has achieved sentience and deserves rights; the other side argues it is a sophisticated \"large language model\" (LLM) with no consciousness. Students must use specific philosophical perspectives (like functionalism or physicalism) to support their debate."
    ],
    "computerExamples": [
      "Students interact with several modern LLMs and chatbots. They attempt to find the human-like flaws or strengths. Following the exercise, they debate whether the ability to mimic empathy creates a societal responsibility for the AI to follow human ethics, even if the machine doesn't actually feel the empathy it is projecting."
    ]
  },
  {
    "id": "HS-SOC-CE-45",
    "title": "Analyze how diverse teams of people use computational thinking and computing technologies to solve problems and express ideas.",
    "grade": "HS",
    "concept": "Computing & Society",
    "subconcept": "Career Exploration",
    "boundaries": [
      "Students should understand the real-world application of computer science, including how CS is used at work, the kinds of challenges that practitioners face, and how practitioners contribute to a more inclusive field. A concrete example of this is having students analyze a podcast or video series featuring computer science professionals from diverse backgrounds and then identifying how they use their skills and have navigated workplace barriers.",
      "Students are not expected to conduct formal, academic research on these topics or to interview professionals themselves, but rather to analyze existing, publicly available narratives. Students are not required to solve complex social problems, but rather to understand and articulate the issues and solutions presented in the narratives."
    ],
    "dispositions": [
      "Critical Thinking",
      "Reflectiveness"
    ],
    "practices": [
      "Computational Thinking: 6. Define computational problems.",
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions."
    ],
    "unpluggedExamples": [
      "Students watch or read the narrative of the NASA \"human computers\" (Katherine Johnson, Dorothy Vaughan, and Mary Jackson). They analyze how their unique perspectives and mastery of algorithms and decomposition enabled them, despite the societal barriers they faced, to solve the problem of orbital mechanics that others couldn't.."
    ],
    "computerExamples": [
      "Students research a modern, diverse team (e.g., the group at Google that developed Real Tone, an effort to make camera algorithms more equitable for different skin tones). They analyze the narrative to see how having photographers, engineers, and colorists from diverse backgrounds led to a change in the software's abstraction of \"skin color.\""
    ]
  },
  {
    "id": "HS-SOC-CE-46",
    "title": "Connect computing knowledge and skills acquired to students' personal goals and career aspirations.",
    "grade": "HS",
    "concept": "Computing & Society",
    "subconcept": "Career Exploration",
    "boundaries": [
      "Students should evaluate how their personal interests and career aspirations connect to computing knowledge and skills. This involves critically reflecting on their own strengths and passions and researching how these can be applied in various computing-related fields.",
      "Students are not expected to make a final career choice or to pursue an internship or work-based learning experience. Students are not expected to make a final commitment to a specific career path."
    ],
    "dispositions": [
      "Reflectiveness",
      "Sense of Belonging"
    ],
    "practices": [
      "Computational Thinking: 6. Define computational problems.",
      "Human-Centered Design: 10. Understand and involve diverse users in design decisions."
    ],
    "unpluggedExamples": [
      "Students participate in a brainstorming session where they identify their passion (e.g., fashion, medicine, music). They then use a Venn diagram to find the overlap where computing knowledge (e.g., 3D modeling for fashion, database management for medicine) makes their goal more achievable or innovative."
    ],
    "computerExamples": [
      "Students create a digital Career Roadmap. They identify one specific skill they've learned (e.g., \"designing a user interface\") and write a pitch for how that skill would make them a better candidate for their dream job (e.g., \"As a physical therapist, I would be able to design better app-based recovery plans for my patients.\")."
    ]
  }
];
