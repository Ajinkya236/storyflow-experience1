import featurePlatform from "@/assets/feature-platform.jpg";
import featureLive from "@/assets/feature-live.jpg";
import featureTraining from "@/assets/feature-training.jpg";
import featureMentoring from "@/assets/feature-mentoring.jpg";
import featureDaily from "@/assets/feature-daily.jpg";
import featureIntegration from "@/assets/feature-integration.jpg";
import featureWomenMentoring from "@/assets/feature-women-mentoring.jpg";
import featureCoursePlayer from "@/assets/feature-course-player.jpg";
import featureCompliance from "@/assets/feature-compliance.jpg";
import featureQuiz from "@/assets/feature-quiz.jpg";

export interface Feature {
  title: string;
  description: string;
  impact: string;
  audience: string;
  image: string;
  accentColor: "primary" | "accent" | "warm";
}

export const features: Feature[] = [
  {
    title: "New PeopleFirst LMS Platform Rollout",
    description:
      "Rolled out the new PeopleFirst LMS for Jio/JPL Business with delta feature completion, additional functionality, deep integrations, and seamless data migration from legacy systems.",
    impact:
      "Accessible to 80K+ employee population in Jio. MAU ~36k users — a transformative leap in enterprise learning adoption.",
    audience: "Jio L&D",
    image: featurePlatform,
    accentColor: "primary",
  },
  {
    title: "Live Training via Video Conferencing",
    description:
      "Live training sessions in Classroom Courses with Video Conferencing via JioMeet and any other External Meeting Application, with improved user-flow and additional meeting options. Validated Working Prototype with Surveys and confidence scores.",
    impact:
      "48K+ training sessions completed till now for 15K+ unique learners in Jio — proving that virtual classrooms can rival in-person training.",
    audience: "Employees",
    image: featureLive,
    accentColor: "accent",
  },
  {
    title: "Trainer Management & Reporting",
    description:
      "Comprehensive trainer tools for live sessions creation, management, and attendance/completion reporting — giving trainers full control over their programs.",
    impact:
      "Enabled 520+ Trainers for Jio Employee Training with real-time visibility into learner progress and outcomes.",
    audience: "Trainers & Administrators",
    image: featureTraining,
    accentColor: "warm",
  },
  {
    title: "On-the-Job Digital Assessments",
    description:
      "On the Job Training via Digital File Submissions (Video/PDF/IMG/Audio) for Skill Application Proof and Evaluator Assessment going beyond Video Based Assessment in the old system.",
    impact:
      "Old system: video-only submissions. New: multi-format evidence + evaluator assessment loop — closes the gap between learning and verified skill application.",
    audience: "Employees & Assessors",
    image: featureMentoring,
    accentColor: "primary",
  },
  {
    title: "JioBeatPlanner — Daily Microlearning",
    description:
      "Daily Byte-sized learning — API Driven, extensible to any other application, compared to scheduled run-driven data flow in old system. Bringing learning to the frontline.",
    impact:
      "Daily instructions communicated to frontline employee population; enabling daily microlearning at 30K+ scale.",
    audience: "Associate Employees",
    image: featureDaily,
    accentColor: "accent",
  },
  {
    title: "PeopleFirst LMS Integration",
    description:
      "Integrated LMS in PeopleFirst Application with a fully responsive view — giving employees single-access learning across Hydrocarbons, Retail, and Jio Business verticals.",
    impact:
      "Single access for Employee Population across Hydrocarbons, Retail, Jio Business Verticals via the PeopleFirst App.",
    audience: "Employees",
    image: featureIntegration,
    accentColor: "warm",
  },
  {
    title: "R-Mentor for Women Mentoring",
    description:
      "Enabled R-Mentor on Jio LMS for the Women Mentoring Campaign — creating accessible mentoring journeys that support women's development pipeline and leadership visibility at scale.",
    impact:
      "Mentoring journeys accessible via LMS; supports women's development pipeline and leadership visibility at scale.",
    audience: "Women Employees & Leaders",
    image: featureWomenMentoring,
    accentColor: "primary",
  },
  {
    title: "Modern Course Player UI/UX",
    description:
      "Improved Course Player UI/UX to a modern design supporting Interactive Quiz, OJT Questions, File Uploads, SCORM content, and MCQ — reducing friction in everyday learning.",
    impact:
      "Intuitive learning interface that reduces friction and improves course completion rates across the organization.",
    audience: "Employees",
    image: featureCoursePlayer,
    accentColor: "accent",
  },
  {
    title: "Video Compliance Threshold",
    description:
      "Watch at least n% of a video for it to be marked complete, so that employees meet the required compliance criteria — guaranteeing genuine content consumption.",
    impact:
      "Guarantees genuine content consumption before marking completion; creates audit-ready compliance evidence.",
    audience: "L&D & Employees",
    image: featureCompliance,
    accentColor: "warm",
  },
  {
    title: "Randomized MCQ Assessments",
    description:
      "Single & Multi-select Randomized MCQ Customized quiz activity — adding assessment flexibility to Admins through randomisation from pools of questions.",
    impact:
      "Adds assessment flexibility to Admins through randomisation from pools of questions, ensuring fair and diverse evaluations.",
    audience: "Employees & Admins",
    image: featureQuiz,
    accentColor: "primary",
  },
];
