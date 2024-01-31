REM build iframe to dist/tipiframe and copy to source views folder for packaging in the WAR file.   
echo on
Echo "TeamCity SQM Build version : " %DATE%
cd ..
cd code\client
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
copy /Y product\app.min.js "..\server\TipQAWeb\src\main\webapp\views\"
copy /Y product\styles\app.css "..\server\TipQAWeb\src\main\webapp\views\styles\"
copy /Y product\login.html "..\server\TipQAWeb\src\main\webapp\views\"
copy /Y product\home.html "..\server\TipQAWeb\src\main\webapp\views\"
copy /Y src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache "..\server\TipQAWeb\src\main\webapp\views\"
copy /Y src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.html "..\server\TipQAWeb\src\main\webapp\views\"
copy /Y src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.html "..\server\TipQAWeb\src\main\webapp\views\"

REM Restore backed up files for offline mode. 
copy /Y .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.bak.html .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.html
del .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.bak.html 
copy /Y .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.bak.appcache .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache
del .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.bak.appcache 
copy /Y .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.bak.html .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.html
del .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.bak.html 


REM Server
cd ..
cd server

xcopy /s ..\..\database TipQAWeb\src\main\webapp\WEB-INF\database_scripts /e /i /Y 

call mvn install:install-file -Dfile=.\TipQAServices\lib\com\pd4ml\pd4mljava\3.10.7\pd4mljava-3.10.7.jar -DgroupId=com.pd4ml -DartifactId=pd4mljava -Dversion=3.10.7 -Dpackaging=jar
call mvn install:install-file -Dfile=.\TipQAServices\lib\com\habarisoft\ScroogeXHTML\6.5.0\ScroogeXHTML-6.5.0.jar -DgroupId=com.habarisoft -DartifactId=ScroogeXHTML -Dversion=6.5.0 -Dpackaging=jar

del .\TipQAWeb\src\main\webapp\WEB-INF\web.xml
copy /B .\TipQAWeb\src\main\webapp\WEB-INF\web.xml.prod .\TipQAWeb\src\main\webapp\WEB-INF\web.xml

IF "%~1" == ""  (call :Hashes %date%%time% %date%%time% "Custom") else (call :Hashes %~1 %~2 %~3)
goto :EOF

:Hashes
set serverHash=%~1
set clientHash=%~2
set teamcityBuildNum=%~3
set CostpointViewCompatibleVersion=1.5
set OracleViewCompatibleVersion=1.1
call mvn clean && call mvn compile && call mvn install -DserverHash=%serverHash% -DclientHash=%clientHash% -DteamcityBuildNum=%teamcityBuildNum% -DCostpointViewCompatibleVersion=%CostpointViewCompatibleVersion% -DOracleViewCompatibleVersion=%OracleViewCompatibleVersion% -DexcludedFolders="asset/**, handheldasset/**"

cd TipQAWeb

call mvn antrun:run
cd ..

MKDIR ..\..\builds\product

copy /B TipQAWeb\target\TipQAWeb.war ..\..\builds\product\TipQAWeb.war
copy /B TipQAWeb\target\TipQAWeb_obf.war ..\..\builds\product\TipQAWeb_obf.war
copy TipQAWeb\target\obfuscateusage.txt ..\..\builds\product\obfuscateusage.txt
copy TipQAWeb\target\mappingfile.txt ..\..\builds\product\mappingfile.txt
copy /B TipQAWeb\target\TipQAWeb.war ..\..\builds\build_root\TipQAWeb.war


REM MKDIR ..\..\builds\product\TipQAWeb\WEB-INF\database_scripts
REM xcopy /s ..\..\database ..\..\builds\product\TipQAWeb\WEB-INF\database_scripts
REM MKDIR ..\..\builds\product\TipQAWeb\WEB-INF\lib
REM icacls ..\..\builds\product\TipQAWeb\WEB-INF\lib /grant Everyone:F
REM xcopy /s TipQAWeb\target\TipQAWeb\WEB-INF\lib ..\..\builds\product\TipQAWeb\WEB-INF\lib


cd ..
cd tools\DbUpdater\DBUpdaterApplication
call mvn clean && call mvn compile && call mvn install -DserverHash=%serverHash% -DclientHash=%clientHash%
cd ..
copy /B DBUpdaterApplication\target\DB-Updater.jar ..\..\..\builds\product\DB-Updater.jar
copy /B DBUpdaterApplication\target\DB-Updater.jar ..\..\..\builds\build_root\DB-Updater.jar

cd ..
cd CleanDBTool\CleanDBToolApplication
call mvn clean && call mvn compile && call mvn install -DserverHash=%serverHash% -DclientHash=%clientHash%
cd ..
copy /B CleanDBToolApplication\target\CleanDB-Tool.jar ..\..\..\builds\product\CleanDB-Tool.jar
copy /B CleanDBToolApplication\target\CleanDB-Tool.jar ..\..\..\builds\build_root\CleanDB-Tool.jar

cd ..
cd SQLViewUtilty\SQLViewUtiltyApplication
call mvn clean && call mvn compile 
call mvn antrun:run -DCostpointViewCompatibleVersion=%CostpointViewCompatibleVersion% -DOracleViewCompatibleVersion=%OracleViewCompatibleVersion%
call mvn install -DserverHash=%serverHash% -DclientHash=%clientHash% -DCostpointViewCompatibleVersion=%CostpointViewCompatibleVersion% -DOracleViewCompatibleVersion=%OracleViewCompatibleVersion%
cd ..
copy /B SQLViewUtiltyApplication\target\SQLViewUtility.jar ..\..\..\builds\product\SQLViewUtility.jar
copy /B SQLViewUtiltyApplication\target\SQLViewUtility.jar ..\..\..\builds\build_root\SQLViewUtility.jar
copy /B SQLViewUtiltyApplication\target\TIPQAcpupdatesV15.zip ..\..\..\builds\product\TIPQAcpupdatesV15.zip

cd ..
cd ..
cd ..
cd builds

xcopy /s \\hq1fsprd1vs\DeltekProducts\TIP\Help\Multimedia tipqa-help\helpDoc\WHP\Content\Resources\Multimedia /e /i /Y 
zip -r -p tipqa-help.zip tipqa-help
REM local Build change to 7z a 
copy /B tipqa-help.zip build_root\tipqa-help.zip
copy /B tipqa-help.zip product\tipqa-help.zip
del .\tipqa-help.zip
rmdir /s /q .\tipqa-help\helpDoc\WHP\Content\Resources\Multimedia

xcopy /s \\hq1fsprd1vs\DeltekProducts\TIP\Operations\thirdparty\tomcat\apache-tomcat.zip build_root\apache-tomcat.zip* /Y


call builder-cli build TIPQA.xml --setvars project.outputDirectory=product/ project.version="10.18.0"

del .\build_root\apache-tomcat.zip


cd product
mkdir domainXmlFiles
mkdir dbupdater
icacls domainXmlFiles /grant Everyone:F
icacls dbupdater /grant Everyone:F 
REM icacls TipQAWeb /grant Everyone:F 
REM zip -r -p TipQAApplication.zip  TipQAWeb domainXmlFiles dbupdater DB-Updater.jar TipQAWeb.war tipqa-help.zip
RMDIR /S /Q  .\dbupdater .\domainXmlFiles .\TipQAWeb
del .\tipqa-help.zip

goto :EOF