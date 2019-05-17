@echo off
set /p servername=Enter the Database Servername :
set /p dbname=Enter the Database Name :
set /p uname=User Name:
set /p pwd=Password:

for /f "tokens=*" %%G in ('dir /b *.sql ^| SORT') do (
sqlcmd -S %servername% -U %uname% -P %pwd% -d %dbname% -i"%%G" -b >> output.log 2>&1
IF ERRORLEVEL 1 GOTO :OnError
)
GOTO :Success

:OnError
echo One\more script(s) failed to execute, terminating batch.
echo Check output.log file for more details
pause
EXIT /b

:Success
echo ALL the scripts deployed successfully!!
if not exist "Done\" mkdir Done\
move *.sql Done\
pause
EXIT /b

