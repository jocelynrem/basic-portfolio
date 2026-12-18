/*
 * Selected CS connections, reviewed 2026-12-18. NC descriptions below are
 * short planning summaries of the NC Standard Course of Study, not quotations.
 * https://www.dpi.nc.gov/districts-schools/classroom-resources/office-teaching-and-learning/standard-course-study
 * MCS course pages below link to the guides used for the sequence and timing.
 * The activities and cross-subject matches are local suggestions.
 */
window.createSecondaryCrosswalk = function (catalog, calendar) {
  'use strict';

  const sources = [];
  const entries = [];
  const wording = {};
  const standards = new Map();
  const hub = 'https://sites.google.com/ncmcs.org/curriculum/';
  const social = 'Social studies';
  const hsFolders = { Math: 'math', Science: 'science', ELA: 'english', [social]: 'social-studies' };

  function course(grade, subject, slug, program, note = '') {
    const highSchool = grade === 'HS';
    const id = highSchool ? slug : grade + 'th-' + slug;
    const path = highSchool ? 'high-school/h-s-' + hsFolders[subject] : '6-8/' + grade + 'th-grade';
    const title = (highSchool ? '' : 'Grade ' + grade + ' ') + program + ' pacing guide';
    const suggested = !highSchool && subject === social;
    sources.push({ id, grade, subject, program, title, note, url: hub + path + '/' + id });

    // A numbered period is a quarter for middle school or a grading period
    // within a semester for high school. Day ranges count student days only.
    return function unit(period, name, objectives) {
      const placements = [];
      for (const offset of highSchool ? [0, 2] : [0]) {
        const quarters = calendar.quarters.slice(offset, offset + (highSchool ? 2 : 4));
        if (period.days) {
          const days = quarters.flatMap(q => q.days).slice(period.start - 1, period.start - 1 + period.days);
          quarters.forEach((q, i) => {
            const overlap = days.filter(day => day >= q.start && day <= q.end);
            if (overlap.length) placements.push({
              quarter: offset + i + 1,
              dates: { basis: 'estimate', spans: [{ start: overlap[0], end: overlap.at(-1) }] }
            });
          });
        } else {
          for (const n of [period].flat()) {
            const { start, end } = quarters[n - 1];
            const basis = suggested ? 'suggestion' : highSchool && subject !== 'Math' ? 'semester' : 'quarter';
            placements.push({ quarter: offset + n, dates: { basis, spans: [{ start, end }] } });
          }
        }
      }
      for (const [code, text] of Object.entries(objectives)) {
        (wording[subject] ??= {})[code] = text;
        standards.set(code, { code, grade, subject, text, label: highSchool ? '' : 'Grade ' + grade });
        for (const placement of placements) {
          entries.push({ sourceId: id, grade, subject, code, unit: name, ...placement });
        }
      }
    };
  }

  // Include the days of intervening modules even when no CS activity uses
  // their objectives. MCS gives middle school science lengths in weeks.
  const days = (start, days) => ({ start, days });
  const weeks = (start, length) => days((start - 1) * 5 + 1, length * 5);
  const math6 = course('6', 'Math', 'em2-math', 'Eureka Math²');
  math6(days(1, 32), 'Ratios, rates and percents', {
    'NC.6.RP.3': 'Solve real-world problems with equivalent ratios.',
    'NC.6.RP.4': 'Use ratio reasoning to solve percent problems.'
  });
  math6(days(33, 28), 'Operations with fractions', {
    'NC.6.NS.1': 'Interpret and calculate quotients of fractions in context.'
  });
  math6(days(61, 21), 'Rational numbers', {
    'NC.6.NS.6': 'Represent rational numbers on a number line and points on a coordinate plane.'
  });
  math6(days(82, 31), 'Expressions and one-step equations', {
    'NC.6.EE.5': 'Test a value by substituting it into an equation or inequality.',
    'NC.6.EE.6': 'Represent numbers with variables and write expressions to solve problems.'
  });
  math6(days(113, 23), 'Area, surface area and volume', {
    'NC.6.G.1': 'Use geometric models to solve area problems.'
  });
  math6(days(136, 27), 'Statistics', {
    'NC.6.SP.1': 'Recognize a statistical question that anticipates variation in the answers.',
    'NC.6.SP.4': 'Display numerical data in plots on a number line.',
    'NC.6.SP.5': 'Summarize numerical data in context, including what was measured and how.'
  });

  const math7 = course('7', 'Math', 'em2-math', 'Eureka Math²');
  math7(days(1, 24), 'Proportional relationships', {
    'NC.7.RP.2': 'Recognize and represent proportional relationships between quantities.'
  });
  math7(days(25, 32), 'Operations with rational numbers', {
    'NC.7.EE.3': 'Solve multi-step problems with rational numbers and check the reasonableness of results.'
  });
  math7(days(57, 26), 'Expressions, equations and inequalities', {
    'NC.7.EE.4': 'Use variables, equations and inequalities to model and solve problems.'
  });
  math7(days(83, 29), 'Geometry', {
    'NC.7.G.4': 'Relate the radius, circumference and area of a circle.'
  });
  math7(days(112, 28), 'Applications of percent', {
    'NC.7.RP.3': 'Use scale factors and unit rates to solve ratio and percent problems.'
  });
  math7(days(140, 24), 'Probability and populations', {
    'NC.7.SP.1': 'Examine how well a sample represents the population being studied.',
    'NC.7.SP.2': 'Use repeated random or simulated samples to explore variation in estimates.'
  });

  const math8 = course('8', 'Math', 'em2-math', 'Eureka Math²');
  math8(days(1, 29), 'Exponents and scientific notation', {
    'NC.8.EE.3': 'Use scientific notation to estimate and compare very large or very small quantities.'
  });
  math8(days(30, 27), 'Rigid motions and congruence', {
    'NC.8.G.3': 'Describe how translations, rotations, reflections and dilations change coordinates.'
  });
  math8(days(57, 22), 'Dilations and similar figures', {
    'NC.8.G.4': 'Use transformations to define and demonstrate similarity.'
  });
  math8(days(79, 20), 'Linear equations', {
    'NC.8.EE.7': 'Write and solve linear equations in one variable for real situations.'
  });
  math8(days(99, 11), 'Systems of equations', {
    'NC.8.EE.8': 'Analyze and solve systems of two linear equations in two variables.'
  });
  math8(days(110, 31), 'Functions and bivariate statistics', {
    'NC.8.F.1': 'Explain why a function assigns exactly one output to each input.',
    'NC.8.SP.1': 'Use scatter plots to identify associations, clusters and outliers in paired data.',
    'NC.8.SP.3': 'Use a linear model for paired data to solve problems and interpret predictions.'
  });

  const sci6 = course('6', 'Science', 'science', 'Science');
  sci6(weeks(2, 4), 'Matter and interactions', {
    'PS.6.1.3': 'Investigate physical properties to compare pure substances.'
  });
  sci6(weeks(6, 4), 'Heat and electricity', {
    'PS.6.2.3': 'Investigate thermal energy transfer with and without insulation.',
    'PS.6.2.5': 'Investigate electrical energy transfer in circuits.'
  });
  sci6(weeks(10, 5), 'Waves', {
    'PS.6.3.1': 'Use a wave model to explain properties of sound, light or seismic waves.'
  });
  sci6(weeks(15, 4), 'Earth’s place in the universe', {
    'ESS.6.1.2': 'Interpret data to compare planets in our solar system.'
  });
  sci6(weeks(19, 4), 'Plate tectonics', {
    'ESS.6.2.2': 'Explain how moving plates create landforms and cause geologic events.'
  });
  sci6(weeks(31, 4), 'Ecosystems', {
    'LS.6.2.2': 'Predict how nonliving conditions affect populations using environmental data.'
  });

  const sci7 = course('7', 'Science', 'science', 'Science');
  sci7(weeks(2, 10), 'Structure and function of living organisms', {
    'LS.7.1.3': 'Model how cells, tissues, organs and organ systems work together.'
  });
  sci7(weeks(12, 4), 'Genetics', {
    'LS.7.2.3': 'Use Punnett squares to predict patterns of inheritance for single traits.'
  });
  sci7(weeks(16, 5), 'The atmosphere', {
    'ESS.7.1.4': 'Use observations and models to predict weather conditions.'
  });
  sci7(weeks(21, 3), 'Earth and human activity', {
    'ESS.7.2.2': 'Interpret data about changes in the atmosphere and their effects.'
  });
  sci7(weeks(24, 5), 'Forces and motion', {
    'PS.7.1.3': 'Use graphs to describe an object’s motion.'
  });
  sci7(weeks(29, 5), 'Energy in mechanical systems', {
    'PS.7.2.4': 'Investigate and compare the efficiency of simple machines.'
  });

  const sci8 = course('8', 'Science', 'science', 'Science');
  sci8(weeks(2, 6), 'Ecosystems', {
    'LS.8.2.1': 'Investigate how changes in living and nonliving factors affect populations.'
  });
  sci8(weeks(11, 3), 'From molecules to organisms', {
    'LS.8.1.2': 'Interpret data to distinguish epidemics from pandemics.'
  });
  sci8(weeks(14, 6), 'Earth’s systems', {
    'ESS.8.3.1': 'Interpret water quality data to predict whether water is safe to drink.'
  });
  sci8(weeks(20, 4), 'Earth and human activity', {
    'ESS.8.4.2': 'Use evidence to explain the environmental effects of energy sources.'
  });
  sci8(weeks(24, 4), 'Earth’s place in the universe', {
    'ESS.8.1.1': 'Interpret evidence to establish the relative ages of Earth and its features.'
  });
  sci8(weeks(28, 5), 'Matter and interactions', {
    'PS.8.1.3': 'Interpret physical property data to explain how elements are organized.'
  });

  const ela6 = course('6', 'ELA', 'ela', 'English language arts');
  ela6([1, 2, 4], 'Evidence and inferences', {
    'RI.6.1': 'Support analysis and inferences with evidence from informational text.'
  });
  ela6([2, 4], 'Developing ideas', {
    'RI.6.3': 'Explain how a text introduces and develops a key person, event or idea.'
  });
  ela6(3, 'Structure, purpose and argument', {
    'RI.6.4': 'Determine the meaning of technical and other words in context.',
    'RI.6.5': 'Explain how a particular part of a text contributes to its structure and ideas.',
    'RI.6.8': 'Trace an argument and distinguish supported claims from unsupported ones.'
  });
  const ela7 = course('7', 'ELA', 'ela', 'English language arts');
  ela7([1, 2, 3, 4], 'Evidence and inferences', {
    'RI.7.1': 'Use several pieces of textual evidence to support analysis and inferences.'
  });
  ela7([1, 2, 4], 'Ideas and interactions', {
    'RI.7.3': 'Analyze interactions among people, events and ideas in a text.'
  });
  ela7([2, 3], 'Points of view', {
    'RI.7.6': 'Analyze how an author distinguishes a position from other points of view.'
  });
  ela7(3, 'Evaluating claims', {
    'RI.7.8': 'Evaluate the reasoning and the relevance and sufficiency of evidence for a claim.'
  });
  const ela8 = course('8', 'ELA', 'ela', 'English language arts');
  ela8([1, 2, 3, 4], 'Evidence and inferences', {
    'RI.8.1': 'Find the strongest textual evidence for an analysis or inference.'
  });
  ela8(1, 'Vocabulary in context', {
    'RI.8.4': 'Analyze the meaning and effect of words and phrases, including technical terms.'
  });
  ela8(2, 'Making connections', {
    'RI.8.3': 'Analyze how a text makes connections and distinctions among ideas, people or events.'
  });
  ela8([2, 3], 'Text structure', {
    'RI.8.5': 'Analyze how sentences within a paragraph develop and refine a key idea.'
  });
  ela8(4, 'Evaluating arguments', {
    'RI.8.8': 'Evaluate claims, reasoning and evidence, identifying irrelevant information.'
  });

  const unitNote = 'MCS lists units by quarter. The NC code paired with each unit is a suggested connection.';
  const history6 = course('6', social, 'social-studies', 'World Studies I', unitNote);
  history6(1, 'World geography and river valley civilizations', {
    '6.G.1.1': 'Explain how physical and human features influenced migration and settlement.'
  });
  history6([2, 3], 'Ancient Greece and Rome', {
    '6.H.1.2': 'Explain the lasting impact of ancient civilizations’ achievements.'
  });
  history6([3, 4], 'Empires and trade networks', {
    '6.E.1.1': 'Explain how trade routes and economic networks helped civilizations develop.'
  });
  const history7 = course('7', social, 'social-studies', 'World Studies II', unitNote);
  history7([1, 3], 'Exploration and global conflicts', {
    '7.H.1.1': 'Distinguish turning points in modern history by their lasting effects.'
  });
  history7(2, 'Age of revolutions', {
    '7.E.1.5': 'Explain how economic systems transformed regions of the world.'
  });
  history7(4, 'The modern, global world', {
    '7.H.1.3': 'Compare individual and societal responses to globalization.',
    '7.G.1.3': 'Use geographic tools and data to explain the effects of demographic change.'
  });
  const history8 = course('8', social, 'social-studies', 'NC and US history', unitNote);
  history8(1, 'Geography and early settlements', {
    '8.G.1.3': 'Explain opportunities and challenges created by location and human geography.'
  });
  history8(2, 'Building a new nation', {
    '8.C&G.1.4': 'Compare perspectives on the roles of state, national and tribal governments.'
  });
  history8([3, 4], 'Industrialization and modern America', {
    '8.H.2.1': 'Explain how technology and innovation changed North Carolina and the United States.',
    '8.H.2.2': 'Explain the influence of individuals and groups during periods of innovation and change.'
  });

  const math1 = course('HS', 'Math', 'math-1', 'NC Math 1');
  math1(1, 'Equations and functions', {
    'NC.M1.F-IF.1': 'Relate each input in a function’s domain to exactly one output.',
    'NC.M1.F-IF.2': 'Evaluate linear, quadratic and exponential functions at specified inputs.',
    'NC.M1.F-IF.6': 'Calculate and interpret an average rate of change over an interval.'
  });
  math1(1, 'Linear functions', {
    'NC.M1.S-ID.6a': 'Use technology to fit a regression line and solve problems with the model.'
  });
  math1(2, 'Statistics', {
    'NC.M1.S-ID.2': 'Compare the centers and spreads of two distributions using appropriate measures.',
    'NC.M1.S-ID.3': 'Examine how outliers affect the shape, center and spread of a distribution.',
    'NC.M1.S-ID.9': 'Distinguish association from causation.'
  });
  const math2 = course('HS', 'Math', 'math-2', 'NC Math 2');
  math2(1, 'Transformations', {
    'NC.M2.G-CO.2': 'Represent transformations in the plane and compare their effects.'
  });
  math2(2, 'Probability', {
    'NC.M2.S-IC.2': 'Use simulations to check whether observed results are consistent with a probability model.'
  });
  const math3 = course('HS', 'Math', 'math-3', 'NC Math 3');
  math3(1, 'Functions and inverses', {
    'NC.M3.F-BF.1b': 'Combine standard functions to model a relationship in context.'
  });
  math3(2, 'Statistics', {
    'NC.M3.S-IC.3': 'Distinguish surveys, experiments and observational studies and their purposes.',
    'NC.M3.S-IC.4': 'Use simulation to estimate a population mean or proportion from samples.',
    'NC.M3.S-IC.6': 'Evaluate data reports by examining sources, methods and conclusions.'
  });
  const math4 = course('HS', 'Math', 'math-4', 'NC Math 4');
  math4(2, 'Exploratory data analysis', {
    'NC.M4.SP.1.2': 'Design surveys or comparative experiments and select a sampling method.',
    'NC.M4.SP.1.3': 'Organize large datasets with multiple measures to investigate a real question.',
    'NC.M4.SP.1.4': 'Interpret unconventional data displays from the media or scientific publications.'
  });

  const earth = course('HS', 'Science', 'earth-and-environmental', 'Earth and Environmental Science');
  earth(1, 'Lithosphere and atmosphere', {
    'ESS.EES.2.2': 'Use plate boundary data to predict earthquake and volcano locations.',
    'ESS.EES.3.3': 'Analyze data about how major greenhouse gases influence climate.'
  });
  earth(2, 'Human impact on Earth’s systems', {
    'ESS.EES.5.2': 'Evaluate how people’s use of groundwater and surface water affects water resources.',
    'ESS.EES.5.4': 'Argue the benefits and trade-offs of renewable and nonrenewable energy resources.',
    'ESS.EES.5.5': 'Evaluate solutions for sustainable resource consumption using evidence.'
  });
  const bio = course('HS', 'Science', 'biology', 'Biology');
  bio(days(10, 8), 'Cell structures', {
    'LS.Bio.1.4': 'Compare the structures and functions of prokaryotic and eukaryotic cells.'
  });
  bio(days(18, 6), 'Homeostasis and feedback', {
    'LS.Bio.3.1': 'Investigate how feedback mechanisms maintain homeostasis.'
  });
  bio(days(48, 7), 'Inheritance', {
    'LS.Bio.7.1': 'Use mathematical and computational approaches to predict the distribution of inherited traits.'
  });
  bio(days(65, 3), 'Classification', {
    'LS.Bio.10.2': 'Use models such as dichotomous keys and cladograms to classify organisms.'
  });
  bio(days(68, 3), 'Ecosystems', {
    'LS.Bio.5.1': 'Use mathematics and computational thinking to explain how interactions affect populations.'
  });

  const english1 = course('HS', 'ELA', 'english-1', 'English I');
  const english2 = course('HS', 'ELA', 'english-ii', 'English II');
  const english3 = course('HS', 'ELA', 'english-iii', 'English III');
  const english4 = course('HS', 'ELA', 'english-iv', 'English IV');
  for (const english of [english1, english2]) {
    english(1, 'Reading informational texts', {
      'RI.9-10.1': 'Support analysis and inferences with strong, thorough textual evidence.',
      'RI.9-10.4': 'Determine technical meanings in context and analyze the impact of word choice.',
      'SL.9-10.1': 'Collaborate in discussions, building on others’ ideas and explaining your own.'
    });
    english([1, 2], 'Publishing and collaboration', {
      'W.9-10.4': 'Use digital tools to produce, publish and update individual or shared writing.'
    });
    english(2, 'Media and perspective', {
      'RI.9-10.7': 'Compare which details accounts in different media emphasize.'
    });
  }
  english1(1, 'Reasoning and evidence', {
    'RI.9-10.8': 'Evaluate the logic, evidence and claims in an informational argument.'
  });
  english1([1, 2], 'Argument writing', {
    'W.9-10.1': 'Write an argument with sound reasoning and relevant, sufficient evidence.'
  });
  english2(2, 'Argument writing', {
    'W.9-10.1': 'Write an argument with sound reasoning and relevant, sufficient evidence.'
  });
  const research = {
    'W.9-10.5': 'Investigate a question by synthesizing information from multiple sources.',
    'W.9-10.6': 'Assess sources, integrate relevant information, cite it and avoid plagiarism.'
  };
  english1(1, 'Research and attribution', research);
  english2([1, 2], 'Research and attribution', research);
  for (const english of [english3, english4]) {
    english([1, 2], 'Informational reading', {
      'RI.11-12.1': 'Use strong textual evidence to support analysis and identify uncertainties.'
    });
    english(1, 'Ideas and events', {
      'RI.11-12.3': 'Explain interactions within a complex sequence of ideas or events.'
    });
    english(english === english3 ? [1, 2] : 2, 'Evaluating sources', {
      'RI.11-12.7': 'Integrate and evaluate sources in different formats to address a question.'
    });
    english(2, 'Multimedia and research', {
      'W.11-12.4': 'Use digital tools to publish and revise writing in response to new information.',
      'W.11-12.6': 'Assess source strengths and limits, integrate evidence and credit sources.',
      'SL.11-12.4': 'Present a clear line of reasoning with evidence and attention to opposing views.'
    });
  }
  english3(1, 'Discussion and collaboration', {
    'SL.11-12.1': 'Sustain a collaborative discussion that explores differing perspectives.'
  });
  const argument = {
    'W.11-12.1': 'Develop an evidence-based argument that addresses counterclaims fairly.'
  };
  english3(2, 'Argument writing', argument);
  english4([1, 2], 'Argument writing', argument);
  const researchProject = {
    'W.11-12.5': 'Conduct a focused research project using multiple sources to answer a question.'
  };
  english3(2, 'Research', researchProject);
  english4(1, 'Research', researchProject);

  const world = course('HS', social, 'world-history', 'World History');
  world([1, 2], 'Semester-long connections', {
    'WH.G.1.2': 'Relate movement, technology and innovation to the spread of culture.',
    'WH.E.1.1': 'Explain how demand for resources shapes global economic relationships.'
  });
  const american = course('HS', social, 'american-history', 'American History');
  american([1, 2], 'Semester-long connections', {
    'AH.H.3.1': 'Examine multiple causes of a historical turning point.',
    'AH.H.3.2': 'Use historical context and empathy to interpret different perspectives.'
  });
  const finance = course('HS', social, 'economics-and-personal-finance', 'Economics and Personal Finance');
  finance(1, 'Income and education', {
    'EPF.IE.1.2': 'Compare career and education options after high school in terms of personal goals.'
  });
  finance(2, 'Budgeting, payments and consumer protection', {
    'EPF.MCM.1.1': 'Explain how to create and manage a spending plan.',
    'EPF.MCM.2.3': 'Compare costs and benefits of cash, cards and payment applications.',
    'EPF.CC.1.1': 'Explain how advertising, social media and business practices influence consumers.',
    'EPF.CC.2.1': 'Explain how consumer protection laws empower individuals.',
    'EPF.CC.2.2': 'Summarize forms of fraudulent solicitation and deceptive business practices.',
    'EPF.CC.2.3': 'Explain how consumers can protect themselves from fraud and deception.'
  });

  // Key activities by full CSTA ID so a change in viewer order cannot
  // silently reassign a teaching idea to a different standard.
  const activities = {
    'MS-ALG-PS-01': ['NC.6.EE.6 NC.6.RP.3', 'Plan a recipe scaler. Store ingredient names as text, quantities as numbers and a double-batch choice as true or false. Write the expression for each new amount.'],
    'MS-ALG-PS-02': ['NC.7.EE.4 NC.7.RP.3', 'Draw a flowchart for a school store. Loop through prices, call a discount procedure and branch when the total exceeds a budget. Model the limit with an inequality.'],
    'MS-ALG-PS-03': ['NC.6.EE.5 NC.6.NS.1 NC.8.EE.7', 'Test a solver for how many fractional servings fit in a container. Substitute each returned value into the original equation and flag inputs that fail.'],
    'MS-ALG-PS-04': ['ESS.7.1.4 RI.7.8', 'Compare a weather rule with a forecast based on past observations. Use evidence from a forecast explanation to justify when each approach works.'],
    'MS-ALG-PS-05': ['NC.6.G.1 RI.6.1', 'Ask an approved AI tool for steps to find the area of an L-shaped garden. Check each step against a geometry text and verify the answer by decomposing the shape.'],
    'MS-ALG-ML-06': ['NC.8.SP.1 NC.8.SP.3 LS.6.2.2', 'Plot plant growth against hours of sunlight. Predict what a trained model might output for a new plant, then test the prediction against a held-out observation.'],
    'MS-ALG-ML-07': ['NC.7.SP.1 NC.7.SP.2', 'Train a shape classifier with mostly upright triangles. Add rotated triangles and nonexamples, then compare errors across several random test samples.'],
    'MS-ALG-ML-08': ['PS.8.1.3 PS.6.1.3', 'Test a classifier using density and other measured properties. Which substances does it confuse? Explain what extra evidence, such as reactivity, could improve classification.'],
    'MS-ALG-IM-09': ['RI.6.1 RI.8.1', 'Compare a reading app with its accessibility statement. Cite the strongest evidence for which design promises are met and document one barrier.'],
    'MS-ALG-IM-10': ['RI.6.8 RI.7.8', 'Read competing claims about a recommendation feed. Trace each claim to evidence and identify who benefits or loses visibility.'],
    'MS-ALG-IM-11': ['NC.7.SP.1 8.G.1.3', 'Map a fictional library delivery route based on online requests. Find neighborhoods missing from the sample and revise the rule to include offline requests.'],
    'MS-PRO-PD-12': ['NC.7.G.4 NC.6.G.1', 'Write reusable area procedures for a park design. Pass in a radius or side lengths and test the returned areas on several garden plots.'],
    'MS-PRO-PD-13': ['RI.6.4 NC.8.G.3', 'Read a drawing library’s documentation. Explain origin and angle in context, then use the documented command to rotate a point and check its new coordinates.'],
    'MS-PRO-PD-14': ['RI.7.1 RI.8.1', 'Read the reuse terms for two image collections. Cite the clauses that support an attribution decision and write the credits for a class game.'],
    'MS-PRO-PD-15': ['NC.8.G.4', 'Rotate driver, navigator and tester roles while coding a scale drawing. Have each teammate verify that corresponding sides stay proportional after dilation.'],
    'MS-PRO-VD-16': ['NC.6.NS.6 NC.7.RP.2', 'Program a coordinate tracker with a text label, signed coordinates and a visibility flag. Scale the coordinates proportionally and plot each new point.'],
    'MS-PRO-RD-17': ['NC.8.F.1 NC.7.EE.4', 'Trace a fare calculator through its loop and discount branch. Record every input and output, then decide whether distance alone determines the fare.'],
    'MS-PRO-RD-18': ['NC.7.EE.3 NC.6.RP.4', 'Check an AI-generated discount calculator against hand calculations for zero, fractional and full discounts. Improve any misleading prompts and retest.'],
    'MS-PRO-TR-19': ['NC.8.EE.8 NC.8.EE.7', 'Build test cases for a tool comparing two phone plans. Include parallel lines and a single intersection, log failures and verify fixes algebraically.'],
    'MS-PRO-TR-20': ['NC.6.SP.4 RI.7.1', 'Ask classmates to interpret a dot plot without color cues. Cite feedback from their written responses, revise labels and keyboard controls, and repeat the task.'],
    'MS-DAT-DC-21': ['NC.8.EE.3 PS.6.2.3 PS.7.1.3', 'Compare a sensor log sampled every second with one sampled every millisecond. Estimate storage in scientific notation and check which temperature or motion changes disappear.'],
    'MS-DAT-DC-22': ['NC.6.SP.1 ESS.6.1.2', 'Ask a question about the variation in planet sizes. Read units, dates and measurement notes before comparing values from two catalogs.'],
    'MS-DAT-DC-23': ['NC.6.SP.5 LS.8.1.2', 'Filter a public, aggregated historical case table by region and year. Summarize the counts and explain what the geographic spread tells you.'],
    'MS-DAT-DC-24': ['ESS.8.3.1 ESS.7.1.4 ESS.8.1.1', 'Find missing readings and mixed units in water, weather or rock layer data. Compare the conclusions after correcting, omitting or flagging questionable rows.'],
    'MS-DAT-DI-25': ['NC.8.SP.3 LS.8.2.1 LS.6.2.2', 'Fit a line to a scatter plot of pond temperature and organism counts. Predict a count for a new temperature and explain where the prediction could fail.'],
    'MS-DAT-DI-26': ['NC.6.SP.4 NC.8.SP.1 PS.7.1.3', 'Display the same motion data with two axis scales. Ask a partner to describe the trend and explain which design choices changed the interpretation.'],
    'MS-DAT-DI-27': ['NC.7.SP.2 LS.7.2.3', 'Simulate repeated samples of offspring from a Punnett square. Report the variation, assumptions and limits of the simulation alongside the expected proportions.'],
    'MS-DAT-IM-28': ['RI.8.8 RI.6.8', 'Compare the claims in a fitness app’s privacy notice with a consumer review. Identify who can access location metadata and which benefits have supporting evidence.'],
    'MS-DAT-IM-29': ['NC.7.SP.1 7.G.1.3', 'Map the areas represented in a mock transit dataset. Explain how missing neighborhoods could bias a model that predicts future ridership.'],
    'MS-SYS-HW-30': ['ESS.8.4.2 PS.7.2.4', 'Compare two powered lifting devices for a school workshop. Use efficiency measurements, user requirements and electricity sources to justify a choice.'],
    'MS-SYS-HW-31': ['PS.6.2.5 PS.6.3.1 ESS.6.2.2', 'Diagram a seismometer’s sensor, circuit and recorder. Explain how a geologist uses the recorded signal to investigate plate movement.'],
    'MS-SYS-SE-32': ['RI.6.3 RI.8.3', 'Read a fictional incident report. Trace the consequences of exposing, changing or losing a student record and connect each to confidentiality, integrity or availability.'],
    'MS-SYS-SE-33': ['RI.7.8 RI.8.8', 'Compare two school advisories on phishing. Check which recommendations have evidence and explain how a student can safely report a suspicious message.'],
    'MS-SYS-NT-34': ['6.E.1.1 RI.6.5', 'Send numbered message fragments over a map of trade routes. Reassemble them at the destination and explain how each route supports the network and where the analogy breaks down.'],
    'MS-SYS-NT-35': ['LS.7.1.3 RI.8.3', 'Compare a diagram of interacting organ systems with an internet routing diagram. Identify component roles and show how alternate connections help a network survive disruption.'],
    'MS-SYS-IM-36': ['RI.8.5 8.G.1.3', 'Work in pairs to improve an online community notice for readers with limited bandwidth. Revise its opening paragraph, then test a low-data version with another pair.'],
    'MS-SYS-IM-37': ['8.G.1.3 6.G.1.1 7.G.1.3', 'Compare settlement maps with broadband coverage. Explain how terrain, population and cost affect access, and identify information the maps cannot show.'],
    'MS-SOC-HI-38': ['8.H.2.2 6.H.1.2 RI.7.3', 'Trace calculation tools from ancient counting devices to electronic computers. Use accounts from different eras to compare who funded, designed and used them.'],
    'MS-SOC-HI-39': ['8.H.2.1 7.H.1.1', 'Study the spread of personal computers. Build a timeline showing intended changes to work and unintended consequences such as electronic waste.'],
    'MS-SOC-ET-40': ['ESS.7.2.2 ESS.8.4.2', 'Compare a simple lookup tool with an AI service for the same question. Use energy and emissions evidence to decide when the extra computation is justified.'],
    'MS-SOC-ET-41': ['RI.8.1 RI.7.6', 'Compare a speech recognition developer’s claims with user reports across accents. Identify a design choice that affects users differently and cite evidence.'],
    'MS-SOC-ET-42': ['8.C&G.1.4 7.H.1.3 RI.7.6', 'Hold a mock public hearing on delivery drones. Compare community and government perspectives on safety, noise, jobs and access.'],
    'MS-SOC-HU-43': ['RI.6.8 RI.8.8', 'Evaluate arguments for sharing an AI-edited photo. Identify evidence about consent and consequences before recommending a class posting rule.'],
    'MS-SOC-CE-44': ['RI.8.4 RI.6.3', 'Annotate two career profiles. Define technical terms in context and trace how a meteorologist and a game designer break complex tasks into smaller steps.'],
    'MS-SOC-CE-45': ['7.E.1.5 8.H.2.1 RI.7.3', 'Compare factory automation during industrialization with today’s automated warehouses. Trace changes in job tasks, training and local economies.'],

    'HS-ALG-PS-01': ['NC.M1.F-IF.1 EPF.MCM.1.1', 'Design a budget lookup that maps each category to a spending limit. Compare a list with a keyed table and explain why each valid category needs one output.'],
    'HS-ALG-PS-02': ['NC.M2.G-CO.2 NC.M3.F-BF.1b', 'Turn repeated transformations in a drawing into reusable procedures. Compose the transformations and check that the streamlined version preserves the final coordinates.'],
    'HS-ALG-PS-03': ['NC.M1.F-IF.6 NC.M1.S-ID.2', 'Benchmark two sorting algorithms on the same inputs. Check correctness first, compare median runtime and spread, then estimate how quickly runtime grows.'],
    'HS-ALG-PS-04': ['NC.M2.S-IC.2 LS.Bio.7.1', 'Compare a fixed calculation of expected trait frequencies with random inheritance trials. Explain why rerunning only one method changes the results.'],
    'HS-ALG-PS-05': ['NC.M3.S-IC.6 RI.11-12.7', 'Check an AI summary of a public survey against its original tables and methodology. Identify missing groups, inaccurate claims and possible harms.'],
    'HS-ALG-ML-06': ['LS.Bio.10.2 NC.M1.S-ID.6a', 'Compare classifying organisms with predicting a continuous measurement. Justify a classifier for one task and a regression model for the other.'],
    'HS-ALG-ML-07': ['NC.M4.SP.1.2 NC.M3.S-IC.3', 'Audit a proposed training dataset. Identify how records were collected, whose experiences are missing and which sensitive fields should be removed before sampling.'],
    'HS-ALG-ML-08': ['NC.M1.S-ID.6a ESS.EES.2.2', 'Train a simple predictor on public earthquake distances from plate boundaries. Test on a held-out region and describe what the model cannot predict.'],
    'HS-ALG-IM-09': ['SL.9-10.1 EPF.MCM.1.1', 'Interview a partner about a fictional budget task. Agree on success criteria, prototype an accessible spending planner and observe a second user trying it.'],
    'HS-ALG-IM-10': ['EPF.CC.1.1 W.9-10.1', 'Compare a fixed advertising rule with a personalized feed. Argue which better protects consumers using evidence about targeting and bias.'],
    'HS-ALG-IM-11': ['W.11-12.1 RI.9-10.8', 'Compare school bus algorithms that minimize cost or maximize access. Identify the values each prioritizes and defend a choice against a counterargument.'],
    'HS-PRO-PD-12': ['NC.M2.G-CO.2 NC.M3.F-BF.1b', 'Build a graphics module with translation and reflection functions. Reuse it to draw two designs and explain how combining functions changes the result.'],
    'HS-PRO-PD-13': ['RI.9-10.4 ESS.EES.3.3', 'Read a climate data API reference. Define parameters, units and return types, then use a library to plot greenhouse gas concentrations over time.'],
    'HS-PRO-PD-14': ['W.9-10.6 W.11-12.6', 'Prepare a credits file for a class app. Check each library, dataset and image against its reuse terms and document any changes alongside the source.'],
    'HS-PRO-PD-15': ['W.9-10.4 SL.9-10.1', 'Agree on roles for a team programming sprint. Publish a shared design document, record decisions and update it after teammates review the prototype.'],
    'HS-PRO-VD-16': ['NC.M4.SP.1.3 EPF.MCM.1.1', 'Build a program that stores fictional transactions as records. Group them by category, update a transaction and recalculate spending totals.'],
    'HS-PRO-RD-17': ['NC.M1.F-IF.2 NC.M1.F-IF.1', 'Trace a function that accepts a list of inputs and returns corresponding model values. Label each parameter, intermediate value and return type, then verify by substitution.'],
    'HS-PRO-RD-18': ['NC.M1.F-IF.2 NC.M2.S-IC.2', 'Audit an AI-generated probability simulator. Check its formula for known inputs, then run repeated trials and document deviations from the specification.'],
    'HS-PRO-TR-19': ['NC.M1.S-ID.2 RI.9-10.1', 'Compare two prototypes against a written accessibility specification. Cite requirements and compare task completion times, errors and user feedback.'],
    'HS-PRO-TR-20': ['W.11-12.4 SL.11-12.1', 'Run a peer test of a class information site. Discuss conflicting feedback, revise navigation and instructions, and publish a change log explaining the trade-offs.'],
    'HS-DAT-DC-21': ['NC.M3.S-IC.4 NC.M2.S-IC.2 LS.Bio.7.1', 'Simulate repeated inheritance trials at two sample sizes. Compare the resulting proportions with the expected probability and describe how variation changes.'],
    'HS-DAT-DC-22': ['NC.M4.SP.1.3 ESS.EES.3.3', 'Write a data dictionary for climate observations. Document units, data types, missing values and how station identifiers connect readings to locations.'],
    'HS-DAT-DC-23': ['NC.M4.SP.1.3 W.11-12.5', 'Choose a research question about a large collection of book reviews. Normalize text, remove duplicates and group records while keeping a reproducible cleaning log.'],
    'HS-DAT-DC-24': ['NC.M1.S-ID.3 LS.Bio.3.1', 'Compare range checks with outlier flags on simulated temperature feedback readings. Explain which unusual values could be valid and how removal changes the distribution.'],
    'HS-DAT-DI-25': ['NC.M4.SP.1.3 LS.Bio.5.1', 'Plot population size against food availability and encode predator abundance with a third visual variable. Use the pattern to predict an outcome and state a limitation.'],
    'HS-DAT-DI-26': ['NC.M4.SP.1.4 NC.M1.S-ID.9', 'Critique a published interactive map. Explain what its scale and grouping conceal, and identify a causal claim that the displayed association cannot support.'],
    'HS-DAT-IM-27': ['ESS.EES.5.2 RI.11-12.7', 'Compare water-use data for a proposed AI data center with public statements about its benefits. Identify environmental costs and who bears them.'],
    'HS-DAT-IM-28': ['EPF.CC.2.1 W.11-12.1', 'Debate a proposed retention limit for shopping histories. Support a position with consumer protection evidence and respond to a competing argument.'],
    'HS-SYS-HW-29': ['RI.9-10.4 LS.Bio.3.1', 'Trace a thermostat app’s request through the operating system to a sensor. Define each component, then compare the control loop to biological feedback and identify differences.'],
    'HS-SYS-HW-30': ['LS.Bio.1.4 LS.Bio.10.2', 'Test a simulated digital microscope or image viewer on labeled cell images. Demonstrate which structures it can resolve and when classification remains uncertain.'],
    'HS-SYS-SE-31': ['EPF.MCM.2.3 RI.9-10.7', 'Compare a payment app demonstration with its written security guide. Weigh device locks, account recovery and verification against convenience and accessibility.'],
    'HS-SYS-SE-32': ['EPF.CC.2.2 RI.11-12.3', 'Analyze accounts of consumer scams. Separate social engineering from accidental exposure and trace the effects on customers, businesses and public services.'],
    'HS-SYS-SE-33': ['EPF.CC.2.3 W.9-10.1', 'Review a fictional account recovery policy that relies on public information. Propose safer verification, explain how to report fraud and defend the design for users who lose a device.'],
    'HS-SYS-NT-34': ['RI.9-10.7 W.9-10.4', 'Compare a network diagram with a written description. Publish an annotated map identifying devices, software and the path of a request.'],
    'HS-SYS-NT-35': ['RI.11-12.3 WH.G.1.2', 'Follow an international video call across connected networks. Contrast it with local file sharing and explain how network interconnection changes cultural exchange.'],
    'HS-SYS-IM-36': ['EPF.CC.2.1 RI.9-10.8', 'Read a proposed privacy rule and its justification. Evaluate the evidence for how it would change product design and protect consumers.'],
    'HS-SYS-IM-37': ['ESS.EES.5.4 WH.E.1.1', 'Map the energy and material supply chain behind cloud storage. Explain who gains access, who supplies resources and where environmental costs arise.'],
    'HS-SOC-HI-38': ['AH.H.3.1 WH.G.1.2', 'Build a timeline of mobile computing. Connect a turning point to infrastructure, cultural demand, resource availability and changes in how ideas travel.'],
    'HS-SOC-HI-39': ['W.11-12.1 EPF.CC.2.1', 'Revise a provision of a consumer technology policy. Defend how the change protects users while leaving room for new designs and address an objection.'],
    'HS-SOC-ET-40': ['RI.11-12.7 W.9-10.5', 'Research how a generative search tool differs from a keyword index. Use technical diagrams and independent tests to compare capabilities and limitations.'],
    'HS-SOC-ET-41': ['ESS.EES.5.5 RI.11-12.7', 'Investigate the life cycle of a wearable device. Compare evidence about sourcing, affordability, repair and waste to identify inequities and possible remedies.'],
    'HS-SOC-ET-42': ['ESS.EES.5.2 SL.11-12.4', 'Pitch a sensor system for monitoring local water use. Explain its predicted benefits, privacy risks and costs, and answer a skeptical stakeholder’s concern.'],
    'HS-SOC-HU-43': ['AH.H.3.2 W.11-12.1', 'Reconstruct a historical decision about workplace automation from workers’ and managers’ accounts. Argue which long-term risks should inform a similar decision today.'],
    'HS-SOC-HU-44': ['SL.11-12.1 RI.11-12.1', 'Discuss what evidence could distinguish a convincing AI response from human understanding. Identify uncertainties in the readings and who remains responsible for a decision.'],
    'HS-SOC-CE-45': ['AH.H.3.2 W.11-12.5', 'Research two members of a historic computing team. Compare how their backgrounds, roles and contributions shaped a solution and whose work was recognized.'],
    'HS-SOC-CE-46': ['EPF.IE.1.2 W.11-12.5', 'Choose a computing skill from a project and research two careers that use it. Compare education, costs and work settings with your goals.']
  };

  const records = catalog.map(record => {
    const [codes, activity] = activities[record.id];
    const connections = codes.split(' ').map(code => standards.get(code));
    return { ...record, connections, activity };
  });
  return { records, sources, entries, wording };
};
