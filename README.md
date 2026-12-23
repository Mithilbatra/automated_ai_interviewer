# AUTOMATED AI INTERVIEWER

## Description
This is an advanced and interactive AI-powered mock interview platform designed to help job seekers practice and improve their interview skills. Built with Next.js, Tailwind CSS, and Gemini Api,PostgreSQL, Drizzle ORM, it provides users with a good interview experience to enhance their chances of landing their dream job.

## Features
AI-driven Interview: interview questions and feedback powered by AI.
Personalized Interview Experiences: Tailor interview sessions based on job roles and industries.
User Experience Level Questions: Questions are adjusted based on the user's experience level, ensuring relevance and appropriate difficulty.
Detailed Feedback and Insights: Receive detailed feedback on your performance, including strengths, areas for improvement, and actionable tips.
Question Bank: Access a wide range of interview questions across different domains and difficulty levels.
Overall Grade: Receive an overall grade for each interview session, providing a quick assessment of your performance.
Recent Interviews: Easily access and review your recent interview sessions directly from the home page.

## Getting Started
To run the AI-Powered Mock Interview Platform locally:

1. Clone this repository and install dependencies:

    git clone https://github.com/Mithilbatra/automated_ai_interviewer.git
    cd automated_ai_interviewer
    npm install

2. Copy `.env.example` to `.env.local` and fill in the values:

    | Variable | What it is |
    |---|---|
    | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | keys from a [Clerk](https://dashboard.clerk.com) application (sign-in) |
    | `GEMINI_API_KEY` | a Google Gemini API key ([Google AI Studio](https://aistudio.google.com/app/apikey)) |
    | `DRIZZLE_DB_URL` | a PostgreSQL connection string (e.g. [Neon](https://neon.tech)) |
    | `NEXT_PUBLIC_INFORMATION`, `NEXT_PUBLIC_QUESTION_NOTE` | optional helper text shown on the interview screens |

3. Create the database tables: `npm run db:push`

4. Start the dev server: `npm run dev`, then open http://localhost:3000. Starting an interview requires signing in through Clerk.

To run it in Docker instead: `docker compose up --build` (it reads the same `.env.local`).

Run the tests with `npm test`.

> **Security note:** never give the database URL or the Gemini key a `NEXT_PUBLIC_` prefix. Next.js copies every `NEXT_PUBLIC_` value into the JavaScript it sends to visitors. These two are only read on the server, in `app/actions.js`.

## 📷 Preview

<img width="1004" height="433" alt="image" src="https://github.com/user-attachments/assets/41096d67-0632-4e8e-9f54-6d4015a7d591" />

<img width="1004" height="454" alt="image" src="https://github.com/user-attachments/assets/03391915-b4ff-4c1a-a2cd-e6c27cca6671" />

<img width="913" height="451" alt="image" src="https://github.com/user-attachments/assets/dab58835-bad1-4877-b30b-90ed3a0b60a7" />

<img width="1004" height="460" alt="image" src="https://github.com/user-attachments/assets/5255ff73-84da-4ddc-aefb-f0f2d60c8253" />

<img width="1004" height="331" alt="image" src="https://github.com/user-attachments/assets/4dc4351d-b007-458b-b849-1d9d38beba26" />


## Technologies Used
1. Next.js: A React framework for building server-side rendered and static web applications.
2. Gemini API: Provides an interface for accessing the AI interview functionalities.
3. PostgreSQL: A powerful, open-source object-relational database system.
4. Neon Serverless: A serverless deployment for PostgreSQL, offering scalability and ease of use.
5. Drizzle ORM: An ORM that makes database interactions simpler and more intuitive.
6. Clerk: Authentication and user sign-in.

## Usage
To use the AI-Powered Mock Interview Platform, follow these guidelines:

1. Create an Account: Sign up to start your mock interview sessions.
2. Choose Interview Type: Select the type of interview (e.g., technical, behavioral) and job role
3. Start Interview: Begin your mock interview and respond to the AI-generated questions.
4. Receive Feedback: After completing the interview, get detailed feedback and insights to improve.
5. Review Recent Interviews: Access your most recent interviews directly from the home page for quick review and continued improvement.

## Credits
This project was originally created by **Omprakash Tiwari** and published at
[omprakash-tiwari/automated_ai_interviewer](https://github.com/omprakash-tiwari/automated_ai_interviewer) (July 2025).
This repository is a copy of that codebase maintained by Mithil Batra.

## Feedback
If you have any feedback, please reach me at mithil.batra05@gmail.com
