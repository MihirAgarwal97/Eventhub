@echo off
echo ========================================
echo   EventHub - Complete Database Reset
echo ========================================
echo.
echo This will DELETE and RECREATE the database!
echo.
pause

echo.
echo [1/3] Dropping old database...
"C:\xampp\mysql\bin\mysql.exe" -u root -e "DROP DATABASE IF EXISTS eventhub;"
if %errorlevel% neq 0 (
    echo ERROR: Could not drop database
    pause
    exit /b 1
)
echo SUCCESS: Old database dropped

echo.
echo [2/3] Creating new database...
"C:\xampp\mysql\bin\mysql.exe" -u root -e "CREATE DATABASE eventhub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
if %errorlevel% neq 0 (
    echo ERROR: Could not create database
    pause
    exit /b 1
)
echo SUCCESS: New database created

echo.
echo [3/3] Importing schema...
"C:\xampp\mysql\bin\mysql.exe" -u root eventhub < "c:\xampp\htdocs\eventhub\database.sql"
if %errorlevel% neq 0 (
    echo ERROR: Could not import schema
    pause
    exit /b 1
)
echo SUCCESS: Schema imported

echo.
echo ========================================
echo   DATABASE RESET COMPLETE!
echo ========================================
echo.
echo Now open: http://localhost/eventhub/
echo.
pause
