# Student Focus App MVP

Portfolio case study for **Sprout**, a student productivity MVP designed during a SUED / Design x Tech activity.

Sprout helps busy students stay focused by turning large study responsibilities into small scheduled actions, then rewarding completed focus sessions through a gentle character-growth system.

## Project Context

This was a 4-person group project from a SUED / Design x Tech activity. Our group selected **Topic 2**:

> Design a simple and effective tech solution that helps students stay focused and manage their study tasks efficiently.

The challenge focused on a student persona named Alex, who feels overwhelmed by multiple study tasks, procrastinates when work feels too large, and needs a calmer way to plan and complete study sessions.

## Problem

Students often have study work scattered across different sources, such as learning platforms, email, and calendars. Even when they know what they need to do, tasks can feel too large or vague, which makes it harder to start.

Sprout explores a simple MVP direction:

- collect study responsibilities from sources like Canvas, email, and Google Calendar
- break large tasks into 5-30 minute action items
- suggest where those action items can fit into the student's existing schedule
- send low-stress reminders when it is time to begin
- reward completed focus sessions with tokens for an in-app character

## Design Process

### Persona

Our target user is **Alex**, a busy student balancing lectures, assignments, study sessions, and personal commitments. Alex wants to be productive but often feels overloaded when tasks are not clearly broken down.

Alex needs:

- a simple task view that shows one manageable action at a time
- study tasks broken into smaller steps
- reminders that feel supportive rather than stressful
- a visible sense of progress
- lightweight motivation to return to the app

### User Flow

The MVP flow follows a full student task lifecycle:

1. Open the app and review today's study plan.
2. See tasks imported or suggested from academic sources.
3. Break a large task into smaller focus sessions.
4. Fit sessions into open calendar slots.
5. Receive a reminder when a scheduled session starts.
6. Start a focus timer.
7. Complete the task and earn tokens.
8. Use tokens to feed or customize the Sprout character.
9. Review study progress and streaks.

## MVP Features

- **Today view**: a calm daily task list with course labels, time estimates, and progress.
- **AI task breakdown**: turns a larger study guide or assignment into short study sessions.
- **Calendar smart-fit view**: shows existing calendar events alongside suggested study blocks.
- **Reminder states**: explores full-screen reminder, push notification, and lock-screen widget patterns.
- **Focus timer**: supports an active study session with a character encouragement moment.
- **Reward loop**: completed work gives tokens that can be spent on feeding or dressing the character.
- **Progress insights**: summarizes focus time, streaks, completed tasks, and course-level study effort.
- **Design tweaks**: includes light/dark mode, character style options, and alternate timer layouts.

## Final MVP

The final prototype is implemented as a React + Vite app in [`sprout/`](./sprout).

There is also an exported design handoff prototype in [`project/`](./project), plus the original design conversation in [`chats/chat1.md`](./chats/chat1.md).

### Run Locally

```bash
cd sprout
npm install
npm run dev
```

### Build

```bash
cd sprout
npm run build
```

## My Contribution

This MVP was created collaboratively by a 4-person team. My contribution included participating in the Topic 2 direction, shaping the student productivity concept, contributing to the persona and user-flow thinking, and helping package the final MVP into a portfolio-ready case study.

For this personal repository, I preserved the project code and organized the documentation to explain the design context, process, core product decisions, and final outcome.

## Tech Stack

- React
- Vite
- CSS
- Interactive mobile prototype screens

## Repository Structure

```text
.
├── README.md              # Portfolio case study
├── chats/                 # Design conversation transcript
├── project/               # Exported design handoff prototype
├── sprout/                # React + Vite MVP implementation
└── sprout.zip             # Archived copy of the implementation
```

## Notes

This is a portfolio adaptation of a group activity project. The app is a prototype MVP and does not connect to live Canvas, email, or calendar APIs yet. The goal is to communicate the product concept, UX flow, and interactive MVP experience.
