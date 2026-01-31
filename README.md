# Singlish to Sinhala Translator – Playwright Automation Tests

BSc (Hons) in Information Technology  
Year 3 – Semester 1  
IT3040 – ITPM  
Assignment 1  
Pabasara E.G.N – IT23662100

---

## Project Overview

This Playwright automation project evaluates the **accuracy and UI behavior** of the Singlish-to-Sinhala transliteration system available at:

https://www.swifttranslator.com/

The scope of testing includes:
- Functional correctness of Singlish → Sinhala conversion
- User Interface behavior such as real-time output updates and empty input handling

The project **does not include** backend API testing, performance testing, or security testing, as per assignment instructions.

---

## Project Folder Structure

ITPM/
│
├─ .github/
├─ node_modules/
├─ playwright-report/
├─ test-results/
│
├─ tests/
│ ├─ example.spec.ts
│ └─ test.spec.js
│
├─ .gitignore
├─ package.json
├─ package-lock.json
├─ playwright.config.ts
├─ README.md
└─ TestCases.xlsx


---

## Prerequisites

Ensure the following are installed on your machine:

- Node.js (version 18 or later recommended)
- npm (comes with Node.js)
- Stable internet connection (tests run on a live website)

---

## Installation Instructions

1. Clone the GitHub repository:

```bash
git clone <https://github.com/NethumPabasara/IT.git>
cd ITPM
Install project dependencies:

npm install
Install Playwright browsers:

npx playwright install
Running the Tests
Run all tests:

npx playwright test
Run tests with browser UI visible:

npx playwright test --headed
Run tests using Chromium only:

npx playwright test --project=chromium --headed --workers=1
View the Playwright HTML report:

npx playwright show-report
Test Coverage Summary
Functional Test Cases
Positive Functional Tests (Pos_Fun)

Negative Functional Tests (Neg_Fun)

UI Test Cases
Pos_UI – Real-time Sinhala output updates when input changes

Neg_UI – No output when the input field is empty

Covered Testing Areas
Simple, compound, and complex sentence structures

Interrogative and imperative sentence forms

Positive and negative sentence patterns

Daily conversational language usage

Polite and informal phrasing

Slang and colloquial expressions

Mixed Singlish + English content

Numbers, dates, time, currency, and units

Formatting issues (extra spaces, long text)

Real-time UI behavior and input validation

Required Submission Files
Public GitHub repository containing:

Full Playwright project

All test scripts and configuration files

This README.md file

Completed Excel file:

TestCases.xlsx (filled using Appendix 2 template)

Author
Pabasara E.G.N.
IT23662100
BSc (Hons) in Information Technology
Year 3 – Semester 1
IT3040 – ITPM