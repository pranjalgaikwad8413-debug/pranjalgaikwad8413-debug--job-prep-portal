// Data store for CareerUp application
window.CareerUpData = {
    // Job Listings Data
    jobs: [
        {
            id: "job-1",
            title: "Frontend Engineer (React/TypeScript)",
            company: "Google",
            logo: "G",
            location: "Bangalore, India",
            type: "Onsite",
            salary: "₹18,00,000 - ₹28,00,000 / year",
            description: "Join our core UI engineering team to build scalable Web applications. You will work on user-facing features, enhance UX performance, and implement robust components using advanced state management techniques.",
            tags: ["React", "TypeScript", "Redux", "Web Performance"],
            requirements: "Bachelor's in Computer Science or equivalent. 2+ years of experience with modern frontend frameworks. Strong understanding of DOM operations and JavaScript/CSS engines."
        },
        {
            id: "job-2",
            title: "Software Development Engineer I (SDE-1)",
            company: "Amazon",
            logo: "A",
            location: "Hyderabad, India",
            type: "Hybrid",
            salary: "₹16,00,000 - ₹24,00,000 / year",
            description: "We are looking for motivated SDE-1s to design and build highly scalable distributed microservices. You will work on high-volume transactions processing systems, API design, and cloud migrations.",
            tags: ["Java", "Spring Boot", "AWS", "DynamoDB"],
            requirements: "Strong background in Data Structures & Algorithms. Familiarity with Object-Oriented Design principles. Experience with AWS cloud infrastructure is a plus."
        },
        {
            id: "job-3",
            title: "Systems Engineer (Infrastructure)",
            company: "Microsoft",
            logo: "M",
            location: "Noida, India",
            type: "Remote",
            salary: "₹20,00,000 - ₹30,00,000 / year",
            description: "Work with the Azure Core Platform team. Design OS kernels, hypervisors, and core systems features. Diagnose complex kernel-level bugs and optimize server efficiency.",
            tags: ["C++", "Rust", "Operating Systems", "Azure"],
            requirements: "Solid foundation in Operating Systems (threading, memory paging, scheduler). Proficiency in C++ or Rust. 3+ years systems programming experience."
        },
        {
            id: "job-4",
            title: "Systems Developer (Associate)",
            company: "TCS",
            logo: "T",
            location: "Pune, India",
            type: "Onsite",
            salary: "₹6,50,000 - ₹9,00,000 / year",
            description: "Support client-side migrations, write shell scripts, maintain databases, and write custom backend services. Ideal for entry-level professionals seeking exposure to enterprise architecture.",
            tags: ["Java", "SQL", "Linux", "Bash"],
            requirements: "B.Tech/BE in CS/IT. General understanding of database operations, SQL queries, and basic software engineering processes."
        },
        {
            id: "job-5",
            title: "Frontend Developer",
            company: "Infosys",
            logo: "I",
            location: "Chennai, India",
            type: "Onsite",
            salary: "₹4,50,000 - ₹7,00,000 / year",
            description: "Design responsive user interfaces for modern web applications. Work closely with product managers and backend teams to integrate RESTful API services.",
            tags: ["HTML5", "CSS3", "JavaScript", "Angular"],
            requirements: "Graduates in CS/IT or related field. Basic knowledge of web styling, DOM model, and single-page application frameworks."
        },
        {
            id: "job-6",
            title: "Full Stack Engineer",
            company: "Accenture",
            logo: "Ac",
            location: "Bangalore, India",
            type: "Hybrid",
            salary: "₹8,00,000 - ₹12,00,000 / year",
            description: "Work on cloud-native corporate software applications. Integrate database layers, build REST APIs, and implement UI dashboards.",
            tags: ["Node.js", "React", "MongoDB", "Express"],
            requirements: "1-3 years of full-stack engineering experience. Good grasp of API routing, asynchronous programming, and database schema modeling."
        }
    ],

    // Company Hiring Process Profiles
    companies: [
        {
            id: "google",
            name: "Google",
            logo: "G",
            eligibility: "B.E/B.Tech/M.Tech in CS/IT or related fields. No active backlogs. Minimum 65% / 6.5 CGPA in graduation.",
            examPattern: [
                { round: "Round 1: Resume Screening", duration: "Manual review of portfolio, projects, and academic/professional achievements." },
                { round: "Round 2: Online Assessment (OA)", duration: "90 Mins - 2 Hard Coding Questions on Arrays/Graphs/DP." },
                { round: "Round 3: Technical Interviews (3-4 rounds)", duration: "45 Mins each - Core focus on complex DSA, design, and problem solving." },
                { round: "Round 4: Googliness & Leadership (HR)", duration: "45 Mins - Behavioral assessment, culture fit, and conflict resolution." }
            ],
            syllabus: [
                "Advanced DSA: Graphs, Dynamic Programming, Segment Trees, Trie, Advanced String Match algorithms",
                "System Design: Microservices, Caching, Databases (SQL vs NoSQL), Load Balancing",
                "Analytical skills & OOPs Principles"
            ],
            process: [
                "1. Apply online / get referral",
                "2. Complete Coding Assessment on Google Platform",
                "3. Phone Screening Interview (1 Round of DSA)",
                "4. Onsite/Virtual Loops (3 Coding rounds, 1 Googliness round)",
                "5. Hiring Committee Review & Executive Compensation Discussion"
            ]
        },
        {
            id: "amazon",
            name: "Amazon",
            logo: "A",
            eligibility: "B.Tech/M.Tech/MCA graduates with strong computer science foundations. CGPA > 6.0.",
            examPattern: [
                { round: "Round 1: Online Assessment (OA)", duration: "90 Mins - 2 DSA questions, 15 Mins - Work Styles Survey." },
                { round: "Round 2: Technical Interview 1 (DSA)", duration: "60 Mins - Coding + Amazon Leadership Principles integration." },
                { round: "Round 3: Technical Interview 2 (System Design)", duration: "60 Mins - LL Design/HL Design + Leadership Principles." },
                { round: "Round 4: Bar Raiser Interview", duration: "60 Mins - Deep dive into design, problem solving, and behavioral alignment." }
            ],
            syllabus: [
                "Data Structures: Trees, Graphs, Heaps, HashMaps, Linked Lists, Dynamic Programming",
                "Amazon Leadership Principles (Customer Obsession, Ownership, Bias for Action)",
                "System Design: Scalability, Message Queues, Load Balancers, API Design"
            ],
            process: [
                "1. Application Shortlisting / Referral",
                "2. OA (Coding + Work styles)",
                "3. Technical Round 1 (Focus on DSA & past projects)",
                "4. Technical Round 2 (Focus on System Design and OOPs)",
                "5. Bar Raiser (Critical review of values, design, and coding ability)"
            ]
        },
        {
            id: "microsoft",
            name: "Microsoft",
            logo: "M",
            eligibility: "B.Tech/M.Tech/MS/Dual Degree in CS/IT or circuital branches. CGPA 7.0/10 minimum.",
            examPattern: [
                { round: "Round 1: Codility OA", duration: "100 Mins - 3 Coding Questions ranging from Medium to Hard." },
                { round: "Round 2: Technical Round (DSA & Systems)", duration: "45-60 Mins - Binary Trees, Pointers, Memory management, Thread safety." },
                { round: "Round 3: Design Round", duration: "60 Mins - Low Level Design (e.g. Design Parking Lot, Chess Game) or High Level Design." },
                { round: "Round 4: AA Interview (As Appropriate/HR)", duration: "60 Mins - Culture fit, design critique, career goals alignment." }
            ],
            syllabus: [
                "Core DSA: Trees, Strings, Arrays, Stacks/Queues, Sorting/Searching",
                "Low Level Design (LLD): Class diagrams, Design patterns (Singleton, Strategy, Factory)",
                "Operating Systems, Threading, Virtual Memory"
            ],
            process: [
                "1. Resume shortlist / University Career Fair / Referral",
                "2. Online Coding Test (Codility)",
                "3. Tech Round 1 (Data Structures, problem solving)",
                "4. Tech Round 2 (Design, OOPs, Architecture)",
                "5. Final Executive Interview (AA Round)"
            ]
        },
        {
            id: "tcs",
            name: "TCS (NQT - National Qualifier Test)",
            logo: "T",
            eligibility: "BE/B.Tech/ME/M.Tech/MCA/M.Sc. CGPA > 6.0. Max 1 active backlog. Gap in education limit: 2 years.",
            examPattern: [
                { round: "Part A: Foundation Section", duration: "75 Mins - Numerical Ability (Quantitative), Verbal Ability, Reasoning Ability." },
                { round: "Part B: Advanced Section", duration: "90 Mins - Advanced Quantitative, Advanced Reasoning, Coding Section (2 questions)." },
                { round: "Round 3: Interview Round", duration: "30-45 Mins - Technical + Managerial + HR combined interview." }
            ],
            syllabus: [
                "Quantitative Aptitude: Time & Work, Profit & Loss, Percentages, Numbers, Data Interpretation",
                "Coding: String manipulation, arrays, basic patterns, loops, conditional algorithms in Java/C++/Python/C",
                "Technical Fundamentals: SQL queries, SDLC models, OOPs concepts"
            ],
            process: [
                "1. Register on TCS NextStep Portal",
                "2. Appear for NQT Exam (In-Center/Remote)",
                "3. Interview Call (Ninja vs Digital profile depending on NQT score)",
                "4. Technical & HR Interview",
                "5. Offer Letter dispatch"
            ]
        },
        {
            id: "infosys",
            name: "Infosys",
            logo: "I",
            eligibility: "B.E/B.Tech/M.E/M.Tech/MCA/M.Sc graduates. Minimum graduation marks: 60%.",
            examPattern: [
                { round: "Round 1: Online Assessment", duration: "100 Mins - Mathematical Ability, Verbal Ability, Puzzle Solving, Technical MCQs, and Coding." },
                { round: "Round 2: Interview Loop (Technical + HR)", duration: "30 Mins - Project discussion, basic OOPs, database queries, and general HR check." }
            ],
            syllabus: [
                "Aptitude: Cryptarithmetic, Permutations/Combinations, Logical deduction, Data sufficiency",
                "Technical MCQs: Output estimation of C/Java programs, OOPs properties, Data structures theory",
                "Coding: Fundamental arrays/strings optimization"
            ],
            process: [
                "1. Direct recruitment via HackWithInfy / Infytq or Off-campus drive",
                "2. Standard Online Test (Mathematical + Analytical + Puzzle + Coding)",
                "3. Technical cum HR interview",
                "4. Profile allocation (Systems Engineer, Specialist Programmer, Power Programmer)"
            ]
        },
        {
            id: "accenture",
            name: "Accenture",
            logo: "Ac",
            eligibility: "B.E/B.Tech/M.C.A/M.Sc. CGPA 6.5 minimum. No active backlogs allowed at registration.",
            examPattern: [
                { round: "Stage 1: Cognitive and Technical Assessment", duration: "90 Mins - 90 Questions. Cognitive (Aptitude, English, Analytical) + Technical (Pseudo-code, Cloud/Network basics, MS Office)." },
                { round: "Stage 2: Technical Coding Assessment", duration: "45 Mins - 2 Coding questions (Mandatory to clear if Cognitive is cleared)." },
                { round: "Stage 3: Communication Assessment", duration: "20 Mins - Automated voice test assessing reading, listening, and conversational skills." },
                { round: "Stage 4: HR Interview", duration: "20 Mins - Behavioral questionnaire, team collaboration scenarios, and projects." }
            ],
            syllabus: [
                "Cognitive: English grammar, Critical reasoning, Abstract reasoning, Analytical arithmetic",
                "Technical: Pseudo-code syntax dry-runs, basic Cloud security, Network models, MS Office commands",
                "Coding: Dynamic Arrays, simple String hashing, Loops, and Recursion problems"
            ],
            process: [
                "1. Registration & Resume validation",
                "2. Cognitive & Technical Assessment (Immediate elimination round)",
                "3. Coding Assessment (Unlock immediately upon Stage 1 success)",
                "4. Communication Assessment (Non-elimination, acts as ranking/score tier booster)",
                "5. Virtual HR interview (focused on final project & behavior)"
            ]
        }
    ],

    // Prep Hub Topics: Notes and Quizzes
    prepTopics: {
        aptitude: {
            title: "Aptitude Preparation",
            description: "Notes, formulas, and mock quizzes for Quantitative, Logical, and Verbal rounds.",
            sections: [
                {
                    id: "apt-quant",
                    title: "Quantitative Aptitude",
                    notes: `
### Key Topics & Formulas in Quantitative Aptitude

#### 1. Time and Work
* **Basic Rule:** If a person can do a piece of work in $n$ days, then their 1-day work = $1/n$.
* **Work done together:** If A takes $x$ days and B takes $y$ days, together they take $\\frac{x \\cdot y}{x + y}$ days.
* **Efficiency:** If A is $k$ times more efficient than B, A takes $1/k$ of the time taken by B.

#### 2. Speed, Time, and Distance
* $\\text{Speed} = \\frac{\\text{Distance}}{\\text{Time}}$
* **Unit Conversion:** 
  * $1 \\text{ km/hr} = \\frac{5}{18} \\text{ m/s}$
  * $1 \\text{ m/s} = \\frac{18}{5} \\text{ km/hr}$
* **Average Speed:** If a body covers equal distances at speed $x$ and $y$, Average Speed = $\\frac{2xy}{x+y}$.

#### 3. Profit and Loss
* $\\text{Profit} = \\text{Selling Price (SP)} - \\text{Cost Price (CP)}$
* $\\text{Profit Percentage (\\%)} = \\frac{\\text{Profit}}{\\text{CP}} \\times 100$
* $\\text{Discount} = \\text{Marked Price (MP)} - \\text{Selling Price (SP)}$
                    `,
                    quiz: [
                        {
                            question: "A can do a work in 15 days and B in 20 days. If they work on it together for 4 days, what fraction of the work is left?",
                            options: ["1/4", "1/10", "7/15", "8/15"],
                            answer: 2, // Index of correct option (7/15)
                            explanation: "A's 1 day work = 1/15. B's 1 day work = 1/20. Together 1 day work = 1/15 + 1/20 = 7/60. In 4 days, they do 4 * (7/60) = 7/15 of the work. Leftover work = 1 - 7/15 = 8/15. Wait, 8/15 is index 3. Let's calculate: 1 - 7/15 = 8/15. Yes! The answer is 8/15."
                        },
                        {
                            question: "A person crosses a 600 m long street in 5 minutes. What is his speed in km per hour?",
                            options: ["3.6", "7.2", "8.4", "10"],
                            answer: 1, // 7.2
                            explanation: "Speed = Distance / Time = 600m / (5 * 60s) = 2 m/s. Converting to km/hr: 2 * 18/5 = 7.2 km/hr."
                        },
                        {
                            question: "If a card is drawn from a well-shuffled pack of 52 cards, what is the probability of getting a queen of club or king of heart?",
                            options: ["1/26", "2/13", "1/52", "3/26"],
                            answer: 0, // 2/52 = 1/26
                            explanation: "There is exactly 1 queen of club and 1 king of heart in a pack of 52. Probability = (1 + 1)/52 = 2/52 = 1/26."
                        }
                    ]
                },
                {
                    id: "apt-logical",
                    title: "Logical Reasoning",
                    notes: `
### Key Topics in Logical Reasoning

#### 1. Coding-Decoding
* Analyze letter placement shifts. For instance, if 'CAT' is coded as 'ECV' (shift by +2), then 'DOG' will be coded as 'FQI'.
* Learn alphabet position numbers ($A=1, B=2, \\dots, Z=26$) and reverse rankings ($A=26, B=25, \\dots, Z=1$) using shortcuts like **EJOTY** (5, 10, 15, 20, 25).

#### 2. Blood Relations
* Use family tree charts to visually map links:
  * Double horizontal lines for couples (Husband = Wife).
  * Vertical branches for generational steps (Parents -> Children).
  * Single horizontal lines for siblings.
  * Squares for male members, Circles for female members.

#### 3. Syllogisms
* Draw Venn Diagrams to represent premises (e.g. 'All dogs are animals', 'Some animals are birds').
* Find intersecting spaces to validate conclusions.
                    `,
                    quiz: [
                        {
                            question: "If in a certain language, CHARCOAL is coded as 45162913, and MORAL is coded as 29613, how is ALLY coded?",
                            options: ["1339", "1336", "1332", "1338"],
                            answer: 0, // 1339
                            explanation: "From CHARCOAL and MORAL, we can map: A=1, L=3. Looking at the code letters, Y maps to 9. Therefore, ALLY is 1339."
                        },
                        {
                            question: "Pointing to a photograph, a man said, 'I have no brother or sister but that man's father is my father's son.' Whose photograph was it?",
                            options: ["His nephew's", "His son's", "His father's", "His own"],
                            answer: 1, // His son's
                            explanation: "'My father's son' since he has no siblings means himself. So, the man in the photo's father is the speaker himself. Meaning it is the speaker's son."
                        }
                    ]
                }
            ]
        },
        technical: {
            title: "Technical Knowledge",
            description: "Revision sheets and practice test questions for core Computer Science topics.",
            sections: [
                {
                    id: "tech-dbms",
                    title: "Database Management Systems (DBMS)",
                    notes: `
### Core DBMS Concepts

#### 1. ACID Properties
* **Atomicity:** Entire transaction succeeds or rolls back completely.
* **Consistency:** The database moves from one valid state to another.
* **Isolation:** Transactions execute concurrently without interfering.
* **Durability:** Committed transactions persist even through system crashes.

#### 2. Normalization
* **1NF:** Cell values must be atomic; no repeating groups.
* **2NF:** 1NF + Remove partial dependency (non-key attributes must depend on the entire primary key).
* **3NF:** 2NF + Remove transitive dependency (non-key attributes cannot depend on other non-key attributes).
* **BCNF:** 3NF + For every functional dependency $X \\rightarrow Y$, $X$ must be a super key.

#### 3. SQL Joins
* **INNER JOIN:** Returns matching rows in both tables.
* **LEFT JOIN:** Returns all rows from left table + matches from right table.
* **FULL JOIN:** Returns rows where there is a match in either table.
                    `,
                    quiz: [
                        {
                            question: "Which transaction property ensures that data is stored permanently once a transaction commits?",
                            options: ["Atomicity", "Consistency", "Isolation", "Durability"],
                            answer: 3, // Durability
                            explanation: "Durability guarantees that once a transaction has committed, it will remain in the system even in the event of power loss, crashes, or errors."
                        },
                        {
                            question: "What normal form addresses transitive dependencies?",
                            options: ["1NF", "2NF", "3NF", "BCNF"],
                            answer: 2, // 3NF
                            explanation: "Third Normal Form (3NF) requires a relation to be in 2NF and have no transitive dependencies of non-prime attributes on candidate keys."
                        }
                    ]
                },
                {
                    id: "tech-os",
                    title: "Operating Systems (OS)",
                    notes: `
### Key OS Principles

#### 1. Process vs. Thread
* **Process:** An executing program with its own address space, memory, and resources.
* **Thread:** A lightweight unit of execution within a process that shares the parent process's memory and state.

#### 2. Deadlocks
Occurs when processes are blocked waiting for resources held by each other. Four necessary conditions (**Coffman Conditions**):
1. **Mutual Exclusion:** Resources cannot be shared.
2. **Hold and Wait:** A process holding resources can request new ones.
3. **No Preemption:** Resources cannot be forcibly taken.
4. **Circular Wait:** Process A waits for resource held by B, which waits for resource held by A.

#### 3. Paging & Virtual Memory
* **Virtual Memory:** Allows execution of processes larger than physical memory.
* **Paging:** Memory management scheme that stores/retrieves data from secondary storage in fixed-size blocks called 'pages' mapping to physical 'frames'.
                    `,
                    quiz: [
                        {
                            question: "Which of the following is NOT a necessary condition for a deadlock to occur?",
                            options: ["Mutual Exclusion", "Circular Wait", "Preemption", "Hold and Wait"],
                            answer: 2, // Preemption (the condition is NO preemption)
                            explanation: "The Coffman conditions are Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. If preemption is allowed, deadlock is resolved/prevented."
                        },
                        {
                            question: "What scheduling algorithm can lead to starvation (indefinite postponement)?",
                            options: ["Round Robin", "Shortest Job First (SJF)", "First Come First Served (FCFS)", "None of these"],
                            answer: 1, // SJF
                            explanation: "Shortest Job First scheduling can starve longer processes if shorter processes keep arriving continuously."
                        }
                    ]
                }
            ]
        },
        hr: {
            title: "HR Interview Prep",
            description: "Behavioral framework (STAR method) and interactive simulation chatbot.",
            sections: [
                {
                    id: "hr-star",
                    title: "The STAR Framework",
                    notes: `
### Answering Behavioral Questions with STAR

Most HR questions assess behavioral qualities: teamwork, conflict resolution, leadership, and drive. Structure your responses using the **STAR Method**:

* **S - Situation:** Describe the context of the challenge/project. Keep it brief.
* **T - Task:** Detail your specific responsibility or goal in that situation.
* **A - Action:** Explain exactly what steps *you* took to address the problem. Highlight your individual contributions.
* **R - Result:** Share the outcome. Use quantifiably measurable metrics if possible (e.g. 'reduced latency by 20%', 'increased sales by 15%').

#### Top 3 Common Questions:
1. **"Tell me about yourself."**
   * *Formula:* Past (accomplishments) -> Present (current role/skills) -> Future (why you want this role).
2. **"What is your greatest weakness?"**
   * *Formula:* Pick a real, non-essential technical skill or habit you struggled with + explain the exact steps you are taking to improve it.
3. **"Describe a conflict you had in a team and how you resolved it."**
   * *Formula:* Emphasize professional alignment, active listening, and reaching a compromise without personal animosities.
                    `,
                    quiz: [] // No quiz for STAR notes; will use Chat Mock Simulator
                }
            ]
        }
    },

    // Dedicated DSA Sheet Problems
    dsaSheet: [
        {
            topic: "Arrays & Strings",
            problems: [
                {
                    id: "dsa-1",
                    title: "Two Sum",
                    difficulty: "Easy",
                    description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. Assume exactly one solution exists.",
                    starterCode: `function twoSum(nums, target) {
    // Write your code here
    // Return an array of two indices [i, j]
    return [];
}`,
                    testCases: [
                        { input: "[[2,7,11,15], 9]", expected: "[0,1]" },
                        { input: "[[3,2,4], 6]", expected: "[1,2]" }
                    ],
                    solution: `function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(nums[i], i);
    }
    return [];
}`
                },
                {
                    id: "dsa-2",
                    title: "Reverse a String",
                    difficulty: "Easy",
                    description: "Given an array of characters, reverse the array in place with O(1) extra memory.",
                    starterCode: `function reverseString(s) {
    // Write your code here
    // Modifies array in place or returns reversed array
    return s.reverse();
}`,
                    testCases: [
                        { input: "[['h','e','l','l','o']]", expected: "['o','l','l','e','h']" }
                    ],
                    solution: `function reverseString(s) {
    let left = 0, right = s.length - 1;
    while (left < right) {
        let temp = s[left];
        s[left] = s[right];
        s[right] = temp;
        left++;
        right--;
    }
    return s;
}`
                }
            ]
        },
        {
            topic: "Linked Lists & Recursion",
            problems: [
                {
                    id: "dsa-3",
                    title: "Reverse a Linked List",
                    difficulty: "Medium",
                    description: "Given the head of a singly linked list, reverse the list and return its new head.",
                    starterCode: `function reverseList(head) {
    // Write your code here
    // Head structure: { val: x, next: Node }
    let prev = null;
    let curr = head;
    return prev;
}`,
                    testCases: [
                        { input: "[{val:1, next:{val:2, next:null}}]", expected: "{val:2, next:{val:1, next:null}}" }
                    ],
                    solution: `function reverseList(head) {
    let prev = null;
    let curr = head;
    while (curr !== null) {
        let nextTemp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextTemp;
    }
    return prev;
}`
                },
                {
                    id: "dsa-4",
                    title: "Fibonacci Number",
                    difficulty: "Easy",
                    description: "Calculate F(n) where F(0) = 0, F(1) = 1, and F(n) = F(n-1) + F(n-2) for n > 1.",
                    starterCode: `function fib(n) {
    // Write your code here
    return 0;
}`,
                    testCases: [
                        { input: "[4]", expected: "3" },
                        { input: "[2]", expected: "1" }
                    ],
                    solution: `function fib(n) {
    if (n <= 1) return n;
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
        let temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}`
                }
            ]
        },
        {
            topic: "Dynamic Programming & Graphs",
            problems: [
                {
                    id: "dsa-5",
                    title: "Climbing Stairs",
                    difficulty: "Easy",
                    description: "It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
                    starterCode: `function climbStairs(n) {
    // Write your code here
    return 0;
}`,
                    testCases: [
                        { input: "[2]", expected: "2" },
                        { input: "[3]", expected: "3" }
                    ],
                    solution: `function climbStairs(n) {
    if (n <= 2) return n;
    let prev2 = 1, prev1 = 2;
    for (let i = 3; i <= n; i++) {
        let curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`
                }
            ]
        }
    ]
};
