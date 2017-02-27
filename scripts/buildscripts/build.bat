echo on
cd ..\..\TipQABase
call mvn install:install-file -Dfile=.\TipQADataModel\lib\com\chilkatsoft\chilkat\9.5.0\chilkat-9.5.0.jar -DgroupId=com.chilkatsoft -DartifactId=chilkat -Dversion=9.5.0 -Dpackaging=jar

call mvn clean && call mvn compile && call mvn install

cd TipQAWeb
call mvn antrun:run
cd ..

del /Q product
mkdir product

copy /B TipQABase\TipQAPortal\target\TipQAPortal.war product\.
copy /B TipQABase\TipQAWebProficy\target\TipQAWebProficy.war product\.

xcopy /S /Y TipQABase\TipQADataModel\lib product\.

rem cd product