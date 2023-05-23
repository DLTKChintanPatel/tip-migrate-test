REM build iframe to dist/tipiframe and copy to source views folder for packaging in the WAR file.   
echo on
Echo "TeamCity SQM Build version : " %DATE%
cd iframe

rmdir node_modules /S /Q

call npm install

