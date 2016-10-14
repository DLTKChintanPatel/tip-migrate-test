REM build iframe app.js file and copy to source views folder for packaging in the WAR file.  Last updated 2/24/16 by jpc.  
rem echo off
cd ..
copy /Y .\src\client\app\app.js .\src\client\app\app.bak.js
powershell -command "& {(Get-Content .\src\client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''http://localhost:8080''\)', 'restServiceProvider.setBaseUrl('''')'} | Set-Content .\src\client\app\app.js}"
REM sed -i "s#restServiceProvider.setBaseUrl('http://localhost:8080');#restServiceProvider.setBaseUrl('');#" .\src\client\app\app.js
del /Q .\product\*
rem rmdir .\build /s /q
echo %time%
call node-sass --output-style compressed ./src/client/app/sass/app.scss > ./src/client/app/app.css
call jspm bundle-sfx src/client/bootstrap product/app.js --skip-source-maps
REM run uglify for concatenation. 
echo %time%
copy /Y .\src\client\app\app.bak.js .\src\client\app\app.js
del .\src\client\app\app.bak.js
REM --minify --skip-source-maps
FOR /F %%a in ('git rev-parse head') do set githash=%%a
copy .\product\app.js .\product\temp.js
echo /* Build Date: %date% %time% scm hash: %githash% */ > .\product\app.js
type .\product\temp.js >> .\product\app.js
del .\product\temp.js
copy /Y product\app.js ..\source\TipQABase\TipQAWeb\src\main\webapp\views
powershell -command "& {(Get-Content .\src\client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''''\);', 'restServiceProvider.setBaseUrl(''http://localhost:8080'');' } | Set-Content .\src\client\app\app.js}"
REM sed -i "s#restServiceProvider.setBaseUrl('');#restServiceProvider.setBaseUrl('http://localhost:8080');#" .\src\client\app\app.js
cd ..\source\tipqabase
call build.bat
cd ..\..\iframe\scripts