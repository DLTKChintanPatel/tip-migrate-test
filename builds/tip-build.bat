REM build iframe to dist/tipiframe and copy to source views folder for packaging in the WAR file.   
echo on
Echo "TeamCity SQM Build version : " %DATE%
cd TIP\code\client

echo Starting license key update process...
echo %DXBuildKey%

if "%DXBuildKey%"=="" (
    echo ERROR: License key environment variable is not set!
    exit /b 1
)

set "licenseFile=.\src\sm_client\devextreme-license.ts"

if not exist "%licenseFile%" (
    echo ERROR: License file does not exist at: %licenseFile%
	echo Current directory is: %CD%
    exit /b 1
)

(
    echo // Auto-generated license file - DO NOT MODIFY
    echo export const licenseKey = '%DXBuildKey%';
) > "%licenseFile%"

if errorlevel 1 (
    echo ERROR: Failed to write license file
    exit /b 1
) else (
    echo Successfully updated license file at: %licenseFile%
    type "%licenseFile%"
)

call npm install --force
REM Fail the build if npm install fails - a broken node_modules would produce a broken client build.
if %errorlevel% neq 0 exit /b %errorlevel%

REM Make backups of files that need to change for production build. 
copy /Y .\src\sm_client\login.html .\src\sm_client\login.bak.html
copy /Y .\src\sm_client\sfe\login.html .\src\sm_client\sfe\login.bak.html
copy /Y .\src\sm_client\home.html .\src\sm_client\home.bak.html
copy /Y .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.html .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.bak.html
copy /Y .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.bak.appcache
copy /Y .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.html .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.bak.html

REM To make a production build, references to localhost need to be removed. 
powershell -command "& {(Get-Content .\src\sm_client\login.html) | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/sm/login''', 'ajax(''/TipQAWeb/sm/login'''} | Set-Content .\src\sm_client\login.html}"
powershell -command "& {(Get-Content .\src\sm_client\sfe\login.html) | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/sm/login''', 'ajax(''/TipQAWeb/sm/login'''} | Set-Content .\src\sm_client\sfe\login.html}"
powershell -command "& {(Get-Content .\src\sm_client\home.html)  | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/authorize''', 'ajax(''/TipQAWeb/authorize'''} | Set-Content .\src\sm_client\home.html}"
powershell -command "& {(Get-Content .\src\sm_client\home.html) | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/sqm/getUser''', 'ajax(''/TipQAWeb/sqm/getUser'''} | Set-Content .\src\sm_client\home.html}"
powershell -command "& {(Get-Content .\src\sm_client\home.html) | ForEach-Object { $_ -replace 'ajax\(''http://localhost:8080/TipQAWeb/getLanguageBasedOnPreference''', 'ajax(''/TipQAWeb/getLanguageBasedOnPreference'''} | Set-Content .\src\sm_client\home.html}"
powershell -command "& {(Get-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.html)  | ForEach-Object { $_ -replace 'assets', 'TipQAWeb/views/assets'} | Set-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineAuditFallback.html}"
powershell -command "& {(Get-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache)  | ForEach-Object { $_ -replace 'assets', 'TipQAWeb/views/assets'} | Set-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache}"
powershell -command "& {(Get-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache)  | ForEach-Object { $_ -replace 'images', 'TipQAWeb/views/images'} | Set-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache}"
powershell -command "& {(Get-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache)  | ForEach-Object { $_ -replace 'offlineAuditFallback.html', '/TipQAWeb/views/offlineAuditFallback.html'} | Set-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache}"
powershell -command "& {(Get-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache)  | ForEach-Object { $_ -replace '/app/components/ipInspect/offlineIpInspect/offlineIpInspectFallback.html', '/TipQAWeb/views/offlineIpInspectFallback.html'} | Set-Content .\src\sm_client\app\components\auditProcess\offlineAudit\offlineCache.appcache}"
powershell -command "& {(Get-Content .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.html)  | ForEach-Object { $_ -replace 'assets', 'TipQAWeb/views/assets'} | Set-Content .\src\sm_client\app\components\ipInspect\offlineIpInspect\offlineIpInspectFallback.html}"

