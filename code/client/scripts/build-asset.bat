REM build iframe app.js file and copy to source views folder for packaging in the WAR file.  Last updated 10/24/16 by jpc.  
cd ..
REM Make backups of files that need to change for production build. 
copy /Y .\src\asset_client\app\app.js .\src\asset_client\app\app.bak.js
copy /Y .\src\asset_client\login.html .\src\asset_client\login.bak.html
copy /Y .\src\asset_client\index.html .\src\asset_client\index.bak.html

REM To make a production build, references to localhost need to be removed. 
powershell -command "& {(Get-Content .\src\asset_client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''http://localhost:8080''\)', 'restServiceProvider.setBaseUrl('''')'} | Set-Content .\src\asset_client\app\app.js}"
powershell -command "& {(Get-Content .\src\asset_client\login.html) | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/sfs/login''', 'ajax(''/TipQAWeb/sfs/login'''} | Set-Content .\src\asset_client\login.html}"
powershell -command "& {(Get-Content .\src\asset_client\index.html)  | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/authorize''', 'ajax(''/TipQAWeb/authorize'''} | Set-Content .\src\asset_client\index.html}"
REM sed -i "s#restServiceProvider.setBaseUrl('http://localhost:8080');#restServiceProvider.setBaseUrl('');#" .\src\asset_client\app\app.js

REM Build!
del /Q .\product\*
echo %time%
call node-sass --output-style compressed ./src/asset_client/app/sass/app.scss > ./src/asset_client/app/app.css
call jspm bundle-sfx src/asset_client/bootstrap product/app.js --skip-source-maps
call gulp js
echo %time%

REM Copy artifacts to product folder.
copy /Y .\src\asset_client\app\app.css .\product\styles\
copy /Y .\src\asset_client\login.html .\product\
copy /Y .\src\asset_client\index.html .\product\

REM Restore backed up files for development building by dev.
REM powershell -command "& {(Get-Content .\src\asset_client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''''\);', 'restServiceProvider.setBaseUrl(''http://localhost:8080'');' } | Set-Content .\src\asset_client\app\app.js}"
REM sed -i "s#restServiceProvider.setBaseUrl('');#restServiceProvider.setBaseUrl('http://localhost:8080');#" .\src\asset_client\app\app.js
copy /Y .\src\asset_client\app\app.bak.js .\src\asset_client\app\app.js
del .\src\asset_client\app\app.bak.js
copy /Y .\src\asset_client\login.bak.html .\src\asset_client\login.html
del .\src\asset_client\login.bak.html
copy /Y .\src\asset_client\index.bak.html .\src\asset_client\index.html
del .\src\asset_client\index.bak.html

REM Tag app.js artifact with build info. 
FOR /F %%a in ('git rev-parse head') do set githash=%%a
copy /Y .\product\app.min.js .\product\temp.js
echo /* Build Date: %date% %time% scm hash: %githash% */ > .\product\asset.app.min.js
type .\product\temp.js >> .\product\asset.app.min.js
del .\product\temp.js
del .\product\app.min.js

REM Copy artifacts to java project and build. 
copy /Y product\asset.app.min.js "..\source\TipQABase\TipQAWeb\src\main\webapp\asset\"
copy /Y product\styles\app.css "..\source\TipQABase\TipQAWeb\src\main\webapp\asset\styles\"
copy /Y product\login.html "..\source\TipQABase\TipQAWeb\src\main\webapp\asset\"
copy /Y product\index.html "..\source\TipQABase\TipQAWeb\src\main\webapp\asset\"

REM cd "..\source\scripts\buildscripts"
REM call build.bat
REM cd "..\..\..\iframe"