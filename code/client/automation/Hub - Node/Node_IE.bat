cd C:\Jars
java -jar selenium-server-standalone-3.14.0.jar -role node -port 9123 -hub http://10.0.0.222:4444/grid/register -browser browserName=internetexplorer,maxInstances=12