SFS Phase 1

Last update 5.13.16 by jpc. 

Web Install steps:

Make sure GIT is installed.  Many of the programs like Java, Tomcat, node, etc. are in the dependencies repository in GIT.

Install Java8 JDK 1.8u60 from the dependencies repository in GIT.  The path is \SOUP\java\1.8\jdk-8u60-windows-x64.exe.  Make sure this is the version of Java that is default on the system.

Next set these environment variables:
	Set JAVA_HOME to the JDK 1.8u60 folder. Ex: C:\Program Files\Java\jdk1.8.0_60
	Set JRE_HOME to the JRE 1.8u60 folder. Ex: C:\Program Files\Java\jre1.8.0_60

Install Tomcat 8
	Install at C:\tomcat8.  Not program files because of windows security problems. 
	setup datasource in the \conf\context.xml file.
		In the tomcat install /conf folder there is a file called “context.xml”.  It’s not a large file.At the end of the file there is a line that says :
		</Context>

		This text block below needs to be inserted in the context.xml file just before that last line.

						<Resource name="jdbc/tipqa"
										  auth="Container"
										  type="javax.sql.DataSource"
										  driverClassName="oracle.jdbc.driver.OracleDriver"
										  url="jdbc:oracle:thin:@ora12c:1521:ORA12C"
										  username="test_77"
										  password="test_77"
										  maxTotal="50"
										  maxIdle="10"
										  maxWaitMillis="-1"/>

		It doesn’t really matter where in the file this block above goes, but as long as it’s inbetween <Context> and </Context>.   
		
Install Netbeans 8.
	Do not select a server like glassfish or tomcat
	setup a server in Netbeans as the tomcat8 you installed before.  Just point to the folder. 
	setup administrator  admin/admin.  Allow it to create the account if it doesn't exist. 
	
Fix Netbeans Tomcat setup issue in catalina.bat. 
	apply these changes to your new bin/catalina.bat.
	from
	:noJuliConfig
	set "JAVA_OPTS=%JAVA_OPTS% %LOGGING_CONFIG%"

	..

	:noJuliManager
	set "JAVA_OPTS=%JAVA_OPTS% %LOGGING_MANAGER%"
	to
	:noJuliConfig
	set JAVA_OPTS=%JAVA_OPTS% %LOGGING_CONFIG%

	.. 

	:noJuliManager
	set JAVA_OPTS=%JAVA_OPTS% %LOGGING_MANAGER%
	
Download and install Visual Studio Code for Windows.  

Install cmder mini. http://cmder.net/ unzip into folder c:\tools\cmder\ and create desktop shortcut.  Then set short cut to run as administrator.  When cmder runs then open another terminal, this terminal will be in administrator mode.  If cmder is started, stop it.

install Node.js LTS windows 64bit msi.  

restart cmder.
Use cmder in administrator mode for the following actions:

install chocolately using powershell commands. 
   "@powershell -NoProfile -ExecutionPolicy Bypass -Command "iex ((new-object net.webclient).DownloadString('https://chocolatey.org/install.ps1'))" && SET PATH=%PATH%;%ALLUSERSPROFILE%\chocolatey\bin"

Install python2
	use command "choco install python2" 
	Setup environment variable: SET PYTHON=C:\tools\python2\python.exe

Download and install CL.exe (Visual C++ Compiler).  Download the 64bit version.  Link may auto download the arm version.
https://www.microsoft.com/en-us/download/confirmation.aspx?id=40784

Navigate to the iframe folder.
	
Install Node and JSPM modules:
npm install -g jspm
jspm registry config github.  tipqa/Tiptech123
npm install -g gulp
npm install node-sass -g
npm install
jspm install


=================================================================================================================================	
OLD install global modules with npm:
npm install jspm gulp
npm install -g npm@latest
npm install -g jspm
npm install
	Entered in TIPQA GitHub credientals because of rate limit reached.  tipqa/Tiptech123
jspm install - g
npm install gulp -g


Bill's Machine 5/5/16:
npm install jspm gulp
npm install --save-dev, entered in TIPQA GitHub credientals.
npm install jspm --save-dev
jspm doesn't work even after restart of cmder
npm install -g jspm
jspm install
npm install gulp --save-dev
npm install -g gulp
gulp works, but I can go to node_modules\ and run gulp.

So consolidated steps are:
npm install -g jspm
npm install -g gulp
npm install --save-dev, entered in TIPQA GitHub credientals. tipqa/Tiptech123
jspm install




