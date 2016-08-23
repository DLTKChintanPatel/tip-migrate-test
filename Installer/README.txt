Instructions:
	BitRock uses an installation_root folder.  Inside this folder must exist the Tomcat 8 zip file, the TipQAPortal.war file, and the installation_root/icon folder in this repository.


TIPQA Portal Installer notes:

Restrictions:
1. HTTPS cannot be setup when using an existing tomcat instance.  I cannot be determined if SSL is already setup on the existing Tomcat instance. 

TIPQA Web use cases:

A. Jim wants to install TIPQA Web on his application server. After running the installer he expects the tomcat service to be started and after Tomcat has loaded the application, be able to navigate to his server and see the TIPQA login page.

B. Jim wants to uinstall TIPQA Web from his application server.  After running the uninstaller from the TIPQA Installation directory or in Add/Remove Program files (Control Panel) in Windows, he expects the installation folder to be deleted and the application removed from any pre-existing Tomcat instance. 

C. Jim wants to reinstall or upgrade TIPQA Web on his application server.  After running the TIPQA Web installer, the installer will prompt to uninstall the currently installed version.  Once that is done Jim re-enters the database configuration and any SSL setup data required.  The installer finishes copying files and Jim expects to be running the version installed. 

Unit testing cases:

1. Install TIPQA Web using Oracle, no HTTPS, and new Tomcat instance.  
2. Install TIPQA Web using HTTPS and a new Tomcat instance.
3. Reinstall TIPQA Web using SQL Server and no HTTPS.  
4. Reinstall TIPQA Web using Oracle and HTTPS.
5. Reinstall TIPQA Web using SQL Server and HTTPS.
6. Uninstall TIPQA Web when installed with new Tomcat instance
7. Install TIPQA Web using existing Tomcat instance. 
8. Uninstall TIPQA Web with an existing Tomcat instance.