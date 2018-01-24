echo on
set serverHash=%~1
set clientHash=%~2
cd source\TipQABase

call mvn install:install-file -Dfile=.\TipQADataModel\lib\com\chilkatsoft\chilkat\9.5.0.71\chilkat-9.5.0.71.jar -DgroupId=com.chilkatsoft -DartifactId=chilkat -Dversion=9.5.0.71 -Dpackaging=jar

call mvn clean && call mvn compile && call mvn install -DserverHash=%serverHash% -DclientHash=%clientHash%

cd TipQAWeb
call mvn antrun:run
cd ..

copy /B TipQAWeb\target\TipQAWeb_obf.war ..\product\TipQAWeb.war
copy /B ..\product\TipQAWeb.war ..\sfs_installer\sfs_installation_root
cd ..
cd sfs_installer
call builder-cli build TIPQA.xml --setvars project.outputDirectory=../product/
cd ..
cd TipQABase
