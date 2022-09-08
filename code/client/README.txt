Suppler Management
  Update 6-Feb-18 by rjw
    - corrected "Install jspm and gulp modules"
  Update 25-Jan-18 by rjw
    - Corrected User/Pass in context.xml

  Update 4.6.17 by jpc. 


Web Install steps:
===============================================================================
If you have an iFrame or SFS/Handheld environment and want to build add Supplier Management, then use these steps.   

Install new version of GIT.  You can find this in U:\RoadToWeb\Tools\git
Install new vesrion of TortoiseGIT.  You can find this in U:\RoadToWeb\Tools\git
Install new version of Java - update 121.  You can find this in GIT: dependencies\SOUP\java\1.8\update 121
Install new version of NetBeans.  Then install plugins.  You can find this in GIT: dependencies\tools\web development\netbeans
Install new version of Node.  You can find this in GIT: dependencies\tools\web development\node\6.10.1
After cloining Supplier Management branch run these steps only in the SupplierManagement branch.  Don't run in iframe, SFS, or Handheld Asset Management.
Install new version of jspm. Open cmd as administrator and run this command "npm install jspm@0.16.53".
Update SASS for new Node. Open cmd as administrator and run this command "npm rebuild node-sass".
Update iframe (SM JavaScript source folder) packages.  Open cmd as administrator and run this command "npm install".

After building if node-sass still has an error, uninstall and re-install it.  "npm uninstall node-sass" then "npm install node-sass@ -g".

===============================================================================
For a NEW INSTALL, new computer or employee - meaning you don't have any web development setup, please follow these steps:

Make sure GIT is installed. You can find this in U:\RoadToWeb\Tools\git Many of the programs like Java, Tomcat, node, etc. are in the dependencies repository in GIT.

Install Java8 JDK 1.8u121 from the dependencies repository in GIT.  The path is \SOUP\java\1.8\update 121.  Make sure this is the version of Java that is default on the system.

Next set these environment variables:
	Set JAVA_HOME to the JDK 1.8u121 folder. Ex: C:\Program Files\Java\jdk1.8.0_121
	Set JRE_HOME to the JRE 1.8u121 folder. Ex: C:\Program Files\Java\jre1.8.0_121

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
										  username="test_710"
										  password="test_710"
										  maxTotal="50"
										  maxIdle="10"
										  maxWaitMillis="-1"/>

		It doesn’t really matter where in the file this block above goes, but as long as it’s inbetween <Context> and </Context>.   
		
Install Netbeans 8.
	You can find this in GIT: dependencies\tools\web development\netbeans
	Do not select a server like glassfish or tomcat
	setup a server in Netbeans as the tomcat8 you installed before.  Just point to the folder. 
	setup administrator  admin/admin.  Allow it to create the account if it doesn't exist. 
	Then install all plugins.  PMD, FindBugs and ESLint. 
	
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
	

install Node.js LTS windows 64bit msi.  You can find this in GIT: dependencies\tools\web development\node\

Use windows command prompt (cmd.exe) in Administrator mode.

install chocolately using powershell commands. 
   "@powershell -NoProfile -ExecutionPolicy Bypass -Command "iex ((new-object net.webclient).DownloadString('https://chocolatey.org/install.ps1'))" && SET PATH=%PATH%;%ALLUSERSPROFILE%\chocolatey\bin"

Install python2
	use command "choco install python2" 
	Setup environment variable: SET PYTHON=C:\tools\python2\python.exe

Download and install CL.exe (Visual C++ Compiler).  Download the 64bit version.  Link may auto download the arm version.
https://www.microsoft.com/en-us/download/confirmation.aspx?id=40784

Navigate to the iframe (javascript client) folder.
	
Install jspm and gulp modules:
------------------------------
jspm registry config github  (user: tipqa  pass: Tiptech123)
jspm i
npm install

############################# TESSERACT INFO STARTS #############################
Tesseractjs 
current version 2.1.1

To upgrade, please download latest tesseract.min.js, worker.min.js, tesseract-core.wasm.js and replace the files in the \iframe\src\sm_client\scripts and \server\TipQABase\TipQAWeb\src\main\webapp\views\scripts folder.

#############################  TESSERACT INFO ENDS  #############################
