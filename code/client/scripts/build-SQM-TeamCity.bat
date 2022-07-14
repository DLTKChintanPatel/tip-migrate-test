REM build iframe app.js file and copy to source views folder for packaging in the WAR file.   
echo on
Echo "TeamCity SQM Build version : " %DATE%
cd iframe
call npm install
call jspm i

REM Make backups of files that need to change for production build. 
copy /Y .\src\sm_client\app\app.js .\src\sm_client\app\app.bak.js
copy /Y .\src\sm_client\login.html .\src\sm_client\login.bak.html
copy /Y .\src\sm_client\home.html .\src\sm_client\home.bak.html
copy /Y .\src\sm_client\app\app.css .\src\sm_client\app\app.bak.css
copy /Y .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.html .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.bak.html
copy /Y .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.bak.appcache
copy /Y .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.html .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.bak.html

REM To make a production build, references to localhost need to be removed. 
powershell -command "& {(Get-Content .\src\sm_client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''http://localhost:8080''\)', 'restServiceProvider.setBaseUrl('''')'} | Set-Content .\src\sm_client\app\app.js}"
powershell -command "& {(Get-Content .\src\sm_client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setBaseUrl\(''http://localhost:3000''\)', 'restServiceProvider.setBaseUrl('''')'} | Set-Content .\src\sm_client\scripts\tesseract.min.js}"
powershell -command "& {(Get-Content .\src\sm_client\app\app.js) | ForEach-Object { $_ -replace 'restServiceProvider.setApiPath\(''/TipQAWeb/''\)', 'restServiceProvider.setApiPath(''./../../TipQAWeb/'')'} | Set-Content .\src\sm_client\app\app.js}" 
powershell -command "& {(Get-Content .\src\sm_client\login.html) | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/sm/login''', 'ajax(''/TipQAWeb/sm/login'''} | Set-Content .\src\sm_client\login.html}"
powershell -command "& {(Get-Content .\src\sm_client\home.html)  | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/authorize''', 'ajax(''/TipQAWeb/authorize'''} | Set-Content .\src\sm_client\home.html}"
powershell -command "& {(Get-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.html)  | ForEach-Object { $_ -replace 'assets', 'TipQAWeb/views/assets'} | Set-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.html}"
powershell -command "& {(Get-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache)  | ForEach-Object { $_ -replace 'assets', 'TipQAWeb/views/assets'} | Set-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache}"
powershell -command "& {(Get-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache)  | ForEach-Object { $_ -replace 'images', 'TipQAWeb/views/images'} | Set-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache}"
powershell -command "& {(Get-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache)  | ForEach-Object { $_ -replace 'offlineAuditFallback.html', '/TipQAWeb/views/offlineAuditFallback.html'} | Set-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache}"
powershell -command "& {(Get-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache)  | ForEach-Object { $_ -replace '/app/components/ipInspect/offlineIpInspect/offlineIpInspectFallback.html', '/TipQAWeb/views/offlineIpInspectFallback.html'} | Set-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache}"
powershell -command "& {(Get-Content .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.html)  | ForEach-Object { $_ -replace 'assets', 'TipQAWeb/views/assets'} | Set-Content .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.html}"
powershell -command "& {(Get-Content .\src\sm_client\app\common\dataservice\dataService.js)  | ForEach-Object { $_ -replace 'this.serverIpAddress = ''http://localhost:8080'';', 'this.serverIpAddress = '''';'} | Set-Content .\src\sm_client\app\common\dataservice\dataService.js}"

REM Build!
del /Q .\product\*

echo %time%
call node-sass --output-style compressed ./src/sm_client/app/sass/app.scss > ./src/sm_client/app/app.css
call npm run start --node-flags 
call .\\node_modules\\.bin\\gulp js 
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

IF "%~2" == ""  (call :CHash %date%%time%) else (call :CHash %~2)
goto :EOF

:CHash
set clientHash=%~1
copy /Y .\product\app.min.js .\product\temp.js
echo /* Build Date: %date% %time% scm hash: %clientHash% */ > .\product\app.min.js
type .\product\temp.js >> .\product\app.min.js
del .\product\temp.js

REM Copy artifacts to java project and build. 
copy /Y product\app.min.js "..\server\TipQABase\TipQAWeb\src\main\webapp\views\"
copy /Y product\styles\app.css "..\server\TipQABase\TipQAWeb\src\main\webapp\views\styles\"
copy /Y product\login.html "..\server\TipQABase\TipQAWeb\src\main\webapp\views\"
copy /Y product\home.html "..\server\TipQABase\TipQAWeb\src\main\webapp\views\"
copy /Y src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache "..\server\TipQABase\TipQAWeb\src\main\webapp\views\"
copy /Y src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.html "..\server\TipQABase\TipQAWeb\src\main\webapp\views\"
copy /Y src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.html "..\server\TipQABase\TipQAWeb\src\main\webapp\views\"

REM Restore backed up files for offline mode. 
copy /Y .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.bak.html .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.html
del .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.bak.html 
copy /Y .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.bak.appcache .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache
del .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.bak.appcache 
copy /Y .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.bak.html .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.html
del .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.bak.html 
goto :EOF