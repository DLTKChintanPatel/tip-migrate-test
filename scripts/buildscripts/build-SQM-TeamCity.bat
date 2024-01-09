echo on
cd server\TipQABase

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
set CostpointViewCompatibleVersion=1.6
set OracleViewCompatibleVersion=1.1
call mvn clean && call mvn compile && call mvn install -DserverHash=%serverHash% -DclientHash=%clientHash% -DteamcityBuildNum=%teamcityBuildNum% -DCostpointViewCompatibleVersion=%CostpointViewCompatibleVersion% -DOracleViewCompatibleVersion=%OracleViewCompatibleVersion% -DexcludedFolders="asset/**, handheldasset/**"

cd TipQAWeb

call mvn antrun:run
cd ..

copy /B TipQAWeb\target\TipQAWeb.war ..\product\TipQAWeb.war
copy /B TipQAWeb\target\TipQAWeb_obf.war ..\product\TipQAWeb_obf.war
copy TipQAWeb\target\obfuscateusage.txt ..\product\obfuscateusage.txt
copy TipQAWeb\target\mappingfile.txt ..\product\mappingfile.txt
copy /B TipQAWeb\target\TipQAWeb.war ..\sqm_installer\sm_installation_root\TipQAWeb.war


MKDIR ..\product\TipQAWeb\WEB-INF\database_scripts
xcopy /s TipQAWeb\target\TipQAWeb\WEB-INF\database_scripts ..\product\TipQAWeb\WEB-INF\database_scripts
MKDIR ..\product\TipQAWeb\WEB-INF\lib
icacls ..\product\TipQAWeb\WEB-INF\lib /grant Everyone:F
xcopy /s TipQAWeb\target\TipQAWeb\WEB-INF\lib ..\product\TipQAWeb\WEB-INF\lib


cd ..
cd DbUpdater\DBUpdaterApplication
call mvn clean && call mvn compile && call mvn install -DserverHash=%serverHash% -DclientHash=%clientHash%
cd ..
copy /B DBUpdaterApplication\target\DB-Updater.jar ..\product\DB-Updater.jar
copy /B DBUpdaterApplication\target\DB-Updater.jar ..\sqm_installer\sm_installation_root\DB-Updater.jar

cd ..
cd CleanDBTool\CleanDBToolApplication
call mvn clean && call mvn compile && call mvn install -DserverHash=%serverHash% -DclientHash=%clientHash%
cd ..
copy /B CleanDBToolApplication\target\CleanDB-Tool.jar ..\product\CleanDB-Tool.jar
copy /B CleanDBToolApplication\target\CleanDB-Tool.jar ..\sqm_installer\sm_installation_root\CleanDB-Tool.jar

cd ..\CryptoUtility
call mvn clean && call mvn compile && call mvn install
copy /B target\CryptoUtility.jar ..\product\CryptoUtility.jar
copy /B target\CryptoUtility.jar ..\sqm_installer\sm_installation_root\CryptoUtility.jar

cd ..
cd SQLViewUtilty\SQLViewUtiltyApplication
call mvn clean && call mvn compile 
call mvn antrun:run -DCostpointViewCompatibleVersion=%CostpointViewCompatibleVersion% -DOracleViewCompatibleVersion=%OracleViewCompatibleVersion%
call mvn install -DserverHash=%serverHash% -DclientHash=%clientHash% -DCostpointViewCompatibleVersion=%CostpointViewCompatibleVersion% -DOracleViewCompatibleVersion=%OracleViewCompatibleVersion%
cd ..
copy /B SQLViewUtiltyApplication\target\SQLViewUtility.jar ..\product\SQLViewUtility.jar
copy /B SQLViewUtiltyApplication\target\SQLViewUtility.jar ..\sqm_installer\sm_installation_root\SQLViewUtility.jar
copy /B SQLViewUtiltyApplication\target\TIPQAcpupdatesV16.zip ..\product\TIPQAcpupdatesV16.zip

cd ..
xcopy /s \\hq1fsprd1vs\DeltekProducts\TIP\Help\Multimedia tipqa-help\helpDoc\WHP\Content\Resources\Multimedia /e /i /Y 
zip -r -p tipqa-help.zip tipqa-help
copy /B tipqa-help.zip .\sqm_installer\sm_installation_root\tipqa-help.zip
copy /B tipqa-help.zip .\product\tipqa-help.zip
del .\tipqa-help.zip
rmdir /s /q .\tipqa-help\helpDoc\WHP\Content\Resources\Multimedia

xcopy /s \\hq1fsprd1vs\DeltekProducts\TIP\Operations\thirdparty\tomcat\apache-tomcat.zip .\sqm_installer\sm_installation_root\apache-tomcat.zip* /Y

cd sqm_installer
call builder-cli build TIPQA.xml --setvars project.outputDirectory=../product/ project.version="10.18.0"
cd ..
REM md .\product\DBscripts
REM xcopy /s .\database_scripts\Done .\product\DBscripts
REM cd .\product\DBscripts
REM for /d %%a in (*) do (zip -r -p "%%~na.zip" ".\%%a\*")
REM RMDIR /S /Q .\oracle .\sqlserver

del .\apache-tomcat.zip

cd product
mkdir domainXmlFiles
mkdir dbupdater
icacls domainXmlFiles /grant Everyone:F
icacls dbupdater /grant Everyone:F 
icacls TipQAWeb /grant Everyone:F 
zip -r -p TipQAApplication.zip  TipQAWeb domainXmlFiles dbupdater DB-Updater.jar TipQAWeb.war tipqa-help.zip
RMDIR /S /Q  .\dbupdater .\domainXmlFiles .\TipQAWeb
del .\tipqa-help.zip
cd ..
cd ..
goto :EOF
