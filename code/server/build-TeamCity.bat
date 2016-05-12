cd TipQaBase
call mvn clean && cd TipQADataModel && call mvn compile && call mvn install && cd .. && call mvn compile && call mvn install