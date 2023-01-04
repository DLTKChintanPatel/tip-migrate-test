REM build iframe to dist/tipiframe and copy to source views folder for packaging in the WAR file.   
echo on
Echo "TeamCity SQM Build version : " %DATE%
cd iframe
call npm install

REM Make backups of files that need to change for production build. 
copy /Y .\src\sm_client\login.html .\src\sm_client\login.bak.html
copy /Y .\src\sm_client\sfe\login.html .\src\sm_client\sfe\login.bak.html
copy /Y .\src\sm_client\home.html .\src\sm_client\home.bak.html
copy /Y .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.html .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.bak.html
copy /Y .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.bak.appcache
copy /Y .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.html .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.bak.html

REM To make a production build, references to localhost need to be removed. 
powershell -command "& {(Get-Content .\src\sm_client\login.html) | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/sm/login''', 'ajax(''/TipQAWeb/sm/login'''} | Set-Content .\src\sm_client\login.html}"
powershell -command "& {(Get-Content .\src\sm_client\sfe\login.html) | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/sm/sfe/login''', 'ajax(''/TipQAWeb/sm/sfe/login'''} | Set-Content .\src\sm_client\sfe\login.html}"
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
call npm run build
echo %time%

REM Copy artifacts to product folder.
xcopy /Y .\src\sm_client\sfe\login.html .\product\sfe\
xcopy /Y .\src\sm_client\home.html .\product\sfe\

REM Restore backed up files
copy /Y .\src\sm_client\login.bak.html .\src\sm_client\login.html
del .\src\sm_client\login.bak.html
copy /Y .\src\sm_client\sfe\login.bak.html .\src\sm_client\sfe\login.html
del .\src\sm_client\sfe\login.bak.html
copy /Y .\src\sm_client\home.bak.html .\src\sm_client\home.html
del .\src\sm_client\home.bak.html

REM Tag app.js artifact with build info. 

IF "%~2" == ""  (call :CHash %date%%time%) else (call :CHash %~2)
goto :EOF

:CHash
set clientHash=%~1
echo "Build Date: $date $time scm hash: $clientHash"


REM Copy artifacts to java project and build. 
xcopy /Y/S dist\tipiframe "..\server\TipQABase\TipQAWeb\src\main\webapp\views\"
copy /Y product\sfe\login.html "..\server\TipQABase\TipQAWeb\src\main\webapp\sfe\"
copy /Y product\sfe\home.html "..\server\TipQABase\TipQAWeb\src\main\webapp\sfe\"
copy /Y dist\tipiframe\index.spa.html "..\server\TipQABase\TipQAWeb\src\main\webapp\sfe\"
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