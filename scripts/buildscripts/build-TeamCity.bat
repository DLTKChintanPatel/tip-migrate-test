echo on
cd ..\..\TipQABase
call mvn clean && call mvn compile && call mvn install

rem cd TipQaBase
rem call mvn clean && cd TipQADataModel && call mvn compile && call mvn install && cd .. && call mvn compile && call mvn install