REM Build!
del /Q .\product\*
del /Q .\dist\*

echo %time%
call npm run build:production
REM Fail the build if the Angular compilation fails. Without this check a TypeScript error
REM would be silently ignored and a broken or empty dist would get packaged into the WAR.
if %errorlevel% neq 0 exit /b %errorlevel%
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

IF "%~2" == ""  (call :CHash %date%%time%) else (call :CHash %~1 %~2 %~3)
goto :EOF

:CHash
set clientHash=%~1
echo "Build Date: $date $time scm hash: $clientHash"

IF EXIST ..\server\TipQAWeb\src\main\webapp\views\main.* (
    del ..\server\TipQAWeb\src\main\webapp\views\main.* 
)

REM Copy artifacts to java project and build. 
xcopy /Y/S dist\tipiframe\browser "..\server\TipQAWeb\src\main\webapp\views\"
copy /Y product\sfe\login.html "..\server\TipQAWeb\src\main\webapp\sfe\"
copy /Y product\sfe\home.html "..\server\TipQAWeb\src\main\webapp\sfe\"
copy /Y dist\tipiframe\index.spa.html "..\server\TipQAWeb\src\main\webapp\sfe\"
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

rd /s /q "TipQAWeb\src\main\webapp\WEB-INF\database_scripts"
xcopy /s ..\..\database TipQAWeb\src\main\webapp\WEB-INF\database_scripts /e /i /Y 

REM Pre-install vendored JARs into the local Maven cache (.m2/repository) so Maven does not
REM attempt to resolve them from remote repositories. Without this step Maven falls through
REM to the Shibboleth repo after failing to find a .pom alongside the JAR in the local lib
REM folder, which causes a PKIX SSL failure on the build agent and a BUILD FAILURE.
call mvn install:install-file -Dfile=.\TipQAServices\lib\com\pd4ml\pd4mljava\3.10.7\pd4mljava-3.10.7.jar -DgroupId=com.pd4ml -DartifactId=pd4mljava -Dversion=3.10.7 -Dpackaging=jar
call mvn install:install-file -Dfile=.\TipQAServices\lib\com\habarisoft\ScroogeXHTML\6.5.0\ScroogeXHTML-6.5.0.jar -DgroupId=com.habarisoft -DartifactId=ScroogeXHTML -Dversion=6.5.0 -Dpackaging=jar
REM sourcehansans is a font JAR vendored in TipQADataModel/lib. It was missing from this
REM pre-install block causing the same PKIX fallback failure as described above.
call mvn install:install-file -Dfile=.\TipQADataModel\lib\com\sourcehansans\sourcehansans\1.0.01\sourcehansans-1.0.01.jar -DgroupId=com.sourcehansans -DartifactId=sourcehansans -Dversion=1.0.01 -Dpackaging=jar

del .\TipQAWeb\src\main\webapp\WEB-INF\web.xml
copy /B .\TipQAWeb\src\main\webapp\WEB-INF\web.xml.prod .\TipQAWeb\src\main\webapp\WEB-INF\web.xml

IF "%~1" == ""  (call :Hashes %date%%time% %date%%time% "Custom") else (call :Hashes %~1 %~2 %~3)
goto :EOF

:Hashes
set serverHash=%~1
set clientHash=%~2
set teamcityBuildNum=%~3
set CostpointViewCompatibleVersion=2.1
set OracleViewCompatibleVersion=1.4
call mvn clean && call mvn compile && call mvn install -DserverHash=%serverHash% -DclientHash=%clientHash% -DteamcityBuildNum=%teamcityBuildNum% -DCostpointViewCompatibleVersion=%CostpointViewCompatibleVersion% -DOracleViewCompatibleVersion=%OracleViewCompatibleVersion% -DexcludedFolders="asset/**, handheldasset/**"
REM Fail the build immediately if the main server build fails (compilation or test failures
REM will now be visible to TeamCity instead of being silently swallowed).
if %errorlevel% neq 0 exit /b %errorlevel%

cd TipQAWeb

