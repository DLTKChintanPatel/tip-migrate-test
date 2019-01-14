cd .\Jars
java -jar selenium-server-standalone-3.14.0.jar -role node -port 9123 -hub http://127.0.0.1:4444/grid/register -browser browserName=internetexplorer,maxInstances=12