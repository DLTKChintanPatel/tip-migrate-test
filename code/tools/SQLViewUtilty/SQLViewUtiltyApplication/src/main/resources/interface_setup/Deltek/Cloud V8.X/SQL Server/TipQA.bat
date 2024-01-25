@ECHO OFF

SETLOCAL

SET INSTALL_DIR=C:\TipQA
SET ORACLE_HOME=C:\app\oracle\products\19.3.0.0\dbhome_1
SET DB_SERVER_NAME=server

SET DB_USER_NAME=user
SET DB_USER_PASSWORD=%1

cd /D "%INSTALL_DIR%"

ECHO Starting Database Installation For TipQA DB Scripts

SET PATH="%ORACLE_HOME%\BIN";%PATH%

sqlcmd -S %DB_SERVER_NAME% -U %DB_USER_NAME% -P %DB_USER_PASSWORD% -i %INSTALL_DIR%\TIPQA_VIEW.sql

IF NOT %ERRORLEVEL% == 0 GOTO STOP

ECHO Successfully Completed TipQA.sql

ECHO Database Installation For TipQA DB Scripts Completed Successfully.

ECHO $DBSUCCESS=TRUE
GOTO END

:STOP
ECHO Database Installation For TipQA DB Scripts Failed
ECHO $DBSUCCESS=FALSE

:END

ENDLOCAL