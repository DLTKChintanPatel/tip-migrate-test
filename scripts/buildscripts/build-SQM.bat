echo on

cd TipQABase

REM mvn clean install -U

call ant -buildfile jasperBuild.xml

call mvn install:install-file -Dfile=.\TipQADataModel\lib\com\chilkatsoft\chilkat\9.5.0.71\chilkat-9.5.0.71.jar -DgroupId=com.chilkatsoft -DartifactId=chilkat -Dversion=9.5.0.71 -Dpackaging=jar

call mvn install:install-file -Dfile=.\TipQADataModel\lib\com\oracle\jdbc\ojdbc8\12.2.0.1\ojdbc8-12.2.0.1.jar -DgroupId=com.oracle.jdbc -DartifactId=ojdbc8 -Dversion=12.2.0.1 -Dpackaging=jar

call mvn clean && call mvn compile && call mvn install -U

cd TipQAWeb
REM call mvn antrun:run
cd ..

REM copy /B TipQAWeb\target\TipQAWeb_obf.war ..\product\TipQAWeb.war
copy /B TipQAWeb\target\TipQAWeb.war ..\product\TipQAWebSQM.war