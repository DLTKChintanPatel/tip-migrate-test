echo on

cd ..\..\TipQABase

call mvn install:install-file -Dfile=.\TipQADataModel\lib\com\chilkatsoft\chilkat\9.5.0.71\chilkat-9.5.0.71.jar -DgroupId=com.chilkatsoft -DartifactId=chilkat -Dversion=9.5.0.71 -Dpackaging=jar

call mvn install:install-file -Dfile=.\TipQADataModel\lib\com\oracle\jdbc\ojdbc8\12.2.0.1\ojdbc8-12.2.0.1.jar -DgroupId=com.oracle.jdbc -DartifactId=ojdbc8 -Dversion=12.2.0.1 -Dpackaging=jar

call mvn clean && call mvn compile && call mvn install -U -DserverHash=%serverHash% -DclientHash=%clientHash%

cd TipQAWeb

rem call mvn antrun:run
cd ..\..

del /S /Q product
mkdir product

rem copy /B TipQABase\TipQAPortal\target\TipQAPortal.war product\.
copy /B TipQABase\TipQAWebProficy\target\TipQAWebProficy.war product\.
echo "XCopying files"
xcopy /S /Y TipQABase\TipQADataModel\lib product\.

rem cd product