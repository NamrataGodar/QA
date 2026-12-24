# Playwright Automation Testing

This is my automation testing project where I have used Playwright with JavaScript to test a Contact List web application.

The main purpose of this project is to practice automation testing and learn how to test different features of a web application.

## Tools and Technologies

- JavaScript
- Playwright
- Node.js
- Git and GitHub
- GitHub Actions

## Project Structure

```text
QA/
│
├── .github/
│   └── workflows/
│
├── fixtures/
│   ├── contactFixture.json
│   └── loginFixture.json
│
├── pageObject/
│   ├── contact.po.js
│   └── login.po.js
│
├── tests/
│   ├── contact.spec.js
│   ├── example.spec.js
│   └── testLogin.spec.js
│
├── utils/
│   └── helper.spec.js
│
├── playwright.config.js
├── package.json
└── README.md
```

## Test Cases

I have automated the following test cases:
**Login Testing**
- Login with valid username and password.
- Login with invalid username and valid password.
- Login with valid username and invalid password.
- Login with invalid username and invalid password.
- Login with empty username and valid password.

**Contact Testing**
- Add a new contact.
- Edit contact details.
- Delete a contact.

## What I Have Used

- **Page Object Model:** To keep page locators and actions separate from test files.
- **Fixtures:** To store login and contact test data in JSON files.
- **Helper Functions:** To reuse functions for API operations.
- **Cross-Browser Testing:** To run tests in Chromium, Firefox and WebKit.
- **GitHub Actions:** To run tests automatically through GitHub.

## How to Run the Project

First, clone this repository:

```bash
git clone https://github.com/NamrataGodar/Playwright-Automation-Testing.git
```

Go to the project folder:

```bash
cd Playwright-Automation-Testing
```

Install the required packages:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Run all tests:

```bash
npx playwright test
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
```

```bash
npx playwright test --project=firefox
```


To view the test report:

```bash
npx playwright show-report
```

## About Me

Hi, I'm Namrata. I'm currently learning software testing and automation using Playwright. This project is part of my learning journey, where I'm getting practical experience with writing test cases and working with different testing concepts.

**GitHub:** https://github.com/NamrataGodar
