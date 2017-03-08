echo on
set serverHash=%~1
set clientHash=%~2

cd TipQABase

call mvn install:install-file -Dfile=.\TipQADataModel\lib\com\chilkatsoft\chilkat\9.5.0\chilkat-9.5.0.jar -DgroupId=com.chilkatsoft -DartifactId=chilkat -Dversion=9.5.0 -Dpackaging=jar

call mvn clean && call mvn compile && call mvn install -DserverHash=%serverHash% -DclientHash=%clientHash%

cd ..

