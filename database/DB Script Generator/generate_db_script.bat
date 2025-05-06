@echo off
REM Database Script Generator Helper
REM Usage: generate_db_script.bat [oracle|sqlserver|both] ["ISSUE-NUMBER"] ["DESCRIPTION"] ["VERSION"] ["AUTHOR"] ["OPERATION"] ["LETTER"]

setlocal EnableDelayedExpansion

set SCRIPT_TYPE=%~1
set ISSUE=%~2
set DESCRIPTION=%~3
set VERSION=%~4
set AUTHOR=%~5
set OPERATION=%~6
set LETTER=%~7

REM Set defaults if not provided
if "%SCRIPT_TYPE%"=="" set SCRIPT_TYPE=both
if "%VERSION%"=="" set VERSION=10.19.x
if "%AUTHOR%"=="" set AUTHOR=TIP Technologies
if "%LETTER%"=="" set LETTER=a

REM Check for special commands
if /i "%SCRIPT_TYPE%"=="--list-operations" (
    python db_script_generator.py --list-operations
    goto :end
)

REM Set up the command
set CMD=python db_script_generator.py --type %SCRIPT_TYPE% --letter "%LETTER%"

REM Add optional parameters if provided
if not "%ISSUE%"=="" (
    set CMD=!CMD! --issue "%ISSUE%"
)

if not "%DESCRIPTION%"=="" (
    set CMD=!CMD! --description "%DESCRIPTION%"
)

if not "%VERSION%"=="" (
    set CMD=!CMD! --version "%VERSION%"
)

if not "%AUTHOR%"=="" (
    set CMD=!CMD! --author "%AUTHOR%"
)

if not "%OPERATION%"=="" (
    set CMD=!CMD! --operation %OPERATION%
)

REM Run the script
%CMD%
goto :end

:usage
echo.
echo Usage: generate_db_script.bat [oracle^|sqlserver^|both] ["ISSUE-NUMBER"] ["DESCRIPTION"] ["VERSION"] ["AUTHOR"] ["OPERATION"] ["LETTER"]
echo.
echo Special Commands:
echo   generate_db_script.bat --list-operations
echo.
echo Examples:
echo   generate_db_script.bat both "TQ-1234" "Add new column to customer table"
echo   generate_db_script.bat oracle "TQ-2345" "Fix index performance" "10.19.x" "John Doe"
echo   generate_db_script.bat both "TQ-3456" "Add audit column" "10.19.x" "Jane Smith" "add_column" "b"
echo.

:end