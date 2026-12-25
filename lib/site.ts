/**
 * Everything that changes from one client to the next lives in this file.
 * For a new institute, edit this and the colours in app/globals.css.
 */
export const site = {
  name: "Northstar Learning Studio",
  shortName: "Northstar",
  description:
    "Small-batch coaching for Classes 6 to 12 in mathematics, science and English.",

  /** While true: shows the demo notice and asks search engines not to index the site. */
  isDemo: true,

  email: "hello@example.com",
  /** Country code + number, digits only, e.g. "9198XXXXXXXX". Leave empty to hide WhatsApp. */
  whatsapp: "",
  address: "College Street, Kolkata, West Bengal",
  hours: "Monday to Saturday, 3 pm to 8:30 pm",
};

export const grades = [
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
] as const;

export const subjects = [
  "Mathematics",
  "Science",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
] as const;

export type Course = {
  id: string;
  name: string;
  classes: string;
  /** Used to prefill the enquiry form. */
  grade: (typeof grades)[number];
  subject: (typeof subjects)[number];
  days: string;
  time: string;
  covers: string;
};

export const courses: Course[] = [
  { id: "maths-foundation", name: "Mathematics Foundation", classes: "Classes 6 to 8", grade: "Class 6", subject: "Mathematics", days: "Mon, Wed", time: "4:00 to 5:15 pm", covers: "Fractions, ratio, early algebra and geometry, with written practice in every session." },
  { id: "science-foundation", name: "Science Foundation", classes: "Classes 6 to 8", grade: "Class 6", subject: "Science", days: "Tue, Thu", time: "4:00 to 5:15 pm", covers: "Physics, chemistry and biology taught as one subject, starting from everyday observations." },
  { id: "english", name: "English Language", classes: "Classes 6 to 10", grade: "Class 8", subject: "English", days: "Sat", time: "3:30 to 5:00 pm", covers: "Comprehension, grammar in use, and one piece of marked writing each week." },
  { id: "maths-9-10", name: "Mathematics", classes: "Classes 9 and 10", grade: "Class 10", subject: "Mathematics", days: "Mon, Wed, Fri", time: "5:30 to 7:00 pm", covers: "The full board syllabus, chapter tests, and past papers in the final term." },
  { id: "science-9-10", name: "Science", classes: "Classes 9 and 10", grade: "Class 10", subject: "Science", days: "Tue, Thu", time: "5:30 to 7:00 pm", covers: "Theory, numericals and diagrams, with practical-exam preparation." },
  { id: "physics", name: "Physics", classes: "Classes 11 and 12", grade: "Class 11", subject: "Physics", days: "Mon, Thu", time: "7:00 to 8:30 pm", covers: "Mechanics, electricity, optics and modern physics, worked problem by problem." },
  { id: "chemistry", name: "Chemistry", classes: "Classes 11 and 12", grade: "Class 11", subject: "Chemistry", days: "Tue, Fri", time: "7:00 to 8:30 pm", covers: "Physical, organic and inorganic chemistry, with regular reaction drills." },
  { id: "maths-11-12", name: "Higher Mathematics", classes: "Classes 11 and 12", grade: "Class 11", subject: "Mathematics", days: "Wed, Sat", time: "6:30 to 8:00 pm", covers: "Calculus, algebra, vectors and probability for board exams." },
  { id: "biology", name: "Biology", classes: "Classes 11 and 12", grade: "Class 11", subject: "Biology", days: "Sat", time: "5:00 to 6:30 pm", covers: "Botany and zoology, with emphasis on diagrams and precise written answers." },
];

export const faculty = [
  { name: "Ananya Sen", teaches: "Mathematics, Classes 9 to 12", approach: "Students explain each step aloud before writing it down. She finds the gap in a student's reasoning there, long before the test does." },
  { name: "Rohan Mukherjee", teaches: "Physics and Science", approach: "Starts every chapter with a question students can argue about, then brings in the formula once they need it." },
  { name: "Farah Ali", teaches: "Chemistry and Biology", approach: "Short recall quizzes open every class, so revision happens all year and not only in the last month." },
  { name: "Joseph Biswas", teaches: "English and Foundation classes", approach: "Marks one piece of writing per student each week and talks through the corrections in person." },
];
