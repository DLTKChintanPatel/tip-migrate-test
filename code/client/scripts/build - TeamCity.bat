REM build iframe app.js file and copy to source views folder for packaging in the WAR file.  Last updated 8/11/16 by jpc.  
echo on
Echo "TeamCity GE iFrame Build version 8/11/16."
cd iframe
call npm install
copy /Y .\src\client\app\app.js .\src\client\app\app.bak.js
copy /Y .\src\asset_client\app\app.js .\src\asset_client\app\app.bak.js
copy /Y .\src\asset_client\login.html .\src\asset_client\login.bak.html
copy /Y .\src\asset_client\index.html .\src\asset_client\index.bak.html
powershell -command "& {(Get-Content .\src\client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''http://localhost:8080''\)', 'restServiceProvider.setBaseUrl('''')'} | Set-Content .\src\client\app\app.js}"
powershell -command "& {(Get-Content .\src\asset_client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''http://localhost:8080''\)', 'restServiceProvider.setBaseUrl('''')'} | Set-Content .\src\asset_client\app\app.js}"
powershell -command "& {(Get-Content .\src\asset_client\login.html) | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/sfs/login''', 'ajax(''/TipQAWeb/sfs/login'''} | Set-Content .\src\asset_client\login.html}"
powershell -command "& {(Get-Content .\src\asset_client\index.html)  | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/authorize''', 'ajax(''/TipQAWeb/authorize'''} | Set-Content .\src\asset_client\index.html}"

REM sed -i "s#restServiceProvider.setBaseUrl('http://localhost:8080');#restServiceProvider.setBaseUrl('');#" .\src\client\app\app.js
del /Q .\product\*
rem rmdir .\build /s /q
rem echo %time%
call node-sass --output-style compressed ./src/asset_client/app/sass/app.scss > ./src/asset_client/app/app.css
call jspm bundle-sfx src/asset_client/bootstrap product/app.js --skip-source-maps
call gulp js
del /Q .\product\app.js
call jspm bundle-sfx src/client/bootstrap product/app.js --skip-source-maps
REM run uglify for concatenation. 
REM --minify --skip-source-maps
rem echo %time%

copy /Y .\src\asset_client\app\app.css .\product\styles\
copy /Y .\src\asset_client\login.html .\product\
copy /Y .\src\asset_client\index.html .\product\

copy /Y .\src\client\app\app.bak.js .\src\client\app\app.js
del .\src\client\app\app.bak.js
copy /Y .\src\asset_client\app\app.bak.js .\src\asset_client\app\app.js
del .\src\asset_client\app\app.bak.js
copy /Y .\src\asset_client\login.bak.html .\src\asset_client\login.html
del .\src\asset_client\login.bak.html
copy /Y .\src\asset_client\index.bak.html .\src\asset_client\index.html
del .\src\asset_client\index.bak.html

copy .\product\app.js .\product\temp.js
echo /* Build Date: %date% %time% */ > .\product\app.js
type .\product\temp.js >> .\product\app.js
del .\product\temp.js

FOR /F %%a in ('git rev-parse head') do set githash=%%a
copy /Y .\product\asset.app.min.js .\product\temp.js
echo /* Build Date: %date% %time% scm hash: %githash% */ > .\product\asset.app.min.js
type .\product\temp.js >> .\product\asset.app.min.js
del .\product\temp.js

REM Copy artifacts to java project and build. 
copy /Y product\app.js ..\source\TipQABase\TipQAWeb\src\main\webapp\views\
copy /Y product\asset.app.min.js "..\source\TipQABase\TipQAWeb\src\main\webapp\asset\"
copy /Y product\styles\app.css "..\source\TipQABase\TipQAWeb\src\main\webapp\asset\styles\"
copy /Y product\login.html "..\source\TipQABase\TipQAWeb\src\main\webapp\asset\"
copy /Y product\index.html "..\source\TipQABase\TipQAWeb\src\main\webapp\asset\"
rem FOR /F %%a in ('git rev-parse head') do set githash=%%a
rem copy .\product\app.js .\product\temp.js
rem echo /* Build Date: %date% %time% scm hash: %githash% */ > .\product\app.js
rem type .\product\temp.js >> .\product\app.js
rem del .\product\temp.js
rem copy /Y product\app.js ..\source\TipQABase\TipQAWeb\src\main\webapp\views
REM powershell -command "& {(Get-Content .\src\client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''''\);', 'restServiceProvider.setBaseUrl(''http://localhost:8080'');' } | Set-Content .\src\client\app\app.js}"
REM sed -i "s#restServiceProvider.setBaseUrl('');#restServiceProvider.setBaseUrl('http://localhost:8080');#" .\src\client\app\app.js
rem cd ..\source\tipqabase
rem call build.bat
rem cd ..\..\iframe\scripts
