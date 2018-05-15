echo off
REM setlocal enabledelayedexpansion
echo "PASSED PARAMETER IS : " %1

SET BUILD_TYPE=%1

IF [%BUILD_TYPE%] EQU [] (
 SET BUILD_TYPE="SQM"
 )
ECHO "PASSED PARAMETER IS : " %BUILD_TYPE%


	SET root_dir=%~dp0\..\..

	cd %root_dir%\TipQABase

	WHERE /Q ant
	SET ISANTLOCATED=%ERRORLEVEL%
	
	WHERE /Q builder-cli
	SET ISBITROCKLOCATED=%ERRORLEVEL%
	
	WHERE /Q mvn
	SET ISMVNLOCATED=%ERRORLEVEL%	
		
	IF %ISANTLOCATED% NEQ 0 (
		ECHO "\n ANT NOT AVAILABLE IN PATH. HENCE NOT COMPILING JASPERFILES"
	) ELSE (
		call ant -buildfile .\TipQAWeb\jasperBuild.xml
	)

	IF %ISMVNLOCATED% NEQ 0 (
		ECHO "\n MAVEN NOT AVAILABLE IN PATH. HENCE NOT COMPILING JAVA FILES AND EXITING..."
	) ELSE (
		call mvn install:install-file -Dfile=.\TipQADataModel\lib\com\chilkatsoft\chilkat\9.5.0.71\chilkat-9.5.0.71.jar -DgroupId=com.chilkatsoft -DartifactId=chilkat -Dversion=9.5.0.71 -Dpackaging=jar

		call mvn install:install-file -Dfile=.\TipQADataModel\lib\com\oracle\jdbc\ojdbc8\12.2.0.1\ojdbc8-12.2.0.1.jar -DgroupId=com.oracle.jdbc -DartifactId=ojdbc8 -Dversion=12.2.0.1 -Dpackaging=jar

		call mvn clean && call mvn compile && call mvn install -U

		cd %root_dir%\TipQABase\TipQAWeb

		call mvn antrun:run
		
		IF [%BUILD_TYPE%] EQU ["SQM"] (
			copy /B %root_dir%\TipQABase\TipQAWeb\target\TipQAWeb_obf.war %root_dir%\product\TipQAWebSQM.war
			copy /B %root_dir%\TipQABase\TipQAWeb\target\TipQAWeb.war %root_dir%\product\TipQAWebSQM_unobf.war
			copy /B %root_dir%\product\TipQAWebSQM.war %root_dir%\sqm_installer\sm_installation_root\TipQAWebSQM.war
			cd %root_dir%\sqm_installer
			
			IF %ISBITROCKLOCATED% NEQ 0 (
				ECHO "\n BIT ROCK INSTALLBUILDER IS NOT AVAILABLE IN PATH. HENCE NOT PREPARING INSTALLER"
			) ELSE (
				call builder-cli build TIPQA.xml --setvars project.outputDirectory=../product/
			)
		) ELSE (
			copy /B %root_dir%\TipQABase\TipQAWeb\target\TipQAWeb_obf.war %root_dir%\product\TipQAWeb.war
			copy /B %root_dir%\TipQABase\TipQAWeb\target\TipQAWeb.war %root_dir%\product\TipQAWeb_unobf.war
		)
	)
	cd %root_dir%
	

REM cd ..\..\TipQABase
REM call mvn install:install-file -Dfile=.\TipQADataModel\lib\com\chilkatsoft\chilkat\9.5.0.71\chilkat-9.5.0.71.jar -DgroupId=com.chilkatsoft -DartifactId=chilkat -Dversion=9.5.0.71 -Dpackaging=jar

REM call mvn clean && call mvn compile && call mvn install

REM cd TipQAWeb
REM call mvn antrun:run
REM cd ..

REM copy /B TipQAWeb\target\TipQAWeb_obf.war ..\product\TipQAWebSQM.war
REM copy /B ..\product\TipQAWebSQM.war ..\sqm_installer\sm_installation_root
REM cd ..
REM cd sqm_installer
REM call builder-cli build TIPQA.xml --setvars project.outputDirectory=../product/
REM cd ..
REM cd TipQABase
