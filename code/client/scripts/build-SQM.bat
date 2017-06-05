REM build SQM app.js and other client deliverables.   
echo on
Echo "Local SQM Build version 24-May-2017"
cd ..
call npm install

REM Make backups of files that need to change for production build. 
copy /Y .\src\sm_client\app\app.js .\src\sm_client\app\app.bak.js
copy /Y .\src\sm_client\login.html .\src\sm_client\login.bak.html
copy /Y .\src\sm_client\home.html .\src\sm_client\home.bak.html
copy /Y .\src\sm_client\app\app.css .\src\sm_client\app\app.bak.css

REM To make a production build, references to localhost need to be removed. 
powershell -command "& {(Get-Content .\src\sm_client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''http://localhost:8080''\)', 'restServiceProvider.setBaseUrl('''')'} | Set-Content .\src\sm_client\app\app.js}"
powershell -command "& {(Get-Content .\src\sm_client\login.html) | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/sqm/login''', 'ajax(''/TipQAWeb/sqm/login'''} | Set-Content .\src\sm_client\login.html}"
powershell -command "& {(Get-Content .\src\sm_client\home.html)  | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/authorize''', 'ajax(''/TipQAWeb/authorize'''} | Set-Content .\src\sm_client\home.html}"
del /Q .\product\*

echo %time%
call node-sass --output-style compressed ./src/sm_client/app/sass/app.scss > ./src/sm_client/app/app.css
call jspm bundle-sfx src/sm_client/bootstrap product/app.js --skip-source-maps
call gulp js
echo %time%

REM Copy artifacts to product folder.
copy /Y .\src\sm_client\app\app.css .\product\styles\
copy /Y .\src\sm_client\app\app.bak.css .\src\sm_client\app\app.css
del .\src\sm_client\app\app.bak.css
copy /Y .\src\sm_client\login.html .\product\
copy /Y .\src\sm_client\home.html .\product\
REM Restore backed up files for development building by dev.
REM powershell -command "& {(Get-Content .\src\sm_client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''''\);', 'restServiceProvider.setBaseUrl(''http://localhost:8080'');' } | Set-Content .\src\sm_client\app\app.js}"
REM sed -i "s#restServiceProvider.setBaseUrl('');#restServiceProvider.setBaseUrl('http://localhost:8080');#" .\src\sm_client\app\app.js
copy /Y .\src\sm_client\app\app.bak.js .\src\sm_client\app\app.js
del .\src\sm_client\app\app.bak.js
copy /Y .\src\sm_client\login.bak.html .\src\sm_client\login.html
del .\src\sm_client\login.bak.html
copy /Y .\src\sm_client\home.bak.html .\src\sm_client\home.html
del .\src\sm_client\home.bak.html
REM Tag app.js artifact with build info. 
FOR /F %%a in ('git rev-parse head') do set githash=%%a
copy /Y .\product\app.min.js .\product\temp.js
echo /* Build Date: %date% %time% scm hash: %githash% */ > .\product\app.min.js
type .\product\temp.js >> .\product\app.min.js
del .\product\temp.js



