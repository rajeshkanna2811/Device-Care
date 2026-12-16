
# RAXEN DeviceCare

**Understand. Troubleshoot. Maintain.**

RAXEN DeviceCare is a responsive web application designed to help PC and laptop users understand common computer problems, explore troubleshooting solutions, maintain their devices and monitor battery health.

## About the Project

RAXEN DeviceCare provides beginner-friendly information and useful tools to help users take better care of their computers.

The application combines maintenance guides, troubleshooting information, battery health analysis and technology knowledge in one platform.

## Features

### 1. Common Problems
- Explore common PC and laptop problems.
- Search for hardware and software issues.
- Filter problems by category.
- Find possible causes and solutions.

### 2. Maintenance Guides
- Battery maintenance.
- Keyboard cleaning.
- Storage maintenance.
- System updates.

### 3. Solutions
- Step-by-step troubleshooting instructions.
- Practical solutions for common computer issues.
- Beginner-friendly guidance.

### 4. Battery Health
- Generate and upload a Windows battery report.
- Extract design capacity and full charge capacity.
- Calculate estimated battery health and battery wear.
- Display battery condition.

### 5. Tech Knowledge
- Search technology-related topics.
- Retrieve article information using the Wikipedia API.
- Display article summaries and external references.

### 6. Favourites
- Save useful maintenance and troubleshooting guides.
- Remove saved guides.
- Store favourites using browser localStorage.

### 7. Contact
- Contact form with JavaScript validation.
- Name, email, subject and message validation.
- User-friendly error messages.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Functionality and validation |
| LocalStorage | Saving favourite guides |
| Fetch API | External API integration |
| Wikipedia REST API | Technology knowledge search |
| Windows Battery Report | Battery capacity information |

## Project Structure

```text
RAXEN/
│
├── index.html
│
├── pages/
│   ├── problems.html
│   ├── maintenance.html
│   ├── solutions.html
│   ├── battery.html
│   ├── favourites.html
│   ├── knowledge.html
│   └── contact.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── app.js
│   ├── api.js
│   ├── storage.js
│   ├── validation.js
│   ├── battery.js
│   ├── problems.js
│   └── favourites.js
│
├── images/
│
├── docs/
│   ├── wireframe-desktop.png
│   ├── wireframe-mobile.png
│   └── requirements.md
│
├── README.md
├── TODO.md
└── .gitignore
```

## Installation and Setup

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project folder in Visual Studio Code.

3. Install the Live Server extension.

4. Open `index.html`.

5. Right-click and select **Open with Live Server**.

6. Explore the website in your browser.

## Battery Health Calculation

RAXEN estimates battery health using the following formula:

Battery Health (%) = (Full Charge Capacity / Design Capacity) × 100

Battery Wear (%) = 100 - Battery Health (%)

The Windows battery report is processed locally in the browser.

The result is an estimate based on the uploaded report, not a direct hardware diagnostic.

## API Integration

RAXEN uses the Wikipedia API to retrieve technology-related article information.

The JavaScript Fetch API sends requests, processes JSON responses and dynamically displays search results.

## Browser Compatibility

Designed for modern browsers, including:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Brave

## Future Improvements

- Expand the troubleshooting knowledge base.
- Improve the user interface and accessibility.
- Add more device maintenance guides.
- Improve API error handling.
- Add backend support for contact form submissions.

## Project Information

**Project Name:** RAXEN DeviceCare

**Category:** Web Development

**Project Type:** Frontend Web Application

**Developed Using:** HTML, CSS and JavaScript

---

**RAXEN DeviceCare**

Understand. Troubleshoot. Maintain.
