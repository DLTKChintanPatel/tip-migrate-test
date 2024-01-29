Web Install steps:

Make sure GIT is installed.  Many of the programs and tools we will use, e.g. Java, Tomcat, node, etc. are in the dependencies repository in GIT.

Install Java8 JDK 1.8u60 from the dependencies repository in GIT.  The path is \SOUP\java\1.8\jdk-8u60-windows-x64.exe.  Make sure this is the version of Java that is default on the system.

Next set these environment variables:
	Set JAVA_HOME to the JDK 1.8u60 folder. Ex: C:\Program Files\Java\jdk1.8.0_60
	Set JRE_HOME to the JRE 1.8u60 folder. Ex: C:\Program Files\Java\jre1.8.0_60

Install Tomcat 8
	Install at C:\tomcat8.  Not in the "program files" folder because of windows security issues. 
	setup datasource in the \conf\context.xml file:
		In the tomcat install /conf folder there is a file called “context.xml”.  At the end of the file there is a line with an end tag: </Context>

		This text block below needs to be inserted in the context.xml file just before that last line. 
		It doesn’t really matter where in the file this block above goes, but as long as it’s inbetween <Context> and </Context>.

			<Resource name="jdbc/tipqa"
							  auth="Container"
							  type="javax.sql.DataSource"
							  driverClassName="oracle.jdbc.driver.OracleDriver"
							  url="jdbc:oracle:thin:@ora12c:1521:ORA12C"
							  username="test_79"
							  password="test_79"
							  maxTotal="50"
							  maxIdle="10"
							  maxWaitMillis="-1"/>

		   		
Install Netbeans 8.
	Do not select a server like glassfish or tomcat.
	Setup a server in Netbeans as the tomcat8 you installed before.  Just point to the folder. 
	Setup administrator  admin/admin.  Allow it to create the account if it doesn't exist. 
	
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

install Node.js from the GIT dependencies repository.  The path is tools\web development\node\node-v4.4.4-x64.msi

restart cmder.
Use cmder in administrator mode for the following actions:

install chocolately using powershell commands. 
   "@powershell -NoProfile -ExecutionPolicy Bypass -Command "iex ((new-object net.webclient).DownloadString('https://chocolatey.org/install.ps1'))" && SET PATH=%PATH%;%ALLUSERSPROFILE%\chocolatey\bin"

Install python2
	use command "choco install python2" 
	Setup environment variable: SET PYTHON=C:\tools\python2\python.exe

Download and install CL.exe (Visual C++ Compiler).  Download the 64bit version.  Link may auto-download the arm version.
https://www.microsoft.com/en-us/download/confirmation.aspx?id=40784

Navigate to the iframe folder.
	
Use the following commands to install npm and JSPM modules:
npm install -g jspm
jspm registry config github  [credientals are: tipqa/Tiptech123]
npm install -g gulp
npm install
jspm install




