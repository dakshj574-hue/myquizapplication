# 🧩 Quiz Test Suite with HTML Report

## Setup Instructions
1. Make sure your Quiz Application is running using **Live Server**.
   Example URL: `http://127.0.0.1:5500/index.html`

2. Install dependencies:
   ```bash
   pip install selenium pytest pytest-html
   ```

3. To run the tests and generate an HTML report:
   ```bash
   pytest -v --html=report.html --self-contained-html
   ```

4. After tests complete, open **report.html** in your browser to view results.

📁 Folder structure:
```
test_suite/
  ├── conftest.py
  ├── test_homepage.py
  ├── test_quiz_flow.py
  ├── test_result_page.py
  ├── test_restart_download.py
```

✅ This suite automatically opens Chrome, interacts with your quiz, and generates a full report after every run.