call mvn antrun:run
REM Fail the build if ProGuard obfuscation fails.
if %errorlevel% neq 0 exit /b %errorlevel%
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
if %errorlevel% neq 0 exit /b %errorlevel%
cd ..
copy /B DBUpdaterApplication\target\DB-Updater.jar ..\..\..\builds\product\DB-Updater.jar
copy /B DBUpdaterApplication\target\DB-Updater.jar ..\..\..\builds\build_root\DB-Updater.jar

cd ..
cd CleanDBTool\CleanDBToolApplication
call mvn clean && call mvn compile && call mvn install -DserverHash=%serverHash% -DclientHash=%clientHash%
if %errorlevel% neq 0 exit /b %errorlevel%
cd ..
copy /B CleanDBToolApplication\target\CleanDB-Tool.jar ..\..\..\builds\product\CleanDB-Tool.jar
copy /B CleanDBToolApplication\target\CleanDB-Tool.jar ..\..\..\builds\build_root\CleanDB-Tool.jar

cd ..\CryptoUtility
call mvn clean && call mvn compile && call mvn install
if %errorlevel% neq 0 exit /b %errorlevel%
copy /B target\CryptoUtility.jar ..\product\CryptoUtility.jar
copy /B target\CryptoUtility.jar ..\..\..\builds\build_root\CryptoUtility.jar

cd ..
cd SQLViewUtilty\SQLViewUtiltyApplication
call mvn clean && call mvn compile
if %errorlevel% neq 0 exit /b %errorlevel%
call mvn antrun:run -DCostpointViewCompatibleVersion=%CostpointViewCompatibleVersion% -DOracleViewCompatibleVersion=%OracleViewCompatibleVersion%
if %errorlevel% neq 0 exit /b %errorlevel%
call mvn install -DserverHash=%serverHash% -DclientHash=%clientHash% -DCostpointViewCompatibleVersion=%CostpointViewCompatibleVersion% -DOracleViewCompatibleVersion=%OracleViewCompatibleVersion%
if %errorlevel% neq 0 exit /b %errorlevel%
cd ..
copy /B SQLViewUtiltyApplication\target\SQLViewUtility.jar ..\..\..\builds\product\SQLViewUtility.jar
copy /B SQLViewUtiltyApplication\target\SQLViewUtility.jar ..\..\..\builds\build_root\SQLViewUtility.jar
copy /B SQLViewUtiltyApplication\target\TIPQAcpupdatesV21.zip ..\..\..\builds\product\TIPQAcpupdatesV21.zip

cd ..
cd ..
cd ..
cd builds

REM xcopy /s \\hq1fsprd1vs\DeltekProducts\TIP\Help\Multimedia tipqa-help\helpDoc\WHP\Content\Resources\Multimedia /e /i /Y 
xcopy /s \\hq1fsprd1vs\DeltekProducts\TIP\Help\tipqa-help tipqa-help /e /i /Y 
REM zip -r -p tipqa-help.zip tipqa-help
7z a tipqa-help.zip tipqa-help
REM local Build change to 7z a 
copy /B tipqa-help.zip build_root\tipqa-help.zip
copy /B tipqa-help.zip product\tipqa-help.zip
del .\tipqa-help.zip

xcopy /s \\hq1fsprd1vs\DeltekProducts\TIP\Operations\thirdparty\tomcat10\apache-tomcat.zip build_root\apache-tomcat.zip* /Y


call builder-cli build TIPQA.xml windows-x64 --setvars project.outputDirectory=product/ project.version="10.20"

del .\build_root\apache-tomcat.zip


cd product
REM mkdir domainXmlFiles
REM mkdir dbupdater
REM icacls domainXmlFiles /grant Everyone:F
REM icacls dbupdater /grant Everyone:F 
REM icacls TipQAWeb /grant Everyone:F 
REM zip -r -p TipQAApplication.zip  TipQAWeb domainXmlFiles dbupdater DB-Updater.jar TipQAWeb.war tipqa-help.zip
REM RMDIR /S /Q  .\dbupdater .\domainXmlFiles .\TipQAWeb
del .\tipqa-help.zip

goto :EOF