echo on

cd source\TipQABase

call mvn clean && call mvn compile && call mvn install

cd TipQAWeb
call mvn antrun:run
cd ..

copy /B TipQAWeb\target\TipQAWeb_obf.war ..\product\TipQAWeb.war
