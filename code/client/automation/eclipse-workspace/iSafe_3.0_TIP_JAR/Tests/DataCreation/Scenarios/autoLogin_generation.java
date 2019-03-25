package DataCreation.Scenarios;

import DataCreation.pages.LoginID_Tabs;
import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.SupplierManagementModule.SupplierManagement;

public class autoLogin_generation extends ApplicationKeywords {
	AccessControl ac;
	BaseClass obj;
	Login_Logout login_logout;
	LoginID_Tabs loginTabs;
	SupplierManagement sManagement;

	public autoLogin_generation(BaseClass obj) {
		// TODO Auto-generated constructor stub
		super(obj);
		this.obj = obj;
	}

	public void autoLogin_Generation()
	{
		ac = new AccessControl(obj);
		loginTabs = new LoginID_Tabs(obj);
		sManagement = new SupplierManagement(obj);
		/*login("admin", "admin");*/
		clickOnSideTab("Access Control");
		clickOnModalTab("Login ID");
		clickOnConfigurationButton("New", "pageContent");
		String time = timeStampdd_HH_MM();
		time = "u_"+time+"";
		//ac.enterQueryDetails("Login ID", "time");
		loginTabs.loginTab_FieldEntry("Login ID", time);
		//clickOnConfigurationButton("Save", "pageContent");
		clickOnTab("Security Group List");
		clickOnConfigurationButton("New", "reporting");
		clickOnButton("Query");
		sManagement.singleClickOnSuppilerMasterExistingRow("Security Group", "SUPERUSER", "securityGroupFindFormGridContainer");
		ac.clickOnOkButtonForFindProject("findSecurityGroupQueryResult","Ok");
		clickOnConfigurationButton("Save", "pageContent");
		loginTabs.popupEntries("Enter Your Password", "admin");
		loginTabs.popupEntries("New Password", time);
		loginTabs.popupEntries("Re-enter Password", time);
		// Comment : Ok particular for Security GroupList
		
		ac.clickOnOkButtonForFindProject("modifyPassword","Ok");
		loginTabs.popupMessageVerification("Password has been successfully changed.");
		ac.clickOnOkButtonForFindProject("successUpdate","Ok");
		
		
		if(ac.testFailure || obj.testFailure || loginTabs.testFailure || sManagement.testFailure) {
			this.testFailure = true;
		}
		
	}

	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login("admin","admin");
			if(login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}
	public void logout() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.logout();
			if(login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}
}
