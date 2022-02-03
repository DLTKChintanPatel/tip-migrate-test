@echo off

REM Execution of this SqlServer scripts will be something like:
REM 
REM osql -E -S<myserver> -d<dbname> -i run_updates.sql -o<outputfile.log> -r 1
REM 
REM   -E = Trusted Connection
REM   -e = Echo's input
REM   -r = Redirect all output
REM
REM where <myserver> is your servername:
REM  ie. testserv-6\tipqa
REM
REM where <dbname> is your database:
REM  ie. v63_dev
REM
REM where <outputfile.log> is the name of the log file
REM  ie. update_mssql.log

:promptauth
echo ***CHOOSE AUTHENTICATION TYPE***
ECHO 1. Windows Authentication (default)
ECHO 2. Prompt for SQL Server username and password
set /p CHOICE=Please choose a menu option:
if not '%choice%'=='' set choice=%choice:~0,1%
if '%choice%'=='1' goto setwindowsauth
if '%choice%'=='2' goto promptuser
ECHO "%choice%" is not valid please try again
ECHO.
goto promptauth


:promptuser
set /p username=SQL Admin User Name? 
if username == () goto :end

:promptpassword
set /p password=SQL Admin Password? 
if password == () goto :end

set authentication_string=-U%username% -P%password%
goto :setlog

:setwindowsauth
set authentication_string=-E
goto :setlog

:setlog
set /p logname=Output log filename? 
if logname == () goto :end

ECHO.
ECHO *************************************************************
ECHO *                                                           *
ECHO * Assigned values must be provided for the scripts to work! *
ECHO *                                                           *
ECHO *************************************************************
ECHO.
REM *** DO NOT REMOVE the following line !! **
REM add_sets_here

set authentication_string=-U%username% -P%password%
echo osql %authentication_string% -S%servername% -d%dbname% -e -i examplescript.SQL -b -r 1 > %logname%

:start
ECHO.
ECHO Start SQL run

REM osql %authentication_string% -S%servername% -d%dbname% -e -i setdbrev.sql  -r 1 > %logname%

REM OSQL command line parameters:
REM  -E Uses a trusted connection instead of requesting a password.
REM  -S Specifies the instance of Microsoft® SQL Server™ 2000 to connect to. 
REM  -d Issues a USE db_name statement when osql is started.
REM  -e Echoes input.
REM  -i Identifies the file that contains a batch of SQL statements or stored procedures.  
REM  -b Specifies that osql exits and returns a DOS ERRORLEVEL value when an error occurs.
REM  -r Redirects message output to the screen (stderr). (1 = all message output including "print")

REM osql %authentication_string% -S%servername% -d%dbname% -e -i update_prep.sql -b -r 1 > %logname%
REM IF %ERRORLEVEL% NEQ 0 GOTO ERROR

REM --------------------------------------------
REM Add all SQL statements here. 
REM --------------------------------------------
REM *** DO NOT REMOVE the following line !! **
REM add_scripts_here

-- The file MsSql_Schema_setup.sql will need to be 
-- manually reviewed / edited before being used (if required).
-- @MsSql_Schema_setup.sql
@DELTEKUSER.sql
@mDELTEK_INDEX_v8x.SQL
@TIPQA_RI_ROUTINGS.sql
@Collation_Conversion.sql
@TIPQA_VIEW.sql

goto success

:error
ECHO.
ECHO *********************************************************************
ECHO * An Error has occured during the SQL update. Execution terminated. *
ECHO *********************************************************************
ECHO *  Database: %dbName% on %servername%
ECHO *********************************************************************
ECHO.
goto finish

:success
ECHO.
ECHO **********************************************
ECHO *                                            *
ECHO *  This update has completed without errors  *
ECHO *                                            *
ECHO **********************************************
ECHO *  Database: %dbName% on %servername%
ECHO **********************************************
ECHO. 
goto finish

:finish
ECHO.
set /p logname=Press Enter to close window

:end

