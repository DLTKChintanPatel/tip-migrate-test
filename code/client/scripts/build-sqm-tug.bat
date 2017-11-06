REM build iframe app.js file and copy to source sqm folder for packaging in the WAR file.  Last updated 10/24/16 by jpc.  
cd ..
REM Make backups of files that need to change for production build. 
copy /Y .\src\sm_client\app\app.js .\src\sm_client\app\app.bak.js
copy /Y .\src\sm_client\login.html .\src\sm_client\login.bak.html
copy /Y .\src\sm_client\login1.html .\src\sm_client\login1.bak.html
copy /Y .\src\sm_client\home.html .\src\sm_client\home.bak.html

REM To make a production build, references to localhost need to be removed. 
powershell -command "& {(Get-Content .\src\sm_client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''http://localhost:8080''\)', 'restServiceProvider.setBaseUrl('''')'} | Set-Content .\src\sm_client\app\app.js}"

powershell -command "& {(Get-Content .\src\sm_client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setApiPath\(''/TipQAWeb/''\)', 'restServiceProvider.setApiPath(''/TipQAWebSQM/'')'} | Set-Content .\src\sm_client\app\app.js}" 

powershell -command "& {(Get-Content .\src\sm_client\login.html) | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/sm/login''', 'ajax(''/TipQAWebSQM/sm/login'''} | Set-Content .\src\sm_client\login.html}"
powershell -command "& {(Get-Content .\src\sm_client\login1.html) | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/sm/login''', 'ajax(''/TipQAWebSQM/sm/login'''} | Set-Content .\src\sm_client\login1.html}"
powershell -command "& {(Get-Content .\src\sm_client\home.html)  | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/authorize''', 'ajax(''/TipQAWebSQM/authorize'''} | Set-Content .\src\sm_client\home.html}"
REM sed -i "s#restServiceProvider.setBaseUrl('http://localhost:8080');#restServiceProvider.setBaseUrl('');#" .\src\sm_client\app\app.js

REM Build!
del /Q .\product\*
echo %time%
call node-sass --output-style compressed ./src/sm_client/app/sass/app.scss > ./src/sm_client/app/app.css
call jspm bundle-sfx src/sm_client/bootstrap product/app.js --skip-source-maps
call gulp js
echo %time%

REM Copy artifacts to product folder.
copy /Y .\src\sm_client\app\app.css .\product\styles\
copy /Y .\src\sm_client\login.html .\product\
copy /Y .\src\sm_client\login1.html .\product\
copy /Y .\src\sm_client\home.html .\product\

REM Restore backed up files for development building by dev.
REM powershell -command "& {(Get-Content .\src\sm_client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''''\);', 'restServiceProvider.setBaseUrl(''http://localhost:8080'');' } | Set-Content .\src\sm_client\app\app.js}"
REM sed -i "s#restServiceProvider.setBaseUrl('');#restServiceProvider.setBaseUrl('http://localhost:8080');#" .\src\sm_client\app\app.js
copy /Y .\src\sm_client\app\app.bak.js .\src\sm_client\app\app.js
del .\src\sm_client\app\app.bak.js
copy /Y .\src\sm_client\login.bak.html .\src\sm_client\login.html
del .\src\sm_client\login.bak.html
copy /Y .\src\sm_client\login1.bak.html .\src\sm_client\login1.html
del .\src\sm_client\login1.bak.html
copy /Y .\src\sm_client\home.bak.html .\src\sm_client\home.html
del .\src\sm_client\home.bak.html

REM Tag app.js artifact with build info. 
FOR /F %%a in ('git rev-parse head') do set githash=%%a
copy /Y .\product\app.min.js .\product\temp.js
echo /* Build Date: %date% %time% scm hash: %githash% */ > .\product\app.min.js
type .\product\temp.js >> .\product\app.min.js

REM Rename app.min.js
del .\product\temp.js

REM Copy artifacts to java project and build.
copy /Y product\app.min.js "..\source\TipQABase\TipQAWeb\src\main\webapp\sqm\"
copy /Y product\styles\app.css "..\source\TipQABase\TipQAWeb\src\main\webapp\sqm\styles\"
REM copy /Y product\login.html "..\source\TipQABase\TipQAWeb\src\main\webapp\sqm\"
REM copy /Y product\login1.html "..\source\TipQABase\TipQAWeb\src\main\webapp\sqm\"
REM copy /Y product\home.html "..\source\TipQABase\TipQAWeb\src\main\webapp\sqm\"

cd "..\source\scripts\buildscripts"
call build.bat
cd "..\..\..\iframe"