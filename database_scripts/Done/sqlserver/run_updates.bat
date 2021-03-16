@echo off

REM Execution of this SqlServer scripts will be something like:
REM 
REM sqlcmd -E -S<myserver> -d<dbname> -i run_updates.sql -o<outputfile.log> -r 1
REM 
REM   -E = Trusted Connection
REM   -e = Echo's input
REM   -r = Redirect all output
REM
REM where <myserver> is your servername:
REM  ie. testserv-10\tipqa
REM
REM where <dbname> is your database:
REM  ie. 710_db
REM
REM where <outputfile.log> is the name of the log file
REM  ie. update_mssql.log


ECHO.
ECHO *****************************************************************************
ECHO *                                                                           *
ECHO * A value for the prompted values must be provided for the scripts to work! *
ECHO *                                                                           *
ECHO *****************************************************************************
ECHO.

REM Check to see if environment variables are defined first. If not, prompt for input
if (%MSSQL_SERVERNAME%) == () goto :promptserver
set servername = %MSSQL_SERVERNAME%
goto :checkdb

:promptserver
set /p servername=MSSQL ServerName? 
if servername == () goto :end

:checkdb
if (%MSSQL_DBNAME%) == () goto :promptdb
set dbname = %MSSQL_DBNAME%
goto :checklog

:promptdb
set /p dbname=MSSQL Database name? 
if dbname == () goto :end

:checklog
if (%MSSQL_LOG%) == () goto :promptlog
set logname = %MSSQL_LOG%
goto :start

:promptlog
set /p logname=MSSQL Output log? 
if logname == () goto :end

set /p uname=User Name:
set /p pwd=Password:
REM sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i"%%G" -b >> output.log 2>&1

REM All of the SQL executes go here.  Be sure to check for ERRORLEVEL
REM after each sqlcmd execution and exit if an error occurred.
REM 

:start
ECHO.
ECHO Start SQL run
REM sqlcmd -E -S%servername% -d%dbname% -e -i setdbrev.sql  -r 1 > %logname%

REM sqlcmd command line parameters:
REM  -E Uses a trusted connection instead of requesting a password.
REM  -S Specifies the instance of Microsoft� SQL Server� 2000 to connect to. 
REM  -d Issues a USE db_name statement when sqlcmd is started.
REM  -e Echoes input.
REM  -i Identifies the file that contains a batch of SQL statements or stored procedures.  
REM  -b Specifies that sqlcmd exits and returns a DOS ERRORLEVEL value when an error occurs.
REM  -r Redirects message output to the screen (stderr). (1 = all message output including "print")


REM --------------------------------------------
REM Create sql_update table and procedures.
REM --------------------------------------------

sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i update_prep.sql -b -r 1 > %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR

REM --------------------------------------------
REM Run all SQL statements
REM --------------------------------------------
REM sqlcmd -E -S%servername% -d%dbname% -e -i m190508a.sql  -b -r 1 >> %logname%
REM sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190508a.sql  -b -r 1 >> %logname%

sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191213a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190508a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190508b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190508c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190508d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190508e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190509a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190509b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190509c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190509d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190509e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190509f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190509g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190509h.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190509i.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190509j.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190509k.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190509l.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190509m.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190509n.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190510a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190514a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190514b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190516a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190516b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190516c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190516d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190516e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190516f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190521a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190521b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190521c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190522a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190522b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190522c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190522d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190522e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190522f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190522g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190522h.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190524a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190524b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190524c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190524d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190527a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190527b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190527c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190527d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190528a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190528b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190528c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190528d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190529a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190529b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190529c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190529d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190531a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190531b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190531c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190609a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190609b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190609c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190609d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190609e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190609f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190611a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190611b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190613a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190613b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190613c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190613d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190613e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190613f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190613g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190613h.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190613i.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190613j.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190614a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190614b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190618a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190618b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190618c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190618d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190619a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190619b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190619c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190620a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190620b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190620c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190620d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190620e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190624a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190624b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190624c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190625a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190625b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190625c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190625d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190625e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190625f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190625g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190625h.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190626a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190626b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190626c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190626d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190626e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190626f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190626g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190626h.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190627a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190627b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190627c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190627d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190627e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190627f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190627g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190627h.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190627i.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190627j.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190627k.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190628a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190628b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190630a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190630b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190703a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190703b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190703c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190708a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190708b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190708c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190708d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190708e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190708f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190708g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190709a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190710a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190711a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190711b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190711c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190711d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190711e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190712a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190712b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190714a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190715a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190715b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190715c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190715d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190715e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190716a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190716b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190717a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190718a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190718b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190718c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190718d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190722a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190723a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190724a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190725a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190725b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190728a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190728b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190730a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190730b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190730c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190730d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190730e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190730f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190731a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190731b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190731c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190731d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190731e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190731f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190731g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190801a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190801b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190801c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190801d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190804a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190805a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190805b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190805c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190805d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190805e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190805f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190805g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190806a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190806b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190806c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190806d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190806e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190807a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190807b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190807c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190807d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190808a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190808b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190808c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190808d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190809a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190812a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190813a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190813b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190814a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190815a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190815b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190815c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190816a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190816b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190816c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190816d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190816e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190820a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190820b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190822a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190822b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190822c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190826a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190826b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190827a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190827b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190827c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190827d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190828a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190828b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190828c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190829a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190901a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190902a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190902b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190902c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190903a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190903b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190903c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190903d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190904a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190905a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190905b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190905c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190905d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190906a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190906b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190906c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190906d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190906e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190906f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190906g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190906h.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190906i.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190908a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190908b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190908c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190909a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190910a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190910b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190910c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190910d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190910e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190912a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190912b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190912c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190913a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190913b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190913c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190916a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190916b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190916c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190916d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190916e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190917a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190917b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190917c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190917d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190917e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190917f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190917g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190918a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190918b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190918c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190918d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190919a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190919b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190919c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190919d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190923a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190923b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190923c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190923d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190923e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190923f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190925a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190925b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190925c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190925d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190926a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m190930a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191001b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191003a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191004b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191009a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191010a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191012a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191012b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191014a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191014b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191016a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191016b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191016c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191016d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191016e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191016f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191017a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191018a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191021a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191021b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191021c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191021d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191022a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191022b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191022c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191022d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191022e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191022f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191022g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191022h.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191022i.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191022j.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191022k.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191024a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191028a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191029a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191030a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191030c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191103a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191103b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191105a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191105b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191105c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191105d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191111a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191112a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191112b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191112c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191112d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191112e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191112f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191113a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191113b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191113c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191115a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191115b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191115c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191116a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191116b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191117a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191119a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191121a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191122a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191126a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191126b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191126c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191126d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191126e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191126f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191127a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191128a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191204a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191204b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191205a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191205b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191209a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191209b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191210a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191217a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191220a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191226a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191226b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191226c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191230a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200107a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200107b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200108a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200109a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200109b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200113a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200113b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200115a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200116a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200116b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200117a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200123a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200129a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200129b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200129c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200129d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200129e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200129f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200131a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200131b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200131c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200207a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200211a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200212a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200214a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200214b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200214c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200214d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200214e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200214f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200214g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200214h.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200214i.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200217a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200217b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200220a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200221a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200226a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200227a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200228a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200302a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200305a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200305b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200305c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200305d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200306a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200306b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200306c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200306d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200306e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200306f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200306g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200307a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200309a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200309b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200309c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200310a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200310b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200311a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200311b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200312a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200312b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200313a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200313b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200316a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200316b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200316c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200316d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200317a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200318a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200318b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200318c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200324a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200324b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200324c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200324d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200324e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200327a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200327b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200330a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200331a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200401a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200402a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200402b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200403a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200403b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200404a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200407a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200410a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200410b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200410c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200413a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200413b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200415a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200417a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200421a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200421b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m191030b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200107c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200131d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200211b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200212b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200425a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200427a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200427b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200427c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200427d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200429a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200430a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200430b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200430c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200501a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200501b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200501c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200501d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200508a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200509a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200510a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200511a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200511c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200513a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200514a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200515a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200515b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200518a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR 
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200519a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200519b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200519c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200520a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200528a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200601a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200601b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200602a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200602b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200602c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200605a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200609a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200620a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200625a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200625b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200625c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200625d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200625e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200625f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200625g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200625h.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200626a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200627a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200628a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200628b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200629a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200630a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200630b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200707a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200709a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200709b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200713a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200713b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200713c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200713d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200713e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200714a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200714b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200714c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200714d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200715a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200715b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200715c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200715d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200716a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200716b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200716c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200716d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200717a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200717b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200723a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200723b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200723c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200723d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200724a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200727a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200728a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200729a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200729b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200729c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200729d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200729e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200729f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200729g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200729h.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200729i.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200730a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200730b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200804a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200804b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200806a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200806b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200806c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200806d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200806e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200808a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200808b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200810a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200812a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200813a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200813b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200813c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200813d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200813e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200813f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200813g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200814a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200819a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200819b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200819c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200827a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200828a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200901a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200907a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200907b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200907c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200908a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200909a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200911a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200911b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200911c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200914a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200915a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200915b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200915c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200916a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200916b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200917a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200917b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200917c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200917d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200918a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923h.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923i.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923j.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923k.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923l.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923m.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923n.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923o.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923p.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923q.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923r.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200923s.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200925a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200925b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200925c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200925d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200925e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200928a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200928b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200928c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200928d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200929a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200929b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200929c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200929d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200929e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200929f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200929g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200929h.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200929i.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200930a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200930b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200930c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m200930d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201001a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201001b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201001c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201001d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201002a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201002a1.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201002b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201005a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201005b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201005c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201006a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201006b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201007a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201007b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201007c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201008a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201008b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201008c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201008d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201008e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201009a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201013a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201013b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201013c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201013d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201013e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201013f.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201013g.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201013h.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201014a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201014b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201015a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201016a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201016b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201019a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201019b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201021a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201022a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201023a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201027a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201029a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201029b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201102a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201103a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201104a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201104b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201104c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201106a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201106b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201106c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201106d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201106e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201109a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201109b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201110a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201110b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201110c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201110d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201110e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201111a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201111b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201111c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201111d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201111e.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201112a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201116a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201117a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201117b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201118a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201120a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201120b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201123a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201124a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201124b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201124c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201125a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201126a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201126b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201126c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201207a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201208a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201208b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201208c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201210a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201210b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201210c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201210d.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201217a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m201228a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210101a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210104a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210105a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210106a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210107a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210112a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210112b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210113a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210115a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210115b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210122a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210124a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210126a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210201a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210202a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210202b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210209a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210210a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210212a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210212b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210219a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210223a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210224a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210226a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210303a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210303b.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210303c.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i m210316a.sql  -b -r 1 >> %logname%
IF %ERRORLEVEL% NEQ 0 GOTO ERROR
REM --------------------------------------------
REM Set the date/time of the upgrade
REM --------------------------------------------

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
