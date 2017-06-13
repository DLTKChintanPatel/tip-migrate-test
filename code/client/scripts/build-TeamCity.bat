REM build iframe app.js file and copy to source views folder for packaging in the WAR file.   
echo on
Echo "TeamCity SQM Build version 24-May-2017"
cd iframe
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
set clientHash=%~2
copy /Y .\product\app.min.js .\product\temp.js
echo /* Build Date: %date% %time% scm hash: %clientHash% */ > .\product\app.min.js
type .\product\temp.js >> .\product\app.min.js
del .\product\temp.js

SET HOUR=%time:~0,2%
SET dtStamp9=%date:~-4%%date:~4,2%%date:~7,2%_0%time:~1,1%%time:~3,2% 
SET dtStamp24=%date:~-4%%date:~4,2%%date:~7,2%_%time:~0,2%%time:~3,2%

if "%HOUR:~0,1%" == " " (SET dtStamp=%dtStamp9%) else (SET dtStamp=%dtStamp24%)
REM Remove spaces within the timestamp
set dtStamp=%dtStamp: =%
ECHO %dtStamp%

REM Rename app.min.js
ren ".\product\app.min.js" "app.%dtStamp%.js"

REM Copy index.spa.html from source to iframe/product folder
copy /Y ..\source\TipQABase\TipQAWeb\src\main\webapp\sqm\index.spa.html .\product\index.orig.html

REM Rename app.min.js in index.spa.html
powershell -command "& {(Get-Content .\product\index.orig.html) -replace '"app.*.js"', '"app.%dtStamp%.js"' | Set-Content .\product\index.spa.html}"
del .\product\index.orig.html

REM Delete existing app.*.js from java project
del "..\source\TipQABase\TipQAWeb\src\main\webapp\sqm\app.*.js"

REM Copy artifacts to java project and build. 
copy /Y product\app.%dtStamp%.js "..\source\TipQABase\TipQAWeb\src\main\webapp\sqm\"
copy /Y product\styles\app.css "..\source\TipQABase\TipQAWeb\src\main\webapp\sqm\styles\"
copy /Y product\login.html "..\source\TipQABase\TipQAWeb\src\main\webapp\sqm\"
copy /Y product\home.html "..\source\TipQABase\TipQAWeb\src\main\webapp\sqm\"
copy /Y product\index.spa.html "..\source\TipQABase\TipQAWeb\src\main\webapp\sqm\"