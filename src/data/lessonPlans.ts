/**
 * Lesson Plan Data — 72 lesson plans across 6 weeks × 3 grade bands × 4 subjects
 * Self-contained module adapted from the game repo for the marketing website.
 */

// ─── Types ───
export type CurriculumWeekId = 'week-1' | 'week-2' | 'week-3' | 'week-4' | 'week-5' | 'week-6'
export type SportKey = 'football' | 'basketball' | 'soccer' | 'archery' | 'bowling' | 'minigolf'
export type SubjectArea = 'math' | 'ela' | 'science' | 'social-studies'
export type GradeBand = 'K-2' | '3-5' | '6-8'

export interface LessonPlan {
  weekId: CurriculumWeekId
  sport: SportKey
  gradeBand: GradeBand
  subject: SubjectArea
  title: string
  objective: string
  standards: string[]
  warmUp: string
  mainActivity: string
  sportConnection: string
  assessment: string
  durationMinutes: number
}

export interface WeekConfig {
  id: CurriculumWeekId
  weekNumber: 1 | 2 | 3 | 4 | 5 | 6
  sport: SportKey
  label: string
  color: string
  emoji: string
}

// ─── Schedule ───
export const CURRICULUM_SCHEDULE: WeekConfig[] = [
  { id: 'week-1', weekNumber: 1, sport: 'football',   label: 'Week 1: Football',   color: '#FF6B35', emoji: '\u{1F3C8}' },
  { id: 'week-2', weekNumber: 2, sport: 'basketball', label: 'Week 2: Basketball', color: '#FF8E53', emoji: '\u{1F3C0}' },
  { id: 'week-3', weekNumber: 3, sport: 'soccer',     label: 'Week 3: Soccer',     color: '#4CAF50', emoji: '\u26BD' },
  { id: 'week-4', weekNumber: 4, sport: 'archery',    label: 'Week 4: Archery',    color: '#E74C3C', emoji: '\u{1F3AF}' },
  { id: 'week-5', weekNumber: 5, sport: 'bowling',    label: 'Week 5: Bowling',    color: '#2196F3', emoji: '\u{1F3B3}' },
  { id: 'week-6', weekNumber: 6, sport: 'minigolf',   label: 'Week 6: Minigolf',   color: '#9C27B0', emoji: '\u26F3' },
]

