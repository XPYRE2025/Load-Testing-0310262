# Activity 2: Automating Load Tests in a CI/CD Pipeline

## Student Project Overview
This project demonstrates automated performance testing of a Flask API using k6, integrated into a GitHub Actions CI/CD workflow.

The pipeline automatically:
1. Pulls the latest code.
2. Starts the Flask application.
3. Runs the k6 load test script.
4. Generates and uploads performance reports.
5. Fails when performance thresholds are not met.

## Project Structure
- app.py - Flask API with multiple endpoints for test traffic.
- load_test.js - k6 load test script with scenarios, checks, and thresholds.
- requirements.txt - Python dependencies.
- .github/workflows/load-test.yml - CI/CD workflow for automated load testing.

## Technologies Used
- Python 3.12
- Flask
- k6
- GitHub Actions

## 1. Web Application / API Endpoint
The API is implemented in app.py and exposes:
- / - welcome endpoint
- /health - health check endpoint
- /api/data - sample data endpoint
- /api/compute - lightweight compute endpoint

Local run command:

```powershell
python app.py
```

Default base URL:

```text
http://localhost:5000
```

## 2. Load Test Script (k6)
The k6 script is implemented in load_test.js.

Key features:
- Multi-stage traffic pattern (ramp-up, steady load, ramp-down)
- Endpoint checks for status code and response validity
- Custom summary outputs:
	- k6-report.html
	- k6-summary.json

Local run command:

```powershell
k6 run --env BASE_URL=http://localhost:5000 load_test.js
```

Windows note (if `k6` is not recognized):

```powershell
winget install --id GrafanaLabs.k6 -e --accept-package-agreements --accept-source-agreements
```

If k6 is installed but still not recognized in the current PowerShell session, reload PATH or open a new terminal:

```powershell
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
k6 version
```

## 3. CI/CD Pipeline (GitHub Actions)
Workflow file: .github/workflows/load-test.yml

Trigger conditions:
- push on any branch
- pull_request on any branch
- manual run via workflow_dispatch

Pipeline sequence:
1. Checkout repository (latest code).
2. Set up Python.
3. Install dependencies from requirements.txt.
4. Start Flask app in background.
5. Wait until /health is available.
6. Install k6.
7. Run load test script.
8. Upload performance artifacts.
9. Stop Flask app.

## 4. Performance Report Generation
The pipeline uploads the following artifacts:
- k6-report.html
- k6-summary.json
- k6-raw.json

Artifact name in GitHub Actions:

```text
k6-performance-report
```

## 5. Performance Threshold
Thresholds are set in load_test.js:
- http_req_duration: p(95) < 500ms
- http_req_failed: rate < 0.01

These enforce response-time and error-rate quality gates.

## 6. Automatic Pipeline Failure on Threshold Breach
When a threshold is exceeded, k6 exits with a non-zero status code.
This causes the GitHub Actions step, and therefore the workflow, to fail.

Result:
- Threshold passed -> workflow succeeds.
- Threshold failed -> workflow fails.

## 7. How to Trigger the Pipeline
After updating code:

```powershell
git add .
git commit -m "Activity 2: automated load testing CI/CD"
git push origin <branch-name>
```

Then open the Actions tab in your GitHub repository to verify the run.

## Submission Checklist (Ready-to-Submit)
- Source code committed and pushed.
- GitHub Actions workflow run is visible.
- Workflow logs show app start and k6 execution.
- Artifact k6-performance-report is generated.
- Evidence screenshots collected:
	- Actions workflow success/failure screen
	- k6 step output (threshold result)
	- uploaded artifacts list

## Expected Outcome
This project fulfills all required instructions for Activity 2 by implementing end-to-end load test automation in a CI/CD pipeline with enforceable performance thresholds.ASDASASASDASDASD