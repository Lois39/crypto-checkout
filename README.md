Crypto Checkout Widget – Frontend Assessment

Project Overview
This project implements a simple, embedded crypto checkout widget using Next.js and TypeScript, based closely on the provided Figma designs.
The focus is on UI accuracy, responsive design, form state management, and interaction quality, rather than backend integration.

Screens Implemented

Payment Setup

Amount input & “You receive” calculation

“Pay from” / “Pay to” dropdown selectors

Primary CTA button with disabled/loading states

Dropdown states handled as interactive UI (collapsed/expanded)

Recipient Details

Collects recipient email and phone number

Form validation for required fields

Button enables only when inputs are valid

Note: Although the Figma includes multiple frames for the payment setup step, these were treated as a single screen with interactive states, reflecting realistic checkout behavior.

Technical Stack

Next.js (App Router)

TypeScript

TailwindCSS for styling

React state & controlled forms

Mock data for payment rates and summaries

Design & Implementation Notes

Responsive: Mobile-first design, scales gracefully to desktop

Components: Reusable and clean (InputField, SelectField, PrimaryButton, etc.)

Interaction States: Disabled, loading, and error states for buttons/inputs

Accessibility: Semantic HTML, proper labels, focus states

Assumptions & Trade-offs

No real crypto transactions or backend integration; all data is mocked

Basic validation implemented, prioritizing speed and clarity over exhaustive checks

Dropdown for “Pay from” / “Pay to” handled with simple state instead of complex abstractions

Success screen and other optional screens omitted to focus on quality over quantity

Setup Instructions

Clone the repository:

git clone <repo-url>


Install dependencies:

npm install


Run the development server:

npm run dev


Visit http://localhost:3000 to view the widget

live link :