// ─── All 72 Lesson Plans ───
export const ALL_LESSON_PLANS: LessonPlan[] = [
  // ═══════════════════════════════════════════════════════════════
  // WEEK 1: FOOTBALL
  // ═══════════════════════════════════════════════════════════════

  // K-2
  {
    weekId: 'week-1', sport: 'football', gradeBand: 'K-2', subject: 'math',
    title: 'Football Math: Counting Touchdowns',
    objective: 'Students will practice counting and basic addition by calculating football scores and yardage.',
    standards: ['CCSS.MATH.K.OA.A.1', 'CCSS.MATH.1.OA.A.1', 'CCSS.MATH.2.NBT.B.5'],
    warmUp: 'Students gather in a circle and count footballs, cones, and field markers together as a class. Teacher asks simple addition questions like "If we have 3 footballs and get 2 more, how many do we have?" Students use finger counting and manipulatives to solve.',
    mainActivity: 'In the Athlete Domains football game, students play mini-games where they must count yards gained on each play. After kicking field goals, they calculate total points earned (3 points per field goal). The game displays visual representations of addition problems, and students must answer correctly to advance down the field. Teacher pauses gameplay to discuss strategies for counting by 3s and 6s (field goals and touchdowns).',
    sportConnection: 'Football scoring provides authentic contexts for addition and skip counting. Field goals worth 3 points and touchdowns worth 6 points create patterns students can explore. Yard lines on the field (numbered every 10 yards) reinforce place value and counting by tens.',
    assessment: 'Students complete a 13-question worksheet featuring football-themed addition problems. They must identify correct scores, count yard markers, and solve simple word problems about game scenarios. Target: 10 out of 13 correct demonstrates mastery of counting and basic addition.',
    durationMinutes: 45
  },
  {
    weekId: 'week-1', sport: 'football', gradeBand: 'K-2', subject: 'ela',
    title: 'Reading the Playbook: Football Vocabulary',
    objective: 'Students will identify and read high-frequency sight words and football-related vocabulary while developing comprehension of simple game scenarios.',
    standards: ['CCSS.ELA-LITERACY.RF.1.3.G', 'CCSS.ELA-LITERACY.RL.K.1', 'CCSS.ELA-LITERACY.RL.2.1'],
    warmUp: 'Teacher displays picture cards of football equipment and actions (ball, kick, run, catch, throw). Students practice reading these words aloud and act out the motions. The class creates a football word wall with illustrated vocabulary cards.',
    mainActivity: 'Students play the Athlete Domains football game while reading on-screen instructions and game prompts. Between plays, they encounter simple football stories with sight words highlighted. The game pauses for comprehension questions like "Who threw the ball?" and "What happened next?" Students use context clues from pictures and gameplay to understand new vocabulary like "quarterback," "touchdown," and "field goal."',
    sportConnection: 'Football playbooks use specific vocabulary that builds reading skills. Position names (quarterback, receiver), action words (throw, catch, kick), and game terms (touchdown, field goal) provide meaningful context for word recognition and comprehension practice.',
    assessment: 'The worksheet includes 13 questions with football-themed sentences containing sight words and simple comprehension questions about a short football story. Students must read sentences independently and answer "who," "what," and "where" questions. Achieving 10/13 shows reading readiness.',
    durationMinutes: 45
  },
  {
    weekId: 'week-1', sport: 'football', gradeBand: 'K-2', subject: 'science',
    title: 'Forces in Football: Push and Pull',
    objective: 'Students will explore how pushes and pulls affect the motion of objects by investigating how footballs move when kicked, thrown, and caught.',
    standards: ['NGSS K-PS2-1', 'NGSS K-PS2-2', 'NGSS 1-PS4-1'],
    warmUp: 'Students experiment with soft foam footballs in the classroom, practicing gentle throws and kicks. Teacher asks questions like "What happens when you push the ball hard versus soft?" Students make predictions and test them, observing how force affects distance and speed.',
    mainActivity: 'In Athlete Domains, students play football mini-games focused on kicking and throwing. The game provides visual feedback showing force meters and ball trajectory paths. Students experiment with different power levels to see how stronger kicks make the ball travel farther. After each play, discussion questions appear asking students to identify whether they used a push or pull force and predict what will happen with different force strengths.',
    sportConnection: 'Football demonstrates force and motion principles constantly. Kicking applies a push force to send the ball through the air. Catching requires applying force to stop the ball\'s motion. The harder a quarterback throws (more force), the faster and farther the ball travels, illustrating the relationship between force and motion.',
    assessment: 'The 13-question worksheet uses football scenarios to test understanding of pushes, pulls, and motion. Students identify types of forces in pictures, predict outcomes of different force strengths, and draw arrows showing force direction. Scoring 10/13 indicates science concept mastery.',
    durationMinutes: 45
  },
  {
    weekId: 'week-1', sport: 'football', gradeBand: 'K-2', subject: 'social-studies',
    title: 'Team Rules: Working Together in Football',
    objective: 'Students will understand the importance of rules, teamwork, and cooperation by examining how football teams work together and follow game rules.',
    standards: ['C3.D2.Civ.1.K-2', 'C3.D2.Civ.2.K-2', 'C3.D2.Civ.3.K-2'],
    warmUp: 'Class discusses classroom rules and why they exist. Teacher introduces football as a game with specific rules (no touching out of bounds, taking turns, etc.). Students brainstorm why sports need rules and what might happen without them. They role-play scenarios showing good teamwork versus poor sportsmanship.',
    mainActivity: 'Students play Athlete Domains football in pairs or small groups, learning to take turns and follow game rules. The game highlights moments when rules matter (staying in bounds, waiting for your turn, congratulating opponents). Pop-up scenarios ask students to choose the fair or cooperative response. Teachers facilitate discussions about how each player has a different job (like classroom helpers) and everyone contributes to team success.',
    sportConnection: 'Football teams demonstrate community cooperation perfectly. Each position has specific responsibilities, players must follow referees\' rules, and success requires everyone working together toward a common goal. Offensive and defensive strategies teach the value of planning and coordinating with others.',
    assessment: 'The worksheet presents 13 questions about rules, teamwork, and cooperation using football examples. Students identify fair vs unfair scenarios, explain why rules are important, and describe how team members help each other. Achieving 10/13 demonstrates civic understanding.',
    durationMinutes: 45
  },

  // 3-5
  {
    weekId: 'week-1', sport: 'football', gradeBand: '3-5', subject: 'math',
    title: 'Football Fractions: Yards and Downs',
    objective: 'Students will apply fraction concepts and multi-digit multiplication to calculate yardage, scoring averages, and game statistics.',
    standards: ['CCSS.MATH.3.NF.A.1', 'CCSS.MATH.4.NBT.B.5', 'CCSS.MATH.5.NF.B.3'],
    warmUp: 'Students receive a mock football field diagram divided into 10-yard sections. Working in pairs, they calculate what fraction of the field a team has covered (e.g., 30 yards = 3/10 of a 100-yard field). They compare fractions to determine which team is closer to scoring.',
    mainActivity: 'In Athlete Domains football, students track their gameplay statistics including yards per play, completion percentages, and scoring efficiency. The game presents real-time math challenges: "You gained 15 yards on 1st down and 12 yards on 2nd down. What fraction of the 50 yards needed have you covered?" Students must solve fraction problems to unlock power-ups. They also calculate point averages across multiple games and use multiplication to determine total yards from repeated plays.',
    sportConnection: 'Football statistics are built on fractions and multiplication. Quarterbacks have completion percentages (successful throws / total attempts). Running backs measure yards per carry (total yards / number of runs). Teams need 10 yards in 4 downs, creating fraction scenarios like gaining 3/10 of the needed distance.',
    assessment: 'The 13-question worksheet includes fraction comparison problems, multi-digit multiplication of yardage totals, and word problems analyzing football statistics. Students calculate scoring averages and yard fractions. Scoring 10/13 shows computational fluency.',
    durationMinutes: 45
  },
  {
    weekId: 'week-1', sport: 'football', gradeBand: '3-5', subject: 'ela',
    title: 'Game Day Stories: Narrative Writing',
    objective: 'Students will develop narrative writing skills by crafting detailed football game stories with clear sequence, descriptive language, and dialogue.',
    standards: ['CCSS.ELA-LITERACY.W.3.3', 'CCSS.ELA-LITERACY.RL.4.3', 'CCSS.ELA-LITERACY.W.5.3.B'],
    warmUp: 'Students read a short, exciting football game recap highlighting dramatic moments. Teacher identifies story elements: setting (the stadium), characters (players, coaches), problem (close score), climax (final play), resolution (winning touchdown). Students discuss how sports writing uses vivid verbs and sensory details.',
    mainActivity: 'After playing football in Athlete Domains, students write narrative recaps of their gameplay experiences. The game automatically generates a "highlight reel" showing key moments students can reference. Students must include temporal words (first, then, finally), describe the setting and atmosphere, develop characters (their avatar and opponents), and build toward a climactic moment. Peer review sessions allow students to share stories and provide feedback on sequencing and descriptive language.',
    sportConnection: 'Football games naturally follow narrative structure with exposition (pre-game setup), rising action (scoring drives), climax (crucial fourth-quarter plays), and resolution (final score). Sports journalism teaches concise, engaging writing that hooks readers and maintains tension throughout the story.',
    assessment: 'The 13-question worksheet evaluates narrative elements through multiple-choice and short-answer questions about story structure, sequencing, and descriptive language in football contexts. Students also revise a poorly-written football story by adding details and fixing sequence errors. Achieving 10/13 demonstrates writing proficiency.',
    durationMinutes: 45
  },
  {
    weekId: 'week-1', sport: 'football', gradeBand: '3-5', subject: 'science',
    title: 'Projectile Motion: The Physics of Football',
    objective: 'Students will investigate how gravity, force, and air resistance affect the trajectory of kicked and thrown footballs.',
    standards: ['NGSS 3-PS2-1', 'NGSS 3-PS2-2', 'NGSS 5-PS2-1'],
    warmUp: 'Students watch slow-motion video clips of field goal kicks and quarterback passes, tracing the arc of the ball\'s path. They predict what would happen to the ball\'s trajectory with more/less force or at different angles. Using foam footballs outdoors or in the gym, students test different throwing angles and record how far the ball travels.',
    mainActivity: 'Athlete Domains football includes a physics mode where students see trajectory prediction lines before kicking. Students adjust kick power and angle, observing how changes affect distance and arc. The game displays force meters, angle measurements, and flight path trackers. Between plays, students answer questions like "Why does the ball curve downward?" and "What force pulls the ball to the ground?" They experiment with optimal angles for field goals versus long passes.',
    sportConnection: 'Football is applied physics. Quarterbacks must account for gravity when throwing deep passes, leading receivers and calculating arc. Kickers seek the perfect 45-degree angle for maximum distance. The football\'s oblong shape creates unique air resistance compared to spherical balls, affecting spiral passes versus wobbly throws.',
    assessment: 'The 13-question worksheet challenges students to analyze football scenarios involving force, motion, gravity, and air resistance. They interpret trajectory diagrams, predict outcomes of different kick angles, and explain scientific concepts using football examples. Scoring 10/13 shows science comprehension.',
    durationMinutes: 45
  },
  {
    weekId: 'week-1', sport: 'football', gradeBand: '3-5', subject: 'social-studies',
    title: 'Football Geography: Teams Across America',
    objective: 'Students will explore United States geography by mapping NFL team locations, analyzing regional characteristics, and understanding how geography influences sports culture.',
    standards: ['C3.D2.Geo.2.3-5', 'C3.D2.Geo.5.3-5', 'C3.D2.His.2.3-5'],
    warmUp: 'Students receive blank US maps and locate their home state plus states with NFL teams. They identify geographic features (mountains, coasts, rivers) near team cities. Class discusses why many teams are in large coastal cities and how climate affects playing conditions (warm-weather teams vs. cold-weather teams).',
    mainActivity: 'In Athlete Domains, students unlock virtual "stadium visits" by completing football challenges in different regions. Each region presents geography questions: "The Seattle Seahawks play near what ocean?" or "Which teams play in states with Great Lakes access?" Students use in-game maps to navigate between stadium locations, learning state capitals, major cities, and regional characteristics. They compare how different climates and terrains influenced stadium designs and team strategies.',
    sportConnection: 'Football teams reflect American geography and culture. The Green Bay Packers play in a small city with harsh winters, affecting their playing style and fan culture. Florida teams practice year-round in warm weather. Coastal teams versus inland teams face different travel distances and time zones, influencing scheduling and player fatigue.',
    assessment: 'The 13-question worksheet tests geography knowledge through football contexts: locating teams on maps, identifying regional characteristics, and analyzing how geography affects sports. Students answer questions about state locations, climate impacts, and cultural regions. Achieving 10/13 demonstrates geographic literacy.',
    durationMinutes: 45
  },

  // 6-8
  {
    weekId: 'week-1', sport: 'football', gradeBand: '6-8', subject: 'math',
    title: 'Football Analytics: Statistics and Probability',
    objective: 'Students will apply algebraic expressions, ratios, and probability concepts to analyze football statistics and predict game outcomes using data-driven reasoning.',
    standards: ['CCSS.MATH.6.RP.A.3', 'CCSS.MATH.7.SP.C.6', 'CCSS.MATH.8.EE.B.5'],
    warmUp: 'Students receive actual NFL statistics sheets showing quarterback ratings, yards per attempt, and third-down conversion percentages. Working in groups, they calculate ratios, convert to percentages, and discuss what statistics best predict winning.',
    mainActivity: 'Athlete Domains presents students with in-game analytics dashboards tracking their performance metrics. Students solve algebraic expressions to optimize play calling: "If running plays average 4.2 yards and passing plays average 7.8 yards, how many of each do you need to cover 50 yards?" The game incorporates probability scenarios: "Your field goal kicker has a 75% success rate from 40 yards. What\'s the probability of making 2 consecutive kicks?" Students graph their performance trends and use linear equations to predict future outcomes.',
    sportConnection: 'Modern football relies heavily on analytics. Teams use expected points added (EPA), win probability models, and success rate calculations to inform decisions. Fourth-down conversion probabilities determine whether to punt or go for it.',
    assessment: 'The 13-question worksheet requires students to analyze complex football datasets, solve multi-step ratio and probability problems, write algebraic expressions for game scenarios, and interpret statistical graphs. Scoring 10/13 demonstrates advanced mathematical reasoning.',
    durationMinutes: 45
  },
  {
    weekId: 'week-1', sport: 'football', gradeBand: '6-8', subject: 'ela',
    title: 'Analyzing Sports Arguments: Persuasive Writing',
    objective: 'Students will craft persuasive arguments supported by evidence and logical reasoning while analyzing bias and credibility in sports commentary and journalism.',
    standards: ['CCSS.ELA-LITERACY.W.6.1', 'CCSS.ELA-LITERACY.RI.7.8', 'CCSS.ELA-LITERACY.W.8.1.A'],
    warmUp: 'Students read two opposing sports columns debating a controversial football topic. They identify each author\'s claim, supporting evidence, and rhetorical strategies. Class discusses how writers use statistics, expert opinions, and emotional appeals differently.',
    mainActivity: 'After playing Athlete Domains football, students write persuasive essays arguing for specific in-game strategies. They must support claims with gameplay statistics, logical reasoning, and evidence from football history. Peer review sessions focus on evaluating argument strength, identifying logical fallacies, and assessing evidence credibility.',
    sportConnection: 'Sports debate naturally teaches argumentation and critical analysis. Commentators constantly make claims about what teams should do, requiring listeners to evaluate evidence quality and detect bias.',
    assessment: 'The 13-question worksheet evaluates students\' ability to identify claims, assess evidence, detect bias, and construct counterarguments using football contexts. Achieving 10/13 shows analytical writing proficiency.',
    durationMinutes: 45
  },
  {
    weekId: 'week-1', sport: 'football', gradeBand: '6-8', subject: 'science',
    title: 'Biomechanics and Collisions: Newton\'s Laws in Football',
    objective: 'Students will apply Newton\'s three laws of motion to analyze football collisions, player acceleration, and the biomechanics of throwing and kicking.',
    standards: ['NGSS MS-PS2-1', 'NGSS MS-PS2-2', 'NGSS MS-PS3-1'],
    warmUp: 'Students watch high-speed footage of football tackles and collisions. They calculate force using F=ma given player weights and speeds. Class discusses how helmets and pads absorb impact forces.',
    mainActivity: 'Athlete Domains football simulation includes a physics analysis mode showing velocity vectors, force measurements, and momentum calculations during gameplay. Students investigate how increasing running speed generates more force during tackles. They examine Newton\'s third law through action-reaction pairs.',
    sportConnection: 'Football perfectly demonstrates Newtonian physics. Newton\'s First Law: a kicked ball continues moving until air resistance and gravity slow it. Newton\'s Second Law: larger players generate more force when accelerating. Newton\'s Third Law: when two players collide, they exert equal and opposite forces.',
    assessment: 'The 13-question worksheet requires students to apply Newton\'s laws to football scenarios, calculate forces and momentum, analyze collision outcomes, and explain biomechanical principles. Scoring 10/13 demonstrates physics comprehension.',
    durationMinutes: 45
  },
  {
    weekId: 'week-1', sport: 'football', gradeBand: '6-8', subject: 'social-studies',
    title: 'The Economics of Football: Supply, Demand, and Markets',
    objective: 'Students will analyze economic principles including supply and demand, opportunity cost, and market equilibrium using the professional football industry as a case study.',
    standards: ['C3.D2.Eco.1.6-8', 'C3.D2.Eco.2.6-8', 'C3.D2.Eco.4.6-8'],
    warmUp: 'Students examine NFL ticket pricing data showing how prices vary by opponent, day of week, and seat location. They graph supply versus demand and identify equilibrium prices.',
    mainActivity: 'Athlete Domains includes a team management simulation where students make economic decisions: allocating limited budgets between offense and defense, deciding whether to invest in star players or depth, and managing salary caps. Students face opportunity costs and analyze how winning increases revenue.',
    sportConnection: 'Professional football operates as a complex market economy. Teams face salary caps (scarcity), must make trade-offs when building rosters (opportunity cost), and respond to fan demand when pricing tickets and merchandise.',
    assessment: 'The 13-question worksheet tests economic reasoning through football contexts: analyzing supply-demand curves, calculating opportunity costs, explaining market equilibrium, and evaluating economic decisions. Scoring 10/13 shows economic literacy.',
    durationMinutes: 45
  },

  // ═══════════════════════════════════════════════════════════════
  // WEEK 2: BASKETBALL
  // ═══════════════════════════════════════════════════════════════

  // K-2
  {
    weekId: 'week-2', sport: 'basketball', gradeBand: 'K-2', subject: 'math',
    title: 'Basketball Math: Counting Baskets',
    objective: 'Students will practice counting, adding, and subtracting numbers up to 20 using basketball-themed scenarios and hands-on activities.',
    standards: ['CCSS.MATH.K.OA.A.2', 'CCSS.MATH.1.OA.C.6', 'CCSS.MATH.2.OA.B.2'],
    warmUp: 'Students watch a short video clip of basketball scoring and count how many baskets they see. They practice counting by 2s using fingers and manipulatives.',
    mainActivity: 'Using the Athlete Domains basketball game, students complete simple addition and subtraction problems to unlock basketball moves. Each correct answer earns points that represent baskets scored. The game provides immediate feedback and celebrates correct answers with animated celebrations.',
    sportConnection: 'Basketball is all about numbers: counting points, tracking scores, and keeping time. Players must constantly add their team\'s baskets and compare scores.',
    assessment: 'Students complete a 13-question worksheet featuring basketball-themed counting, addition, and subtraction problems with visual aids. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-2', sport: 'basketball', gradeBand: 'K-2', subject: 'ela',
    title: 'Basketball Stories: Reading the Game',
    objective: 'Students will identify key details in basketball-themed texts and practice reading sight words related to sports and teamwork.',
    standards: ['CCSS.ELA-LITERACY.RL.K.1', 'CCSS.ELA-LITERACY.RL.1.3', 'CCSS.ELA-LITERACY.RF.2.3'],
    warmUp: 'Students participate in a "Basketball Word Bounce" activity where they read sight words displayed on digital basketballs.',
    mainActivity: 'In the Athlete Domains game, students read short basketball stories about characters learning to play. They answer comprehension questions to advance in the game.',
    sportConnection: 'Basketball players must read the game: understanding teammates\' signals, following coaches\' instructions, and recognizing plays.',
    assessment: 'Students complete a 13-question worksheet that includes reading a short basketball story and answering comprehension questions. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-2', sport: 'basketball', gradeBand: 'K-2', subject: 'science',
    title: 'Basketball Science: Bouncing Balls',
    objective: 'Students will observe and describe how pushing and pulling forces make basketballs move and bounce.',
    standards: ['NGSS K-PS2-1', 'NGSS K-PS2-2', 'NGSS 2-PS1-1'],
    warmUp: 'Students watch a demonstration of a basketball being pushed, dropped, and bounced. They discuss what makes the ball move.',
    mainActivity: 'Through the Athlete Domains basketball game, students explore physics concepts by adjusting the force of their shots. They experiment with different power levels, observing that stronger pushes make the ball travel farther and bounce higher.',
    sportConnection: 'Every time a player dribbles, they use force to push the ball down, and the ball bounces back up. When shooting, players must push with just the right amount of force.',
    assessment: 'Students complete a 13-question worksheet with pictures showing basketballs in motion. They identify pushes and pulls and predict outcomes. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-2', sport: 'basketball', gradeBand: 'K-2', subject: 'social-studies',
    title: 'Basketball Teams: Working Together',
    objective: 'Students will understand the importance of rules, teamwork, and cooperation in basketball and their community.',
    standards: ['C3.D2.Civ.1.K-2', 'C3.D2.Civ.2.K-2', 'C3.D2.Civ.3.K-2'],
    warmUp: 'Students discuss "Why do games have rules?" and share experiences from recess and sports.',
    mainActivity: 'In the Athlete Domains game, students create their own basketball team and learn about team roles. They complete scenarios where they must choose the cooperative action.',
    sportConnection: 'Basketball teaches important life lessons about community and cooperation. Players must follow rules and work together.',
    assessment: 'Students complete a 13-question worksheet about basketball rules, teamwork scenarios, and community cooperation. Target: 10/13 correct.',
    durationMinutes: 45
  },

  // 3-5
  {
    weekId: 'week-2', sport: 'basketball', gradeBand: '3-5', subject: 'math',
    title: 'Basketball Math: Fractions and Game Stats',
    objective: 'Students will apply fraction concepts to basketball statistics, calculating shooting percentages and comparing player performance.',
    standards: ['CCSS.MATH.3.NF.A.1', 'CCSS.MATH.4.NF.C.5', 'CCSS.MATH.5.NF.B.3'],
    warmUp: 'Students examine a basketball stat sheet showing a player who made 6 out of 10 free throws. They express this as the fraction 6/10 and discuss equivalent fractions and decimal equivalents.',
    mainActivity: 'The Athlete Domains basketball game presents students with realistic game scenarios requiring fraction calculations. Students analyze shooting statistics and compare players\' free throw and field goal percentages.',
    sportConnection: 'Professional basketball relies heavily on statistics and fractions. Shooting percentage tells coaches what fraction of shots a player makes.',
    assessment: 'Students complete a 13-question worksheet calculating shooting percentages, comparing fractions, and solving basketball word problems. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-2', sport: 'basketball', gradeBand: '3-5', subject: 'ela',
    title: 'Basketball Biographies: Reading Champions',
    objective: 'Students will read informational texts about basketball legends, identify main ideas and supporting details, and draw inferences about character traits.',
    standards: ['CCSS.ELA-LITERACY.RI.3.2', 'CCSS.ELA-LITERACY.RI.4.1', 'CCSS.ELA-LITERACY.RI.5.3'],
    warmUp: 'Students read about Michael Jordan being cut from his high school team and later becoming the greatest player ever. They identify the main idea and discuss perseverance.',
    mainActivity: 'In the Athlete Domains game, students unlock biographical passages about basketball legends like Stephen Curry, Maya Moore, and Kareem Abdul-Jabbar.',
    sportConnection: 'Basketball history is full of inspiring stories of athletes who overcame obstacles through hard work and determination.',
    assessment: 'Students complete a 13-question worksheet based on a basketball biography passage with main idea, supporting detail, and inference questions. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-2', sport: 'basketball', gradeBand: '3-5', subject: 'science',
    title: 'Basketball Physics: Force, Motion, and Energy',
    objective: 'Students will investigate how forces affect basketball motion and explain the relationship between force, mass, and acceleration.',
    standards: ['NGSS 3-PS2-1', 'NGSS 4-PS3-1', 'NGSS 5-PS2-1'],
    warmUp: 'Students watch slow-motion footage of basketball shots, passes, and dribbles. They identify forces acting on the ball.',
    mainActivity: 'The Athlete Domains game includes interactive physics simulations where students adjust variables like shooting angle, force, and ball weight to make baskets.',
    sportConnection: 'Every shot involves calculating force, angle, and arc. Players learn that the ball follows predictable physics laws.',
    assessment: 'Students complete a 13-question worksheet analyzing basketball scenarios involving force, motion, and energy transfer. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-2', sport: 'basketball', gradeBand: '3-5', subject: 'social-studies',
    title: 'Basketball Geography: Mapping the NBA',
    objective: 'Students will use maps to locate NBA cities, understand geographic regions, and analyze how geography influences sports culture.',
    standards: ['C3.D2.Geo.1.3-5', 'C3.D2.Geo.2.3-5', 'C3.D2.His.3.3-5'],
    warmUp: 'Students examine a map showing all 30 NBA team locations. They identify which states have multiple teams and discuss why major cities tend to have professional sports teams.',
    mainActivity: 'Through the Athlete Domains basketball game, students complete geography challenges: identifying NBA cities on a map and researching geographic features of basketball cities.',
    sportConnection: 'Basketball\'s geography tells the story of American growth and culture. The NBA started in Northeastern cities and expanded west.',
    assessment: 'Students complete a 13-question worksheet involving map reading, geographic analysis of NBA locations, and connecting team history to regional geography. Target: 10/13 correct.',
    durationMinutes: 45
  },

  // 6-8
  {
    weekId: 'week-2', sport: 'basketball', gradeBand: '6-8', subject: 'math',
    title: 'Basketball Analytics: Ratios, Rates, and Proportions',
    objective: 'Students will analyze basketball statistics using ratios, rates, and proportional relationships to evaluate player efficiency.',
    standards: ['CCSS.MATH.6.RP.A.1', 'CCSS.MATH.7.RP.A.2', 'CCSS.MATH.8.EE.B.5'],
    warmUp: 'Students analyze an NBA player\'s stat line and calculate points per minute, shooting percentage, and field goal rate.',
    mainActivity: 'The Athlete Domains game challenges students with advanced analytics scenarios. Students calculate Player Efficiency Rating by analyzing multiple statistics proportionally.',
    sportConnection: 'Modern basketball is driven by advanced analytics and proportional reasoning. Teams use metrics like PER and true shooting percentage.',
    assessment: 'Students complete a 13-question worksheet involving complex ratio, rate, and proportion problems based on basketball statistics. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-2', sport: 'basketball', gradeBand: '6-8', subject: 'ela',
    title: 'Basketball Rhetoric: Analyzing Sports Arguments',
    objective: 'Students will analyze argumentative texts about basketball debates, identify rhetorical strategies, evaluate evidence, and write persuasive arguments.',
    standards: ['CCSS.ELA-LITERACY.RI.6.8', 'CCSS.ELA-LITERACY.W.7.1', 'CCSS.ELA-LITERACY.RI.8.6'],
    warmUp: 'Students read two opinion pieces debating "Who is the GOAT: Michael Jordan or LeBron James?" They identify claim, evidence, and reasoning.',
    mainActivity: 'In the Athlete Domains game, students analyze various basketball debates through articles and write argumentative essays supporting their positions.',
    sportConnection: 'Basketball generates passionate debates that require critical thinking and persuasive writing skills.',
    assessment: 'Students complete a 13-question worksheet analyzing a basketball argumentative text, identifying claims, evidence, and rhetorical strategies. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-2', sport: 'basketball', gradeBand: '6-8', subject: 'science',
    title: 'Basketball Biomechanics: Forces and Motion in Sport',
    objective: 'Students will apply Newton\'s laws of motion to basketball movements and analyze the biomechanics of shooting, jumping, and collisions.',
    standards: ['NGSS MS-PS2-1', 'NGSS MS-PS2-2', 'NGSS MS-PS3-1'],
    warmUp: 'Students watch high-speed footage of a basketball player jumping for a dunk. They sketch force diagrams showing forces during takeoff, flight, and landing.',
    mainActivity: 'The Athlete Domains game provides biomechanics simulations where students manipulate variables to optimize basketball performance.',
    sportConnection: 'Basketball is a showcase of physics and biomechanics. Players instinctively apply Newton\'s laws.',
    assessment: 'Students complete a 13-question worksheet applying physics concepts to basketball scenarios, including force diagrams and calculations. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-2', sport: 'basketball', gradeBand: '6-8', subject: 'social-studies',
    title: 'Basketball Economics: Sports Business and Revenue',
    objective: 'Students will analyze the economics of professional basketball, including supply and demand for tickets, salary caps, and business decisions.',
    standards: ['C3.D2.Eco.1.6-8', 'C3.D2.Eco.2.6-8', 'C3.D2.Eco.13.6-8'],
    warmUp: 'Students examine NBA ticket pricing data and discuss supply and demand. They graph the relationship between seat location and price.',
    mainActivity: 'Through the Athlete Domains basketball game, students manage a virtual NBA franchise making economic decisions about ticket prices, salary caps, and revenue streams.',
    sportConnection: 'Professional basketball is a multi-billion dollar business where economic principles determine success.',
    assessment: 'Students complete a 13-question worksheet analyzing basketball business scenarios involving supply/demand, opportunity cost, and economic decision-making. Target: 10/13 correct.',
    durationMinutes: 45
  },

  // ═══════════════════════════════════════════════════════════════
  // WEEK 3: SOCCER
  // ═══════════════════════════════════════════════════════════════

  // K-2
  {
    weekId: 'week-3', sport: 'soccer', gradeBand: 'K-2', subject: 'math',
    title: 'Soccer Scoreboard: Counting Goals',
    objective: 'Students will practice counting and comparing numbers up to 20 by tracking soccer goals scored in game scenarios.',
    standards: ['CCSS.MATH.K.CC.B.5', 'CCSS.MATH.1.NBT.B.3', 'CCSS.MATH.2.NBT.A.4'],
    warmUp: 'Students sit in a circle and count off by ones up to 20, then count backward. Teacher shows soccer ball cards and students count them aloud.',
    mainActivity: 'Students play Soccer mode in Athlete Domains, tracking how many goals they score in each match. After each game, they compare scores using greater than/less than language and create bar graphs.',
    sportConnection: 'Soccer scorekeeping provides authentic counting practice. Comparing final scores introduces inequality concepts.',
    assessment: 'Students complete a 13-question worksheet featuring soccer-themed counting, comparison, and simple addition problems. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-3', sport: 'soccer', gradeBand: 'K-2', subject: 'ela',
    title: 'Soccer Story Time: Reading About Teamwork',
    objective: 'Students will identify key details in a soccer-themed story and practice reading high-frequency sight words related to sports and teamwork.',
    standards: ['CCSS.ELA-LITERACY.RL.K.1', 'CCSS.ELA-LITERACY.RF.1.3.G', 'CCSS.ELA-LITERACY.RL.2.1'],
    warmUp: 'Teacher displays soccer vocabulary cards with sight words (kick, goal, team, pass, run, ball) and students practice reading them chorally.',
    mainActivity: 'Students listen to a read-aloud of a short soccer story, then play Soccer mode. After playing, students answer comprehension questions and create illustrated sentence strips.',
    sportConnection: 'Soccer\'s emphasis on teamwork provides rich vocabulary for social-emotional learning and action verbs.',
    assessment: 'Students complete a 13-question worksheet with sight word recognition, story comprehension, and simple sentence writing. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-3', sport: 'soccer', gradeBand: 'K-2', subject: 'science',
    title: 'Soccer Ball Science: Push and Pull Forces',
    objective: 'Students will observe and describe how pushes (kicks) make a soccer ball move and how the strength of a push affects distance.',
    standards: ['NGSS K-PS2-1', 'NGSS K-PS2-2', 'NGSS 2-PS1-1'],
    warmUp: 'Students explore pushing different objects on their desk and describe what happens. Teacher demonstrates kicking a foam ball gently versus hard.',
    mainActivity: 'Students play Soccer mode, experimenting with different power levels for kicks. They conduct experiments measuring distance with different push strengths.',
    sportConnection: 'Soccer provides concrete, observable examples of force and motion that young students can directly experience.',
    assessment: 'Students complete a 13-question worksheet with picture-based questions about forces in soccer. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-3', sport: 'soccer', gradeBand: 'K-2', subject: 'social-studies',
    title: 'Soccer Around the World: Global Game',
    objective: 'Students will identify that soccer is played in many countries and recognize basic cultural connections through the sport.',
    standards: ['C3.D2.Geo.2.K-2', 'C3.D2.Civ.2.K-2', 'C3.D2.His.2.K-2'],
    warmUp: 'Teacher shows a world map and points to countries where soccer is popular. Students look at photos of children playing soccer in different countries.',
    mainActivity: 'Students play Soccer mode, then discuss how the game is similar to soccer played worldwide. They create a collaborative classroom world map.',
    sportConnection: 'Soccer\'s status as the world\'s most popular sport makes it ideal for introducing global awareness.',
    assessment: 'Students complete a 13-question worksheet featuring map identification and true/false questions about soccer globally. Target: 10/13 correct.',
    durationMinutes: 45
  },

  // 3-5
  {
    weekId: 'week-3', sport: 'soccer', gradeBand: '3-5', subject: 'math',
    title: 'Soccer Statistics: Fractions and Decimals',
    objective: 'Students will calculate shooting percentages as fractions and decimals, and compare player statistics.',
    standards: ['CCSS.MATH.4.NF.B.3', 'CCSS.MATH.4.NF.C.5', 'CCSS.MATH.5.NBT.B.7'],
    warmUp: 'Students review fraction-to-decimal conversion. Teacher presents a scenario: A player took 10 shots and scored 3 goals. Students express this as 3/10 and 0.3.',
    mainActivity: 'Students play multiple Soccer matches, tracking shooting statistics and calculating their shooting percentage as both a fraction and decimal.',
    sportConnection: 'Soccer statistics like shooting percentage and possession time provide authentic contexts for fraction and decimal operations.',
    assessment: 'Students complete a 13-question worksheet requiring fraction-decimal conversions and comparing soccer statistics. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-3', sport: 'soccer', gradeBand: '3-5', subject: 'ela',
    title: 'Soccer Narratives: Writing Personal Sports Stories',
    objective: 'Students will write a narrative account of their soccer game experience using descriptive language, dialogue, and proper story structure.',
    standards: ['CCSS.ELA-LITERACY.W.3.3', 'CCSS.ELA-LITERACY.W.4.3.B', 'CCSS.ELA-LITERACY.W.5.3.D'],
    warmUp: 'Students participate in a quick-write describing a time they played a sport. Teacher displays a model soccer narrative paragraph.',
    mainActivity: 'Students play Soccer mode, then use a graphic organizer to plan and draft a personal narrative about their game experience.',
    sportConnection: 'Soccer\'s dynamic, fast-paced action provides rich material for narrative writing with natural conflict and resolution.',
    assessment: 'Students complete a 13-question worksheet assessing narrative writing skills including story elements and descriptive language. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-3', sport: 'soccer', gradeBand: '3-5', subject: 'science',
    title: 'Soccer Ball Physics: Force, Motion, and Energy',
    objective: 'Students will investigate how balanced and unbalanced forces affect soccer ball motion and identify energy transfer during kicks.',
    standards: ['NGSS 3-PS2-1', 'NGSS 4-PS3-1', 'NGSS 5-PS2-1'],
    warmUp: 'Students observe a demonstration of ball rolling and stopping. They discuss what forces cause the ball to slow down.',
    mainActivity: 'Students play Soccer mode, observing ball behavior with different forces. They record observations and create force diagrams.',
    sportConnection: 'Soccer perfectly demonstrates force and motion principles through every kick, pass, and collision.',
    assessment: 'Students complete a 13-question worksheet featuring force diagram interpretation and prediction questions. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-3', sport: 'soccer', gradeBand: '3-5', subject: 'social-studies',
    title: 'World Cup Geography: Exploring Soccer Nations',
    objective: 'Students will locate major soccer-playing nations on world maps and understand how soccer connects global communities.',
    standards: ['C3.D2.Geo.2.3-5', 'C3.D2.His.1.3-5', 'C3.D2.Civ.5.3-5'],
    warmUp: 'Students locate seven continents on a world map. Teacher shows flags from five major soccer nations.',
    mainActivity: 'Students play Soccer mode, then research one assigned soccer nation and create a country profile poster.',
    sportConnection: 'Soccer\'s global reach provides unparalleled opportunities for geography and cultural studies.',
    assessment: 'Students complete a 13-question worksheet with map skills, cultural soccer traditions, and geography questions. Target: 10/13 correct.',
    durationMinutes: 45
  },

  // 6-8
  {
    weekId: 'week-3', sport: 'soccer', gradeBand: '6-8', subject: 'math',
    title: 'Soccer Analytics: Ratios, Rates, and Proportional Reasoning',
    objective: 'Students will analyze soccer match statistics using ratios and rates, solve proportion problems, and interpret statistical data.',
    standards: ['CCSS.MATH.6.RP.A.3', 'CCSS.MATH.7.RP.A.2', 'CCSS.MATH.8.EE.B.5'],
    warmUp: 'Students solve: If a team scores 12 goals in 8 games, what is their goals-per-game rate? How many goals expected in 20 games?',
    mainActivity: 'Students play multiple Soccer matches, recording comprehensive statistics and calculating advanced metrics including shots-on-goal percentage and passing accuracy rate.',
    sportConnection: 'Modern soccer relies heavily on analytics with teams employing statisticians to track possession percentages and expected goals.',
    assessment: 'Students complete a 13-question worksheet featuring multi-step ratio and proportion problems using soccer statistics. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-3', sport: 'soccer', gradeBand: '6-8', subject: 'ela',
    title: 'Soccer and Society: Argumentative Writing on Sports Impact',
    objective: 'Students will develop and support a claim about soccer\'s societal impact using evidence and formal argumentation structure.',
    standards: ['CCSS.ELA-LITERACY.W.6.1', 'CCSS.ELA-LITERACY.W.7.1.B', 'CCSS.ELA-LITERACY.W.8.1.A'],
    warmUp: 'Students read two contrasting opinion pieces about soccer\'s societal role and identify claim, evidence, and reasoning.',
    mainActivity: 'Students play Soccer mode, then read articles about soccer\'s societal roles and outline argumentative essays with clear thesis, evidence, and counterarguments.',
    sportConnection: 'Soccer\'s global prominence raises important questions about sports\' role in society, economics, politics, and culture.',
    assessment: 'Students complete a 13-question worksheet assessing argumentative writing skills including identifying thesis statements and evidence. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-3', sport: 'soccer', gradeBand: '6-8', subject: 'science',
    title: 'Soccer Biomechanics: Forces, Motion, and Energy Systems',
    objective: 'Students will analyze the physics of soccer kicks using Newton\'s Laws, calculate kinetic energy and momentum transfer.',
    standards: ['NGSS MS-PS2-1', 'NGSS MS-PS2-2', 'NGSS MS-PS3-5'],
    warmUp: 'Students calculate the kinetic energy of a soccer ball using KE = 1/2mv\u00B2. Given: mass = 0.45 kg, velocity = 20 m/s.',
    mainActivity: 'Students play Soccer mode, then investigate the physics of soccer kicks through video analysis and calculations.',
    sportConnection: 'Soccer showcases complex physics including projectile motion, rotational dynamics, and energy transfer.',
    assessment: 'Students complete a 13-question worksheet featuring force and motion calculations using soccer scenarios. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-3', sport: 'soccer', gradeBand: '6-8', subject: 'social-studies',
    title: 'Soccer Economics and Global Politics: The Business of the Beautiful Game',
    objective: 'Students will analyze the economic impact of professional soccer and examine how political and social factors influence the sport globally.',
    standards: ['C3.D2.Eco.1.6-8', 'C3.D2.Civ.10.6-8', 'C3.D2.His.14.6-8'],
    warmUp: 'Students examine World Cup economic impact data: hosting costs, revenue, and long-term effects.',
    mainActivity: 'Students play Soccer mode, then research case studies about FIFA governance, player transfer economics, and social justice movements in soccer.',
    sportConnection: 'Soccer operates at the intersection of economics, politics, and culture.',
    assessment: 'Students complete a 13-question worksheet requiring economic analysis of soccer industry data and evaluation of arguments about sports ethics. Target: 10/13 correct.',
    durationMinutes: 45
  },

  // ═══════════════════════════════════════════════════════════════
  // WEEK 4: ARCHERY
  // ═══════════════════════════════════════════════════════════════

  // K-2
  {
    weekId: 'week-4', sport: 'archery', gradeBand: 'K-2', subject: 'math',
    title: 'Target Counting: Adding Arrows to the Bullseye',
    objective: 'Students will practice counting and simple addition by tracking arrows that hit different target rings.',
    standards: ['CCSS.MATH.1.OA.C.6', 'CCSS.MATH.K.CC.B.5', 'CCSS.MATH.2.NBT.B.5'],
    warmUp: 'Students practice counting by ones and twos up to 20. Teacher shows a paper target with colored rings and students count arrows.',
    mainActivity: 'Students play the archery game, counting their score after each round. They work in pairs to add up total arrows.',
    sportConnection: 'Archery scoring requires counting points for each arrow based on which ring it hits.',
    assessment: 'Students complete a 13-question worksheet with target-themed addition problems. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-4', sport: 'archery', gradeBand: 'K-2', subject: 'ela',
    title: 'Archery Adventure Stories: Robin Hood and Beyond',
    objective: 'Students will identify main characters and retell key events from archery-themed stories.',
    standards: ['CCSS.ELA-LITERACY.RL.1.3', 'CCSS.ELA-LITERACY.RL.2.1', 'CCSS.ELA-LITERACY.SL.K.2'],
    warmUp: 'Teacher reads a short picture book about Robin Hood. Students identify archery vocabulary words and act them out.',
    mainActivity: 'Students play the archery game while listening to a narrated story. Between rounds, they answer comprehension questions and create a 3-part comic strip.',
    sportConnection: 'Archery appears in countless legends, teaching perseverance, focus, and problem-solving.',
    assessment: 'Students complete a 13-question worksheet with picture-based comprehension questions about the archery story. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-4', sport: 'archery', gradeBand: 'K-2', subject: 'science',
    title: 'Push and Pull: How Arrows Fly',
    objective: 'Students will observe and describe how pushing and pulling forces make arrows move.',
    standards: ['NGSS K-PS2-1', 'NGSS K-PS2-2', 'NGSS 1-PS4-1'],
    warmUp: 'Students explore push and pull forces using rubber bands. Teacher demonstrates pulling back a toy bow.',
    mainActivity: 'Students play the archery game, paying attention to the pulling motion. They draw arrows showing force direction.',
    sportConnection: 'When an archer pulls the bowstring back, they store energy. When released, stored energy pushes the arrow forward.',
    assessment: 'Students complete a 13-question worksheet with pictures showing push/pull forces in archery. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-4', sport: 'archery', gradeBand: 'K-2', subject: 'social-studies',
    title: 'Archery Around the World: Ancient Tools to Olympic Sport',
    objective: 'Students will identify how people from different cultures used archery for hunting, protection, and sport.',
    standards: ['C3.D2.His.2.K-2', 'C3.D2.Geo.2.K-2', 'C3.D2.His.3.K-2'],
    warmUp: 'Teacher shows pictures of archers from different times and places. Students use a world map to identify locations.',
    mainActivity: 'Students play the archery game while learning about archery history through narrated facts. They sort picture cards into "Long Ago" and "Today" columns.',
    sportConnection: 'Archery is one of humanity\'s oldest tools, spanning 30,000 years of history across every continent.',
    assessment: 'Students complete a 13-question worksheet matching archery tools to time periods and cultures. Target: 10/13 correct.',
    durationMinutes: 45
  },

  // 3-5
  {
    weekId: 'week-4', sport: 'archery', gradeBand: '3-5', subject: 'math',
    title: 'Archery Angles: Geometry on Target',
    objective: 'Students will measure and classify angles in archery positions, applying geometric concepts to analyze bow draw angles and arrow trajectories.',
    standards: ['CCSS.MATH.4.MD.C.5', 'CCSS.MATH.4.G.A.1', 'CCSS.MATH.5.G.A.2'],
    warmUp: 'Students review angle vocabulary (acute, right, obtuse) using protractors. Teacher demonstrates archery stance.',
    mainActivity: 'Students play archery while analyzing angles throughout their form: elbow bend, bow-to-body angle, and arrow trajectory angle.',
    sportConnection: 'Archery is fundamentally about angles. A few degrees difference can mean hitting the bullseye or missing entirely.',
    assessment: 'Students complete a 13-question worksheet measuring angles in archery diagrams and solving trajectory problems. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-4', sport: 'archery', gradeBand: '3-5', subject: 'ela',
    title: 'Legends of the Bow: Analyzing Archery in Literature',
    objective: 'Students will analyze character traits and plot elements in archery-themed literature across different cultures.',
    standards: ['CCSS.ELA-LITERACY.RL.4.3', 'CCSS.ELA-LITERACY.RL.5.2', 'CCSS.ELA-LITERACY.W.4.2'],
    warmUp: 'Students brainstorm famous archers from books and movies (Robin Hood, Katniss, Merida). They compare two archers using a Venn diagram.',
    mainActivity: 'Students play archery while reading passages about legendary archers from three cultures: Robin Hood (England), Hou Yi (China), and Arjuna (India).',
    sportConnection: 'Archery heroes appear in literature worldwide because the bow represents skill, patience, and precision.',
    assessment: 'Students complete a 13-question worksheet with reading comprehension about archery legends and character trait identification. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-4', sport: 'archery', gradeBand: '3-5', subject: 'science',
    title: 'Energy in Motion: Potential and Kinetic Energy in Archery',
    objective: 'Students will explain how potential energy transforms into kinetic energy when shooting arrows.',
    standards: ['NGSS 4-PS3-1', 'NGSS 4-PS3-2', 'NGSS 5-PS2-1'],
    warmUp: 'Students explore potential and kinetic energy using rubber bands and small objects. Teacher demonstrates with a toy bow.',
    mainActivity: 'Students play archery while testing light, medium, and full draws. They record observations and create data tables comparing draw distance to arrow velocity.',
    sportConnection: 'Archery perfectly demonstrates energy transformation: pulling the bowstring stores elastic potential energy, which converts to kinetic energy upon release.',
    assessment: 'Students complete a 13-question worksheet identifying energy types in archery scenarios and explaining cause-and-effect. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-4', sport: 'archery', gradeBand: '3-5', subject: 'social-studies',
    title: 'From Weapon to Sport: The Evolution of Archery',
    objective: 'Students will trace archery\'s development from ancient hunting tool to Olympic sport, analyzing how technology and cultural values influenced its transformation.',
    standards: ['C3.D2.His.3.3-5', 'C3.D2.His.14.3-5', 'C3.D2.Geo.5.3-5'],
    warmUp: 'Teacher displays a timeline showing archery development from Stone Age to Olympics. Students identify survival vs. recreation uses.',
    mainActivity: 'Students play archery while exploring history through interactive stations covering ancient hunting, medieval warfare, Native American traditions, and modern Olympics.',
    sportConnection: 'Archery\'s 30,000-year history mirrors human civilization\'s development from survival tool to peaceful competitive sport.',
    assessment: 'Students complete a 13-question worksheet with timeline sequencing and comparing archery across cultures. Target: 10/13 correct.',
    durationMinutes: 45
  },

  // 6-8
  {
    weekId: 'week-4', sport: 'archery', gradeBand: '6-8', subject: 'math',
    title: 'Parabolic Trajectories: Modeling Arrow Flight',
    objective: 'Students will apply quadratic functions to model arrow trajectories and optimize aiming angles.',
    standards: ['CCSS.MATH.7.G.B.5', 'CCSS.MATH.8.F.A.3', 'CCSS.MATH.HSA.CED.A.2'],
    warmUp: 'Students review parabolas by graphing y = -x\u00B2 + 4x. Teacher introduces projectile motion and parabolic paths.',
    mainActivity: 'Students play archery while collecting trajectory data. They plot data points, identify parabolic curves, and derive quadratic equations modeling arrow paths.',
    sportConnection: 'Olympic archers aim above the target because arrows drop due to gravity over 70 meters. Modern bow sights use mathematical calculations for adjustments.',
    assessment: 'Students complete a 13-question worksheet solving quadratic equations for trajectories and graphing parabolas. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-4', sport: 'archery', gradeBand: '6-8', subject: 'ela',
    title: 'Symbolism and Precision: Archery as Literary Metaphor',
    objective: 'Students will analyze how authors use archery as a symbolic device in literature, examining themes of focus, accuracy, and consequence.',
    standards: ['CCSS.ELA-LITERACY.RL.7.2', 'CCSS.ELA-LITERACY.RL.8.3', 'CCSS.ELA-LITERACY.W.7.2'],
    warmUp: 'Students read excerpts from "The Hunger Games," "The Odyssey," and "Brave." They discuss what archery represents in each text.',
    mainActivity: 'Students play archery while analyzing literary passages that use archery symbolically. They write analytical essays about archery as metaphor.',
    sportConnection: 'Archery appears throughout world literature as a symbol demanding focus, precision, and awareness that each shot has consequences.',
    assessment: 'Students complete a 13-question worksheet analyzing symbolism, theme, and character development in archery-themed passages. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-4', sport: 'archery', gradeBand: '6-8', subject: 'science',
    title: 'Physics of the Shot: Forces, Motion, and Materials Science',
    objective: 'Students will investigate archery physics by analyzing force vectors, Newton\'s laws, and material properties.',
    standards: ['NGSS MS-PS2-2', 'NGSS MS-PS2-1', 'NGSS MS-ETS1-4'],
    warmUp: 'Students review Newton\'s three laws with archery examples. They calculate work done with a 30N bow over 0.5m draw.',
    mainActivity: 'Students play archery while testing how draw weight, arrow mass, and arrow length affect performance. They create force diagrams and calculate kinetic energy.',
    sportConnection: 'Competitive archery is applied physics and engineering. Olympic archers use carbon-fiber arrows designed with computational fluid dynamics.',
    assessment: 'Students complete a 13-question worksheet with force calculations, Newton\'s laws applications, and design optimization problems. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-4', sport: 'archery', gradeBand: '6-8', subject: 'social-studies',
    title: 'Archery and Empire: Technology, Warfare, and Cultural Exchange',
    objective: 'Students will analyze how archery technology influenced military history and cultural development across civilizations.',
    standards: ['C3.D2.His.1.6-8', 'C3.D2.His.2.6-8', 'C3.D2.Eco.1.6-8'],
    warmUp: 'Students examine primary sources: Assyrian reliefs, English longbow accounts, and Mongol composite bow descriptions.',
    mainActivity: 'Students play archery while investigating four civilizations\' use of archery: Egyptian, Mongol, English longbow, and Japanese kyudo. They write argumentative essays about archery\'s military importance.',
    sportConnection: 'Archery dominated warfare for over 10,000 years, shaping the rise and fall of empires from Mongol conquests to English victories at Agincourt.',
    assessment: 'Students complete a 13-question worksheet analyzing primary sources and comparing civilizations\' use of archery technology. Target: 10/13 correct.',
    durationMinutes: 45
  },

  // ═══════════════════════════════════════════════════════════════
  // WEEK 5: BOWLING
  // ═══════════════════════════════════════════════════════════════

  // K-2
  {
    weekId: 'week-5', sport: 'bowling', gradeBand: 'K-2', subject: 'math',
    title: 'Strike! Counting Bowling Pins',
    objective: 'Students will practice counting to 10 and simple addition by calculating pins knocked down and remaining.',
    standards: ['CCSS.MATH.K.CC.A.3', 'CCSS.MATH.1.OA.A.1', 'CCSS.MATH.2.NBT.B.5'],
    warmUp: 'Students count bowling pins using manipulatives. Teacher sets up pin arrangements and students practice counting both knocked down and standing groups.',
    mainActivity: 'Students play the bowling mini-game, counting pins knocked down after each roll. They practice adding two rolls together for frame totals.',
    sportConnection: 'Bowling provides natural counting practice because each frame starts with exactly 10 pins in a triangle.',
    assessment: 'Students complete a 13-question worksheet featuring bowling pin counting scenarios and simple addition problems. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-5', sport: 'bowling', gradeBand: 'K-2', subject: 'ela',
    title: 'Bowling Stories: Sequence and Retell',
    objective: 'Students will develop sequencing skills and narrative retelling by describing the steps of bowling.',
    standards: ['CCSS.ELA-LITERACY.RL.1.3', 'CCSS.ELA-LITERACY.SL.K.5', 'CCSS.ELA-LITERACY.W.2.3'],
    warmUp: 'Teacher reads a short picture book about bowling. Students identify beginning, middle, and end. They practice using sequence words.',
    mainActivity: 'Students play bowling then practice retelling the sequence of what happened. They use a "First I... Then I... Finally I..." graphic organizer.',
    sportConnection: 'Bowling has a clear, repeatable sequence that mirrors story structure (beginning, middle, end).',
    assessment: 'Students complete a 13-question worksheet with sequencing activities and vocabulary matching. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-5', sport: 'bowling', gradeBand: 'K-2', subject: 'science',
    title: 'Rolling and Pushing: Forces in Bowling',
    objective: 'Students will explore how pushes make objects move by observing force effects on a bowling ball.',
    standards: ['NGSS K-PS2-1', 'NGSS K-PS2-2', 'CCSS.ELA-LITERACY.W.1.8'],
    warmUp: 'Students experiment with rolling different objects using gentle and strong pushes. They observe and discuss force versus distance.',
    mainActivity: 'Students play bowling, paying attention to the power meter. They try soft, medium, and hard rolls, observing results and recording observations.',
    sportConnection: 'Bowling demonstrates the clear relationship between force applied and pins knocked down.',
    assessment: 'Students complete a 13-question worksheet about force and motion in bowling with picture-based scenarios. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-5', sport: 'bowling', gradeBand: 'K-2', subject: 'social-studies',
    title: 'Bowling Together: Rules and Fair Play',
    objective: 'Students will learn about following rules, taking turns, and showing good sportsmanship through bowling.',
    standards: ['C3.D2.Civ.2.K-2', 'C3.D2.Civ.3.K-2', 'CCSS.ELA-LITERACY.SL.1.1'],
    warmUp: 'Students discuss classroom rules and why they exist. Teacher introduces bowling rules about turn-taking and fair play.',
    mainActivity: 'Students play bowling in small groups, focusing on rules and turn-taking. They discuss good sportsmanship behaviors.',
    sportConnection: 'Bowling teaches social skills through clear rules about turn-taking and supporting teammates.',
    assessment: 'Students complete a 13-question worksheet about rules and sportsmanship in bowling. Target: 10/13 correct.',
    durationMinutes: 45
  },

  // 3-5
  {
    weekId: 'week-5', sport: 'bowling', gradeBand: '3-5', subject: 'math',
    title: 'Strike! Bowling Math: Scoring and Patterns',
    objective: 'Students will practice multiplication, addition, and pattern recognition by calculating bowling scores and exploring triangular number patterns.',
    standards: ['CCSS.MATH.3.OA.C.7', 'CCSS.MATH.4.OA.C.5', 'CCSS.MATH.5.OA.B.3'],
    warmUp: 'Students examine the triangular pin arrangement (1+2+3+4=10) and explore other triangular numbers. Teacher introduces basic scoring rules.',
    mainActivity: 'Students play bowling and maintain detailed score sheets, calculating totals. They practice multi-digit addition and graph frame-by-frame performance.',
    sportConnection: 'Bowling is built on mathematical patterns and calculations. The 10-pin triangular arrangement demonstrates geometric patterns.',
    assessment: 'Students complete a 13-question worksheet featuring bowling score calculations and pattern recognition problems. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-5', sport: 'bowling', gradeBand: '3-5', subject: 'ela',
    title: 'The Language of Bowling: Idioms and Informational Text',
    objective: 'Students will analyze bowling-related idioms and figurative language, then read informational text about bowling history.',
    standards: ['CCSS.ELA-LITERACY.RI.4.2', 'CCSS.ELA-LITERACY.L.3.5', 'CCSS.ELA-LITERACY.W.5.2'],
    warmUp: 'Teacher introduces bowling idioms: "right up my alley," "spare me," "in the gutter." Students discuss literal vs. figurative meanings.',
    mainActivity: 'Students read an informational text about bowling history and write informational paragraphs explaining how to bowl.',
    sportConnection: 'Bowling has contributed numerous phrases to English and has a rich 5,000-year history.',
    assessment: 'Students complete a 13-question worksheet with reading comprehension, idiom matching, and vocabulary. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-5', sport: 'bowling', gradeBand: '3-5', subject: 'science',
    title: 'Physics of Bowling: Motion, Friction, and Energy',
    objective: 'Students will investigate how friction, motion, and energy transfer work in bowling.',
    standards: ['NGSS 3-PS2-1', 'NGSS 4-PS3-1', 'NGSS 5-PS2-1'],
    warmUp: 'Students explore friction by rolling balls on different surfaces. Teacher demonstrates oil patterns on bowling lanes.',
    mainActivity: 'Students play bowling as scientists, observing motion and energy transfer. They record observations and create energy transfer diagrams.',
    sportConnection: 'Bowling is fundamentally about physics and energy transfer from ball to pins.',
    assessment: 'Students complete a 13-question worksheet about friction, motion, and energy transfer in bowling. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-5', sport: 'bowling', gradeBand: '3-5', subject: 'social-studies',
    title: 'Bowling Through History: From Ancient Egypt to Today',
    objective: 'Students will explore bowling\'s history from ancient civilizations through modern times.',
    standards: ['C3.D2.His.2.3-5', 'C3.D2.His.3.3-5', 'C3.D2.Geo.4.3-5'],
    warmUp: 'Teacher shows images of ancient bowling-like games from Egypt, Polynesia, and medieval Europe. Students compare with modern bowling.',
    mainActivity: 'Students research different aspects of bowling history in small groups and create timeline posters.',
    sportConnection: 'Bowling is one of the world\'s oldest sports with evidence from ancient Egypt, Rome, and Polynesia.',
    assessment: 'Students complete a 13-question worksheet with timeline sequencing and compare-contrast questions. Target: 10/13 correct.',
    durationMinutes: 45
  },

  // 6-8
  {
    weekId: 'week-5', sport: 'bowling', gradeBand: '6-8', subject: 'math',
    title: 'Bowling Statistics: Probability and Data Analysis',
    objective: 'Students will apply probability concepts and statistical analysis to bowling scenarios, calculating strike percentages and analyzing distributions.',
    standards: ['CCSS.MATH.6.SP.A.1', 'CCSS.MATH.7.SP.A.2', 'CCSS.MATH.8.SP.A.1'],
    warmUp: 'Students examine professional bowling statistics and discuss probability: If a bowler has a 30% strike rate, what are the chances of a strike on any given frame?',
    mainActivity: 'Students play multiple games, collecting detailed data. They calculate mean, median, mode, range, and create visual representations of their data.',
    sportConnection: 'Bowling generates extensive statistical data that professional players analyze to improve performance.',
    assessment: 'Students complete a 13-question worksheet featuring probability calculations and data analysis problems. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-5', sport: 'bowling', gradeBand: '6-8', subject: 'ela',
    title: 'Bowling Narratives: Personal Essay and Sports Writing',
    objective: 'Students will craft a personal narrative essay about their bowling experience using descriptive language and sports journalism techniques.',
    standards: ['CCSS.ELA-LITERACY.W.7.3', 'CCSS.ELA-LITERACY.W.8.4', 'CCSS.ELA-LITERACY.L.6.3'],
    warmUp: 'Students read professional sports writing about bowling, analyzing descriptive language, metaphors, and narrative pacing.',
    mainActivity: 'Students play bowling while taking detailed notes, then draft personal narrative essays incorporating literary techniques and sensory details.',
    sportConnection: 'Bowling provides rich material for personal narrative with natural dramatic structure.',
    assessment: 'Students complete a 13-question worksheet about narrative structure, literary devices, and descriptive writing. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-5', sport: 'bowling', gradeBand: '6-8', subject: 'science',
    title: 'Advanced Bowling Physics: Rotational Motion and Vectors',
    objective: 'Students will analyze rotational motion, angular momentum, and vector forces in bowling ball curves and pin reactions.',
    standards: ['NGSS MS-PS2-1', 'NGSS MS-PS2-2', 'NGSS MS-PS3-1'],
    warmUp: 'Students observe demonstrations of bowling balls with different spin amounts. They discuss why balls curve and what forces are at work.',
    mainActivity: 'Students play bowling while varying approach angle, speed, and spin. They map vector forces and calculate energy loss due to friction.',
    sportConnection: 'The curved path of a hook ball results from friction differentials and rotational motion\u2014the same principle as curveballs.',
    assessment: 'Students complete a 13-question worksheet with physics calculations, force diagram interpretation, and rotational motion analysis. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-5', sport: 'bowling', gradeBand: '6-8', subject: 'social-studies',
    title: 'Bowling and American Culture: Recreation, Labor, and Economics',
    objective: 'Students will analyze bowling\'s role in American social history, examining community spaces, industry economics, and labor movements.',
    standards: ['C3.D2.His.5.6-8', 'C3.D2.Eco.1.6-8', 'C3.D2.Eco.2.6-8'],
    warmUp: 'Students examine primary sources from different eras showing bowling alleys as social spaces.',
    mainActivity: 'Students research bowling\'s economic and social impact in small groups, then write reflection essays analyzing bowling alleys\' community function.',
    sportConnection: 'Bowling is deeply woven into American social and economic history, from 1950s family entertainment to today.',
    assessment: 'Students complete a 13-question worksheet with reading comprehension about bowling history and economics questions. Target: 10/13 correct.',
    durationMinutes: 45
  },

  // ═══════════════════════════════════════════════════════════════
  // WEEK 6: MINIGOLF
  // ═══════════════════════════════════════════════════════════════

  // K-2
  {
    weekId: 'week-6', sport: 'minigolf', gradeBand: 'K-2', subject: 'math',
    title: 'Counting Strokes: Addition on the Miniature Course',
    objective: 'Students will practice counting and basic addition by tracking golf strokes across multiple holes.',
    standards: ['CCSS.MATH.1.OA.A.1', 'CCSS.MATH.1.OA.C.6', 'CCSS.MATH.2.NBT.B.5'],
    warmUp: 'Students count aloud from 1 to 18. Then discuss: "If you hit the ball 2 times on hole 1 and 3 times on hole 2, how many total strokes?"',
    mainActivity: 'Students play Minigolf in Athlete Domains, keeping a scorecard for each hole. Partners check each other\'s addition.',
    sportConnection: 'Minigolf scoring requires careful counting and addition. The lower score wins, introducing comparison of sums.',
    assessment: 'Students complete a 13-question worksheet with stroke-counting and addition problems. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-6', sport: 'minigolf', gradeBand: 'K-2', subject: 'ela',
    title: 'Story Time on the Putting Green',
    objective: 'Students will retell a simple story about a minigolf adventure, identifying beginning, middle, and end.',
    standards: ['CCSS.ELA-LITERACY.RL.1.3', 'CCSS.ELA-LITERACY.SL.2.4', 'CCSS.ELA-LITERACY.L.K.5.A'],
    warmUp: 'Teacher reads a short picture book about minigolf. Students identify obstacles and act out putting movements.',
    mainActivity: 'After playing Minigolf, students create a three-part story about their game with drawings and sentence frames.',
    sportConnection: 'Every round of minigolf tells a story with a clear sequence: starting the course, facing obstacles, and finishing.',
    assessment: 'Students complete a worksheet with story sequencing and descriptive sentence writing. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-6', sport: 'minigolf', gradeBand: 'K-2', subject: 'science',
    title: 'Push and Roll: Forces Make the Ball Move',
    objective: 'Students will explore how pushing makes objects move and observe that harder pushes make the ball roll farther.',
    standards: ['NGSS K-PS2-1', 'NGSS K-PS2-2', 'NGSS 2-PS1-1'],
    warmUp: 'Students work in pairs with a small ball and ramp, experimenting with light and hard pushes.',
    mainActivity: 'Playing Minigolf, students experiment with different power levels and record observations about gentle vs. powerful putts.',
    sportConnection: 'Minigolf is all about controlling force. Players must decide how hard to push the ball.',
    assessment: 'Students complete a worksheet identifying which forces are stronger and predicting ball movement. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-6', sport: 'minigolf', gradeBand: 'K-2', subject: 'social-studies',
    title: 'Playing Fair: Rules and Sportsmanship on the Course',
    objective: 'Students will identify the importance of rules and taking turns in minigolf and practice good sportsmanship.',
    standards: ['C3.D2.Civ.2.K-2', 'C3.D2.Civ.4.K-2', 'C3.D2.His.3.K-2'],
    warmUp: 'Students brainstorm classroom rules. Teacher introduces minigolf rules about turn-taking and honest counting.',
    mainActivity: 'Students play Minigolf in small groups, practicing turn-taking and encouragement. They connect game rules to community rules.',
    sportConnection: 'Minigolf courses have rules to keep the game fair and safe, just like communities.',
    assessment: 'Students complete a worksheet identifying examples of rule-following and good sportsmanship. Target: 10/13 correct.',
    durationMinutes: 45
  },

  // 3-5
  {
    weekId: 'week-6', sport: 'minigolf', gradeBand: '3-5', subject: 'math',
    title: 'Minigolf Geometry: Angles and Reflections',
    objective: 'Students will measure and predict angles of reflection, understanding that the ball bounces off walls at equal angles.',
    standards: ['CCSS.MATH.4.G.A.1', 'CCSS.MATH.4.MD.C.6', 'CCSS.MATH.5.G.B.3'],
    warmUp: 'Students use protractors to measure angles. Teacher demonstrates angle of incidence equals angle of reflection.',
    mainActivity: 'In Minigolf, students sketch overhead views and predict angles needed for bank shots. They compare predictions to actual ball paths.',
    sportConnection: 'Professional minigolf players use geometry to calculate bank shots\u2014the same principle used in pool and hockey.',
    assessment: 'Students complete a 13-question worksheet with angle measurement, prediction, and path-sketching problems. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-6', sport: 'minigolf', gradeBand: '3-5', subject: 'ela',
    title: 'Course Design Narratives: Descriptive Writing',
    objective: 'Students will write detailed descriptive paragraphs about a minigolf hole they design using vivid sensory details.',
    standards: ['CCSS.ELA-LITERACY.W.4.3', 'CCSS.ELA-LITERACY.L.5.5.A', 'CCSS.ELA-LITERACY.W.5.4'],
    warmUp: 'Students close their eyes as teacher describes a fantastical minigolf hole. They sketch what they visualized.',
    mainActivity: 'Students design their own dream minigolf hole and write descriptive paragraphs. Partners try to sketch based on the written description.',
    sportConnection: 'Course designers must communicate creative visions clearly, requiring precise spatial vocabulary.',
    assessment: 'Students complete a worksheet with hole description comprehension questions and a descriptive writing task. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-6', sport: 'minigolf', gradeBand: '3-5', subject: 'science',
    title: 'Friction and Motion: What Slows the Ball Down?',
    objective: 'Students will investigate how friction affects the golf ball\'s motion across different surfaces.',
    standards: ['NGSS 3-PS2-1', 'NGSS 3-PS2-2', 'NGSS 5-PS2-1'],
    warmUp: 'Students rub their hands together to feel friction. They slide objects across different surfaces and rank resistance.',
    mainActivity: 'Playing Minigolf, students observe how the ball slows on different surfaces. They conduct experiments, record data, and graph results.',
    sportConnection: 'Minigolf courses use different materials strategically. Understanding friction helps golfers adjust putting power.',
    assessment: 'Students complete a 13-question worksheet about friction and motion with data interpretation. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-6', sport: 'minigolf', gradeBand: '3-5', subject: 'social-studies',
    title: 'Tourism and Recreation: Minigolf as Local Economy',
    objective: 'Students will analyze how recreational businesses like minigolf courses contribute to local economies.',
    standards: ['C3.D2.Eco.1.3-5', 'C3.D2.Geo.5.3-5', 'C3.D2.Eco.4.3-5'],
    warmUp: 'Students brainstorm local recreational businesses and discuss what jobs they create.',
    mainActivity: 'After playing Minigolf, students research how courses operate as businesses. They create flow charts showing money flow through a minigolf economy.',
    sportConnection: 'Minigolf courses are family-friendly tourist destinations that support local economies through jobs and tourism.',
    assessment: 'Students complete a worksheet identifying economic concepts and tracing money flow in a minigolf economy. Target: 10/13 correct.',
    durationMinutes: 45
  },

  // 6-8
  {
    weekId: 'week-6', sport: 'minigolf', gradeBand: '6-8', subject: 'math',
    title: 'Optimizing Paths: Coordinate Geometry and Distance',
    objective: 'Students will use coordinate geometry to map minigolf holes, calculate distances using the distance formula, and determine optimal paths.',
    standards: ['CCSS.MATH.8.G.B.8', 'CCSS.MATH.8.G.A.5', 'CCSS.MATH.7.G.B.4'],
    warmUp: 'Students review the distance formula and practice calculating distances between coordinate points.',
    mainActivity: 'Students play Minigolf and map holes on coordinate grids. For bank shots, they calculate multiple possible paths and identify the optimal strategy.',
    sportConnection: 'Coordinate geometry helps calculate exact angles for bank shots and determine shortest paths\u2014the same math used in GPS navigation.',
    assessment: 'Students complete a 13-question worksheet with coordinate geometry problems and path optimization. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-6', sport: 'minigolf', gradeBand: '6-8', subject: 'ela',
    title: 'Persuasive Proposals: Designing the Perfect Course',
    objective: 'Students will write persuasive business proposals advocating for a new themed minigolf course design.',
    standards: ['CCSS.ELA-LITERACY.W.8.1', 'CCSS.ELA-LITERACY.W.7.4', 'CCSS.ELA-LITERACY.RI.8.6'],
    warmUp: 'Students analyze sample business proposals for recreational facilities, identifying persuasive techniques.',
    mainActivity: 'Students design a themed minigolf course and write formal persuasive proposals to fictional investors with executive summaries and market analysis.',
    sportConnection: 'Real minigolf developers must persuade investors and city councils with compelling proposals.',
    assessment: 'Students complete a worksheet analyzing a sample proposal and writing a persuasive paragraph. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-6', sport: 'minigolf', gradeBand: '6-8', subject: 'science',
    title: 'Energy Transfer: Kinetic and Potential Energy in Motion',
    objective: 'Students will analyze the transfer between kinetic and potential energy as the golf ball moves through ramps, loops, and elevation changes.',
    standards: ['NGSS MS-PS3-1', 'NGSS MS-PS3-2', 'NGSS MS-PS3-5'],
    warmUp: 'Students observe a pendulum and identify when it has maximum potential vs. kinetic energy.',
    mainActivity: 'Playing Minigolf with ramps and hills, students create energy diagrams, calculate PE and KE at key points, and test predictions.',
    sportConnection: 'Course designers engineer features by manipulating energy. Players must provide enough initial kinetic energy for the ball to complete loops.',
    assessment: 'Students complete a 13-question worksheet with energy identification, calculations, and conservation problems. Target: 10/13 correct.',
    durationMinutes: 45
  },
  {
    weekId: 'week-6', sport: 'minigolf', gradeBand: '6-8', subject: 'social-studies',
    title: 'Landscape Architecture and Public Spaces',
    objective: 'Students will explore how landscape architects design recreational spaces, balancing aesthetics, accessibility, and environmental impact.',
    standards: ['C3.D2.Geo.4.6-8', 'C3.D2.Eco.2.6-8', 'C3.D2.Civ.10.6-8'],
    warmUp: 'Students examine photographs of well-designed public spaces and identify welcoming features.',
    mainActivity: 'After playing Minigolf, students research landscape architecture in recreational facility design and create their own accessible community course plans.',
    sportConnection: 'Minigolf courses are examples of landscape architecture\u2014transforming land into functional, beautiful recreational spaces.',
    assessment: 'Students complete a worksheet analyzing a minigolf course site plan and proposing design improvements. Target: 10/13 correct.',
    durationMinutes: 45
  },
]

// ─── Lookup Functions ───

export function getLessonPlan(
  weekId: CurriculumWeekId,
  gradeBand: GradeBand,
  subject: SubjectArea,
): LessonPlan | undefined {
  return ALL_LESSON_PLANS.find(
    (lp) => lp.weekId === weekId && lp.gradeBand === gradeBand && lp.subject === subject,
  )
}

export function getWeekLessonPlans(
  weekId: CurriculumWeekId,
  gradeBand: GradeBand,
): LessonPlan[] {
  return ALL_LESSON_PLANS.filter(
    (lp) => lp.weekId === weekId && lp.gradeBand === gradeBand,
  )
}

export function getWeekConfig(weekId: CurriculumWeekId): WeekConfig {
  return CURRICULUM_SCHEDULE.find((w) => w.id === weekId)!
}
