echo on
cd ..\..\TipQABase
call mvn clean && call mvn compile && call mvn install
cd ..

del /Q product
mkdir product

copy /B TipQABase\TipQAPortal\target\TipQAPortal.war product\.
copy /B TipQABase\TipQAWebProficy\target\TipQAWebProficy.war product\.

xcopy /S /Y TipQABase\TipQADataModel\lib product\.

rem cd product