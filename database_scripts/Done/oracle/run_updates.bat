@echo off

ECHO.
ECHO *****************************************************************************
ECHO *                                                                           *
ECHO * A value for the prompted values must be provided for the scripts to work! *
ECHO *                                                                           *
ECHO *****************************************************************************
ECHO.

REM Check to see if environment variables are defined first. If not, prompt for input
if (%ORACLE_DBNAME%) == () goto :promptdb
set dbname = %ORACLE_DBNAME%
goto :checklog

:promptdb
set /p dbname=Oracle Database name? 
if dbname == () goto :end

set /p uname=User Name:
set /p pwd=Password:

:start
ECHO.
ECHO Start SQL run

SQLPLUS -s %uname%/%pwd%@%dbname% @driver_script.sql
IF %ERRORLEVEL% NEQ 0 GOTO ERROR

goto success


:error
ECHO.
ECHO *****************************************************************************
ECHO *                                                                           *
ECHO * An Error has occured during the SQL update. Execution terminated.         *
ECHO *                                                                           *
ECHO *****************************************************************************
ECHO.
goto finish


:success
ECHO.
ECHO **********************************************
ECHO *                                            *
ECHO *  This update has completed without errors  *
ECHO *                                            *
ECHO **********************************************
ECHO. 
goto finish

:finish
ECHO.
set /p logname=Press Enter to close window

:end
