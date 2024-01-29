REM build iframe app.js file and copy to source views folder for packaging in the WAR file.  Last updated 2/16/17 by jpc.  
echo on
Echo "TeamCity GE iFrame Build version 2/16/17."
cd tip_client
REM call pnpm install
copy /Y .\src\client\app\app.js .\src\client\app\app.bak.js
powershell -command "& {(Get-Content .\src\client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''http://localhost:8080''\)', 'restServiceProvider.setBaseUrl('''')'} | Set-Content .\src\client\app\app.js}"

REM sed -i "s#restServiceProvider.setBaseUrl('http://localhost:8080');#restServiceProvider.setBaseUrl('');#" .\src\client\app\app.js
del /Q .\product\*
rem rmdir .\build /s /q
rem echo %time%
del /Q .\product\app.js
call jspm bundle-sfx src/client/bootstrap product/app.js --skip-source-maps
REM run uglify for concatenation. 
REM --minify --skip-source-maps
rem echo %time%

copy /Y .\src\client\app\app.bak.js .\src\client\app\app.js
del .\src\client\app\app.bak.js

copy .\product\app.js .\product\temp.js
echo /* Build Date: %date% %time% 10.0.0-iFrame.20.E */ > .\product\app.js
type .\product\temp.js >> .\product\app.js
del .\product\temp.js

REM Copy artifacts to java project and build. 
rem copy /Y product\app.js ..\source\TipQABase\TipQAWebProficy`\src\main\webapp\views\
rem FOR /F %%a in ('git rev-parse head') do set githash=%%a
rem copy .\product\app.js .\product\temp.js
rem echo /* Build Date: %date% %time% scm hash: %githash% */ > .\product\app.js
rem type .\product\temp.js >> .\product\app.js
rem del .\product\temp.js
rem copy /Y product\app.js ..\source\TipQABase\TipQAWebProficy\src\main\webapp\views
REM powershell -command "& {(Get-Content .\src\client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''''\);', 'restServiceProvider.setBaseUrl(''http://localhost:8080'');' } | Set-Content .\src\client\app\app.js}"
REM sed -i "s#restServiceProvider.setBaseUrl('');#restServiceProvider.setBaseUrl('http://localhost:8080');#" .\src\client\app\app.js
rem cd ..\source\tipqabase
rem call build.bat
rem cd ..\..\iframe\scripts
