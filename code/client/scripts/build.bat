REM build iframe app.js file and asset management asset.app.min.js. Last updated 1/25/17
rem echo off
cd ..
del /Q .\product\*
cd scripts\
echo %time%
call build-asset.bat
echo %time%
cd scripts\
call build-iframe.bat
cd "..\source\scripts\buildscripts"
call build.bat
cd "..\..\..\iframe"