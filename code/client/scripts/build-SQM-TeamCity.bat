REM build iframe app.js file and copy to source views folder for packaging in the WAR file.   
echo on
Echo "TeamCity SQM Build version : " %DATE%
cd iframe
call npm install

REM Make backups of files that need to change for production build. 
copy /Y .\src\sm_client\app\app.js .\src\sm_client\app\app.bak.js
copy /Y .\src\sm_client\login.html .\src\sm_client\login.bak.html
copy /Y .\src\sm_client\home.html .\src\sm_client\home.bak.html
copy /Y .\src\sm_client\app\app.css .\src\sm_client\app\app.bak.css

REM To make a production build, references to localhost need to be removed. 
powershell -command "& {(Get-Content .\src\sm_client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''http://localhost:8080''\)', 'restServiceProvider.setBaseUrl('''')'} | Set-Content .\src\sm_client\app\app.js}"
powershell -command "& {(Get-Content .\src\sm_client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setApiPath\(''/TipQAWeb/''\)', 'restServiceProvider.setApiPath(''/TipQAWeb/'')'} | Set-Content .\src\sm_client\app\app.js}" 
powershell -command "& {(Get-Content .\src\sm_client\login.html) | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/sm/login''', 'ajax(''/TipQAWeb/sm/login'''} | Set-Content .\src\sm_client\login.html}"
powershell -command "& {(Get-Content .\src\sm_client\home.html)  | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/authorize''', 'ajax(''/TipQAWeb/authorize'''} | Set-Content .\src\sm_client\home.html}"

REM Build!
del /Q .\product\*

echo %time%
call node-sass --output-style compressed ./src/sm_client/app/sass/app.scss > ./src/sm_client/app/app.css
call .\\node_modules\\.bin\\jspm bundle-sfx src/sm_client/bootstrap product/app.js --skip-source-maps --max_old_space_size=8192
call .\\node_modules\\.bin\\gulp js --max_old_space_size=8192
echo %time%

REM Copy artifacts to product folder.
copy /Y .\src\sm_client\app\app.css .\product\styles\
copy /Y .\src\sm_client\login.html .\product\
copy /Y .\src\sm_client\home.html .\product\

REM Restore backed up files
copy /Y .\src\sm_client\app\app.bak.css .\src\sm_client\app\app.css
del .\src\sm_client\app\app.bak.css
copy /Y .\src\sm_client\app\app.bak.js .\src\sm_client\app\app.js
del .\src\sm_client\app\app.bak.js
copy /Y .\src\sm_client\login.bak.html .\src\sm_client\login.html
del .\src\sm_client\login.bak.html
copy /Y .\src\sm_client\home.bak.html .\src\sm_client\home.html
del .\src\sm_client\home.bak.html

REM Tag app.js artifact with build info. 
set clientHash=%~2
copy /Y .\product\app.min.js .\product\temp.js
echo /* Build Date: %date% %time% scm hash: %clientHash% */ > .\product\app.min.js
type .\product\temp.js >> .\product\app.min.js
del .\product\temp.js

REM Copy artifacts to java project and build. 
copy /Y product\app.min.js "..\server\TipQABase\TipQAWeb\src\main\webapp\views\"
copy /Y product\styles\app.css "..\server\TipQABase\TipQAWeb\src\main\webapp\views\styles\"
copy /Y product\login.html "..\server\TipQABase\TipQAWeb\src\main\webapp\views\"
copy /Y product\home.html "..\server\TipQABase\TipQAWeb\src\main\webapp\views\"