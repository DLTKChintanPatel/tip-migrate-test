echo on
set serverHash=%~1
set clientHash=%~2
cd server\TipQABase

call mvn install:install-file -Dfile=.\TipQADataModel\lib\com\chilkatsoft\chilkat\9.5.0.71\chilkat-9.5.0.71.jar -DgroupId=com.chilkatsoft -DartifactId=chilkat -Dversion=9.5.0.71 -Dpackaging=jar

call mvn clean && call mvn compile && call mvn install -DserverHash=%serverHash% -DclientHash=%clientHash% -DexcludedFolders="asset/**, handheldasset/**, views/**"

cd TipQAWeb
call mvn antrun:run
cd ..

copy /B TipQAWeb\target\TipQAWeb.war ..\product\TipQAWeb.war
copy /B TipQAWeb\target\TipQAWeb_obf.war ..\sqm_installer\sm_installation_root\TipQAWeb.war
cd ..
cd sqm_installer
call builder-cli build TIPQA.xml --setvars project.outputDirectory=../product/
cd ..
cd TipQABase
