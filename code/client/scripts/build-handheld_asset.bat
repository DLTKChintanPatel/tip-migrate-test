REM build iframe app.js file and copy to source views folder for packaging in the WAR file.  Last updated 10/24/16 by jpc.  
cd ..
REM Make backups of files that need to change for production build. 
copy /Y .\src\handheld_asset\app\app.js .\src\handheld_asset\app\app.bak.js

REM To make a production build, references to localhost need to be removed. 
powershell -command "& {(Get-Content .\src\handheld_asset\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''http://localhost:8080''\)', 'restServiceProvider.setBaseUrl('''')'} | Set-Content .\src\handheld_asset\app\app.js}"
powershell -command "& {(Get-Content .\src\handheld_asset\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setApiPath\(''/TipQAWeb/''\)', 'restServiceProvider.setApiPath(''/TipQAWebHandHeld/'')'} | Set-Content .\src\handheld_asset\app\app.js}"

REM Build!
del /Q .\product\*
echo %time%
call node-sass --output-style compressed ./src/handheld_asset/app/sass/app.scss > ./src/handheld_asset/app/app.css
call jspm bundle-sfx src/handheld_asset/bootstrap product/app.js --skip-source-maps
call gulp js
echo %time%

REM Copy artifacts to product folder.
copy /Y .\src\handheld_asset\app\app.css .\product\styles\

REM Restore backed up files for development building by dev.
copy /Y .\src\handheld_asset\app\app.bak.js .\src\handheld_asset\app\app.js
del .\src\handheld_asset\app\app.bak.js

REM Tag app.js artifact with build info. 
FOR /F %%a in ('git rev-parse head') do set githash=%%a
copy /Y .\product\app.min.js .\product\temp.js
echo /* Build Date: %date% %time% scm hash: %githash% */ > .\product\handheld_asset.app.min.js
type .\product\temp.js >> .\product\handheld_asset.app.min.js
del .\product\temp.js
del .\product\app.min.js

REM Copy artifacts to java project and build. *** Please modify for your GIT folder names if you want to copy the app.js output to the source java folder. 
REM copy /Y product\handheld_asset.app.min.js "..\source\TipQABase\TipQAWeb\src\main\webapp\handheldasset\"
REM copy /Y product\styles\app.css "..\source\TipQABase\TipQAWeb\src\main\webapp\handheldasset\styles\"

