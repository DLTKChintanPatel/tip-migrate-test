package scenarios.ListTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;

public class TC003_02 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;

	public TC003_02(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}
	public void queryFormAutoFill()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		
		String newLogin=retrieve("newLogin");
		String securityGroup=retrieve("security group");
		String newlogin1=retrieve("newlogin1");
		
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		//accessControl.clickOnInActiveCheckbox("Active");
		clickOnButton("Ok");
		
		
		testStepInfo("WR-V-35484-0003.21");

		accessControl.clickOnLoginIdExistingRow("Login ID", newLogin, "accessControlLoginIdListGridContainer");
		accessControl.loginIdMultiClickcheckbox(newlogin1);

		//WR-V-35484-0003.22
		testStepInfo("WR-V-35484-0003.22");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		//accessControl.clickOnLoginIdExistingRow("Security Group", securityGroup, "accessControlLoginIdListGridContainer");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		//accessControl.selectDropdownMenu("E");
		accessControl.selectOverallDropdownMenu("E");
		clickOnButton("Default All");
		clickOnButton("Save");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		clickOnButton("Ok");
		accessControl.clickOnButton("Mass Update");
		waitTime(3);
		clickOnConfigurationButton("Cancel", "loginIdMassUpdateModal");

		//WR-V-35484-0003.23
		testStepInfo("WR-V-35484-0003.23");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		clickOnButton("Clear");
		clickOnButton("Ok");
		accessControl.clickOnLoginIdExistingRow("Login ID", newLogin, "accessControlLoginIdListGridContainer");
		accessControl.loginIdMultiClickcheckbox(newlogin1);
		accessControl.clickOnButton("Mass Update");
		accessControl.clickOnMassUpdateCheckbox("When Viewing a Screen");
		clickOnConfigurationButton("Ok", "loginIdMassUpdateModal");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.clickOnLoginIdTabs("Current Business Unit", "pageContent");
		accessControl.clickOnMassUpdateCheckbox("When Viewing a Screen");
		clickOnConfigurationButton("Save", "pageContent");

		//WR-V-35484-0003.24
		testStepInfo("WR-V-35484-0003.24");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		clickOnButton("Clear");
		clickOnButton("Ok");
		accessControl.clickOnLoginIdExistingRow("Login ID", newLogin, "accessControlLoginIdListGridContainer");
		accessControl.loginIdMultiClickcheckbox(newlogin1);
		accessControl.clickOnButton("Mass Update");
		accessControl.clickOnMassUpdateCheckbox("When Printing a Report");
		clickOnConfigurationButton("Ok", "loginIdMassUpdateModal");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.clickOnLoginIdTabs("Current Business Unit", "pageContent");
		accessControl.clickOnMassUpdateCheckbox("When Printing a Report");
		clickOnConfigurationButton("Save", "pageContent");

		//WR-V-35484-0003.25
		testStepInfo("WR-V-35484-0003.25");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		clickOnButton("Clear");
		clickOnButton("Ok");
		accessControl.clickOnLoginIdExistingRow("Login ID", newLogin, "accessControlLoginIdListGridContainer");
		accessControl.loginIdMultiClickcheckbox(newlogin1);
		accessControl.clickOnButton("Mass Update");
		accessControl.clickOnDepartmentQuery("Department Number");
		clickOnButton("Query");
		clickOnButton("Ok");
		clickOnButton("Ok");

		//WR-V-35484-0003.26
		testStepInfo("WR-V-35484-0003.26");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		clickOnButton("Clear");
		clickOnButton("Ok");
		accessControl.clickOnLoginIdExistingRow("Login ID", newLogin, "accessControlLoginIdListGridContainer");
		accessControl.loginIdMultiClickcheckbox(newlogin1);
		accessControl.clickOnButton("Mass Update");
		accessControl.clickOnDepartmentQuery("Department Number");
		clickOnButton("Query");
		clickOnButton("Ok");
		clickOnButton("Ok");

		//WR-V-35484-0003.27
		testStepInfo("WR-V-35484-0003.27");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		clickOnButton("Clear");
		clickOnButton("Ok");
		accessControl.clickOnLoginIdExistingRow("Login ID", newLogin, "accessControlLoginIdListGridContainer");
		accessControl.loginIdMultiClickcheckbox(newlogin1);
		accessControl.clickOnButton("Mass Update");
		accessControl.clickOnDepartmentQuery("Supervisor");	
		clickOnButton("Query");
		clickOnButton("Ok");
		clickOnButton("Ok");

		//WR-V-35484-0003.28
		testStepInfo("WR-V-35484-0003.28");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		clickOnButton("Clear");
		clickOnButton("Ok");
		accessControl.clickOnLoginIdExistingRow("Login ID", newLogin, "accessControlLoginIdListGridContainer");
		accessControl.loginIdMultiClickcheckbox(newlogin1);
		accessControl.clickOnButton("Mass Update");
		accessControl.clickOnDepartmentQuery("Department Number");
		clickOnButton("Query");
		clickOnButton("Ok");
		clickOnButton("Ok");


		
		if(accessControl.testFailure) {
			this.testFailure = true;
		}
	
	}

	public void login() {
		
		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			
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
