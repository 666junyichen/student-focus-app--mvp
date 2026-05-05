# Student Task Scheduler

_Started 2026-05-01 03:27 UTC_

---

## User

Give me a mobile app design, the agentic task scheduler for student that provides user with data aggreagation(checks canvas, email, edstem), create 5-30 minutes bite sized action items, and it gives you synced calendar view with pre-existing calendar like gcal to show pre-defined schedule and can help you fit between them. On the scheduled time it gives you reminder, and timer starts if responded. If the task is completed the user will receive certain token to "feed" or "give clothes" for the in-app character, to gamify. Character style changes with tasks you've completed, so your character is personalized for everyone. Create prototype for full application lifecycle, while it does not have to actually work in functionality.

## Assistant

I'll design a high-fidelity interactive prototype for this agentic student task scheduler. Let me start by asking a few key questions to nail the direction, then build.

_[tool: questions_v2]_

## User

Questions answered:
- app_name: Propose the name pls
- character_style: Explore a few options
- aesthetic: Calm & focused (Notion/Things vibe)
- screens_priority: Reward/character feeding moment, Calendar with smart-fit suggestions
- primary_user: All of the above
- data_sources: Canvas (LMS), Google Calendar
- task_breakdown_ui: A list of bite-sized cards
- reminder_style: All three as separate screens
- timer_feel: Character cheers you on
- gamification_depth: Medium: + tokens, streaks, levels
- variations: Different timer/focus screen layouts, Light vs dark mode
- device: iPhone (iOS frame)
- fidelity: Clickable hub w/ each screen reachable

## Assistant

Great answers. Let me plan and start building.

_[tool: update_todos]_

_[tool: copy_starter_component]_

_[tool: copy_starter_component]_

_[tool: copy_starter_component]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: snip]_

Now let me design and build the app. I'll call it **"Sprout"** — fitting for the calm, focused, character-growth concept.

Design system declaration:
- **Aesthetic**: Calm Things-like / Notion vibe. Off-white surfaces (#FAFAF7), warm charcoal text, soft sage accent, subtle warm cream for highlights.
- **Type**: SF (system) for UI, Fraunces alternative... actually using Inter + a warm serif "Newsreader" for character names/titles.
- **Character**: 3 styles to swap — Soft 3D blob / Pixel sprout / Flat geometric
- **Screens**: Onboarding (3 steps), Home/Today, Calendar smart-fit, Task breakdown, 3 reminder styles, Active timer (2 layouts), Reward/feed, Wardrobe, Insights

Let me build this as multiple component files.

_[tool: write_file]_

Now let me build the icons and character components:

_[tool: write_file]_

_[tool: snip]_

Now let me build all the screens:

_[tool: write_file]_

_[tool: snip]_

_[tool: write_file]_

_[tool: snip]_

_[tool: write_file]_

_[tool: snip]_

_[tool: done]_

_[tool: snip]_

_[tool: fork_verifier_agent]_

I built **Sprout** — a calm, Things-inspired student task scheduler with the full lifecycle laid out side-by-side.

**Sections:**
- **Lifecycle (8 screens)**: Onboarding → Today → AI Breakdown → Calendar → Timer → Reward → Sprout/Wardrobe → Stats
- **Reminder variations (3)**: full-screen takeover, push notification, lock-screen widget

**Tweaks** (toolbar toggle):
- Light/dark mode
- Character art style (3D Blob / Pixel / Flat)
- Timer layout (Radial / Minimal)

Each phone is a working clickable hub — focus any artboard and use the tab bar or in-screen buttons to navigate. The Today screen has a checkable task list that grows the sprout, the Calendar shows GCal events alongside dashed AI suggestions in a parallel column, and the reward flow celebrates → lets you spend tokens → dresses up the character.

## User

Verifier agent check completed

## Assistant

_[tool: str_replace_edit]_

_[tool: snip]_

_[tool: done]_

Fixed the timer crash — `state` is now destructured. The full prototype is ready.

