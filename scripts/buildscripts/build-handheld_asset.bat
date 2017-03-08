echo on
cd ..\..\TipQABase
call mvn install:install-file -Dfile=.\TipQADataModel\lib\com\chilkatsoft\chilkat\9.5.0\chilkat-9.5.0.jar -DgroupId=com.chilkatsoft -DartifactId=chilkat -Dversion=9.5.0 -Dpackaging=jar

call mvn clean && call mvn compile && call mvn install -DbuildNumber=10.0.0-HAM.03

cd TipQAWebProficy
rem call mvn antrun:run
cd ..

copy /B TipQAWebProficy\target\TipQAWebProficy.war ..\product\TipQAWebHandHeld.war
