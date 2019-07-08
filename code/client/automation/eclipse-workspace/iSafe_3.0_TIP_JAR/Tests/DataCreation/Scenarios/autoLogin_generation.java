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
		obj.driver = driver;
		ac = new AccessControl(obj);
		
		/*ac = new AccessControl(obj);
		loginTabs = new LoginID_Tabs(obj);
		sManagement = new SupplierManagement(obj);
		login_logout = new Login_Logout(obj);
		login_logout.login("admin", "admin");
		clickOnSideTab("Access Control");
		clickOnModalTab("Login ID");
		clickOnConfigurationButton("New", "pageContent");
		String time = timeStampdd_HH_MM();
		time = "u_"+time+"";
		//ac.enterQueryDetails("Login ID", "time");
		loginTabs.loginTab_FieldEntry("Login ID", time);
		loginTabs.loginTab_FieldEntry("Email", "automation@indiumsoft.com");
		loginTabs.checkAllBoxforLoginCreation("Receive Document Assignment Emails from Module");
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
		waitTime(3);
		loginTabs.popupMessageVerification("Password has been successfully changed.");
		ac.clickOnOkButtonForFindProject("successUpdate","Ok");
		return time;
		*/
		
		if(ac.testFailure || obj.testFailure || loginTabs.testFailure || sManagement.testFailure) {
			this.testFailure = true;
		}
		
		
	}

	/*public void login() {

		try {
			login_logout = new Login_Logout(obj);
			login_logout.UpdatedLogin("admin", "admin", 4);//UpdatedwithoutemailLogin
			login_logout.UpdatedwithoutemailLogin("admin", "admin", 1);
			if(login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}*/
	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			for(int i = 0;i<=500;i++)
			{
			String e = "#xpath=//*[@id='gridListContainer']/div/div[6]/div/div/div[1]/div/table/tbody/tr[1]";
			String minus = "#xpath=//*[@id='tab_secGrpToNcType']/div[1]/div[2]/div/button[2]/i";
			String yes = "#xpath=//*[@id='yesNoApprovalGroupRelWarningModal']/div/div/div[2]/button[2]";
			clickOn(e);
			waitTime(1);
			clickOn(minus);
			waitTime(1);
			clickOn(yes);
			}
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
