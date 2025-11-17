@echo off
rem =============================================================================
rem Tomcat Memory Configuration for TIP/Dela AI Assistant
rem =============================================================================
rem
rem This file should be copied to Tomcat's bin directory:
rem   Windows: C:\apache-tomcat-<version>\bin\setenv.bat
rem   Linux:   $CATALINA_HOME/bin/setenv.sh
rem
rem Tomcat automatically loads setenv.bat/setenv.sh on startup
rem =============================================================================

rem Dela AI document indexing requires increased memory for DGPT embeddings
set CATALINA_OPTS=-Xms512m -Xmx2048m -XX:MaxMetaspaceSize=512m

rem Optional: Enable GC logging for debugging memory issues
rem set CATALINA_OPTS=%CATALINA_OPTS% -Xlog:gc*:file=logs/gc.log:time,uptime:filecount=5,filesize=10M

rem Optional: Use G1 Garbage Collector for large heaps (recommended for production)
rem set CATALINA_OPTS=%CATALINA_OPTS% -XX:+UseG1GC -XX:MaxGCPauseMillis=200

echo TIP/Dela Memory Configuration: Xms=512MB, Xmx=2048MB
