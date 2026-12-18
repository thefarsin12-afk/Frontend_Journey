const assessments = [
  {
    id: 1,
    title: "JavaScript Fundamentals Quiz",
    category: "JavaScript",
    difficulty: "Easy",
    question_count: 20,
    total_mark: 40,
    duration_mins: 30,
    stats: { attempts: 420, avg_score: 31.5 }
  },
  {
    id: 2,
    title: "Array Methods & Higher-Order Functions",
    category: "JavaScript",
    difficulty: "Medium",
    question_count: 15,
    total_mark: 75,
    duration_mins: 45,
    stats: { attempts: 310, avg_score: 52.0 }
  },
  {
    id: 3,
    title: "Async JS, Promises & Event Loop",
    category: "JavaScript",
    difficulty: "Hard",
    question_count: 10,
    total_mark: 100,
    duration_mins: 60,
    stats: { attempts: 185, avg_score: 58.4 }
  },
  {
    id: 4,
    title: "Python Basics & Data Types",
    category: "Python",
    difficulty: "Easy",
    question_count: 25,
    total_mark: 50,
    duration_mins: 35,
    stats: { attempts: 510, avg_score: 41.2 }
  },
  {
    id: 5,
    title: "Python OOP & Decorators",
    category: "Python",
    difficulty: "Hard",
    question_count: 12,
    total_mark: 120,
    duration_mins: 60,
    stats: { attempts: 140, avg_score: 68.0 }
  },
  {
    id: 6,
    title: "SQL Joins & Subqueries",
    category: "Database",
    difficulty: "Medium",
    question_count: 18,
    total_mark: 90,
    duration_mins: 50,
    stats: { attempts: 275, avg_score: 61.5 }
  },
  {
    id: 7,
    title: "Database Indexing & Normalization",
    category: "Database",
    difficulty: "Hard",
    question_count: 10,
    total_mark: 100,
    duration_mins: 45,
    stats: { attempts: 115, avg_score: 54.0 }
  },
  {
    id: 8,
    title: "HTML5 & Semantic Markup",
    category: "Web Dev",
    difficulty: "Easy",
    question_count: 15,
    total_mark: 30,
    duration_mins: 20,
    stats: { attempts: 600, avg_score: 26.8 }
  },
  {
    id: 9,
    title: "CSS Flexbox & Grid Layout",
    category: "Web Dev",
    difficulty: "Medium",
    question_count: 20,
    total_mark: 60,
    duration_mins: 40,
    stats: { attempts: 390, avg_score: 44.0 }
  },
  {
    id: 10,
    title: "React Hooks & State Management",
    category: "Web Dev",
    difficulty: "Hard",
    question_count: 14,
    total_mark: 140,
    duration_mins: 75,
    stats: { attempts: 230, avg_score: 82.5 }
  },
  {
    id: 11,
    title: "Pandas Data Cleaning Challenge",
    category: "Python",
    difficulty: "Medium",
    question_count: 10,
    total_mark: 80,
    duration_mins: 50,
    stats: { attempts: 195, avg_score: 55.2 }
  },
  {
    id: 12,
    title: "MongoDB Aggregation Pipeline",
    category: "Database",
    difficulty: "Hard",
    question_count: 8,
    total_mark: 80,
    duration_mins: 45,
    stats: { attempts: 95, avg_score: 42.0 }
  }
];
// q1: Most attempted and least attempted assessment
var mostAttempted = assessments.reduce((o1,o2)=>o1.stats.attempts>o2.stats.attempts?o1:o2)
// console.log(mostAttempted);

var leastAttempted = assessments.reduce((o1,o2)=>o1.stats.attempts<o2.stats.attempts?o1:o2)
// console.log(leastAttempted);

// q2: Assessments with total_mark greater than 75 — return an array of [title, total_mark]
var greaterThaan = assessments.filter(o=>o.total_mark>75).map(o=>[o.title,o.total_mark])
// console.log(greaterThaan);

// q3: All titles of assessments in the "JavaScript" category
var Jsassessment = assessments.filter(o=>o.category=="JavaScript").map(o=>o.title)
// console.log(Jsassessment);

// q4: Total sum of total_mark across all assessments
var tottalSummark = assessments.map(o=>o.total_mark).reduce((m1,m2)=>m1+m2)
// console.log(tottalSummark);

// q5: Sort assessments with respect to duration_mins in ascending order
assessments.sort((o1,o2)=>o1.duration_mins-o2.duration_mins)
// console.log(assessments);

// q6: Sort assessments with respect to stats.avg_score in descending order
assessments.sort((o1,o2)=>o2.stats.avg_score-o1.stats.avg_score)
// console.log(assessments);

// q7: Assessments with question_count greater than or equal to 15 and difficulty equal to "Medium"
var questionwWithdifficulty = assessments.filter(o=>o.question_count>=15 && o.difficulty=="Medium")
// console.log((questionwWithdifficulty));

// q8: Assessments where stats.avg_score is less than 60% of total_mark


// q9: Category summary — total number of assessments and total attempts per category
// var assessmentAttempt = {}

for(let c of assessments){

    let category = c.category

    let attempts = c.stats.attempts

    if (category in assessmentAttempt){


        assessmentAttempt[category].total_attempts +=attempts
        assessmentAttempt[category].total_assessment++
    }

    else{
        
        assessmentAttempt[category]={
            
              total_assessment : 1,
              total_attempts : attempts

        }
    }
}
// console.log(assessmentAttempt);

// q10: Sort assessments by marks per question in descending order
 assessments.sort((o1,o2)=>o2.duration_mins-o1.duration_mins)
// console.log(assessments);
