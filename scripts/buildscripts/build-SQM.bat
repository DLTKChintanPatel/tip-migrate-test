echo on

cd TipQABase

call ant -buildfile jasperBuild.xml

call mvn install:install-file -Dfile=.\TipQADataModel\lib\com\chilkatsoft\chilkat\9.5.0\chilkat-9.5.0.jar -DgroupId=com.chilkatsoft -DartifactId=chilkat -Dversion=9.5.0 -Dpackaging=jar

call mvn clean && call mvn compile && call mvn install

cd TipQAWeb
REM call mvn antrun:run
cd ..

REM copy /B TipQAWeb\target\TipQAWeb_obf.war ..\product\TipQAWeb.war
copy /B TipQAWeb\target\TipQAWeb.war ..\product\TipQAWebSQM.war