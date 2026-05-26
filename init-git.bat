@echo off
REM Initialize Git repository for Village Hospital Management System

cd /d "%~dp0"

echo Initializing Git repository...
git init

echo Setting Git configuration...
git config user.name "Hospital Developer"
git config user.email "dev@villagehospital.local"

echo Adding all files...
git add .

echo Creating initial commit...
git commit -m "Initial commit: Village Hospital Management System

- Hospital name changed to Village Hospital
- Patient credential database implemented
- Authentication system with role-based access
- Patient management features
- Doctor and admin dashboards
- Appointment scheduling
- Billing system
- Pharmacy management
- Analytics and reporting

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"

echo.
echo Git repository initialized successfully!
echo.
echo To view repository status: git status
echo To view commit log: git log
echo.
pause
