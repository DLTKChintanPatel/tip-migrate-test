package scenarios.LoginID;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC001_05_SecurityGroup extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC001_05_SecurityGroup(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void accessControl_SecurityGroup()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");

		//WR-V-35484-0001.25
		testStepInfo("WR-V-35484-0001.25");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Security Groups","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		waitTime(2);
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.verifyTabisNotPresent("Security Group List");
		
		//WR-V-35484-0001.07
		testStepInfo("WR-V-35484-0001.07");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Security Groups","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		waitTime(2);
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		accessControl.verifyTabPresent("Security Group List");
		clickOnTab("Security Group List");
		accessControl.verifyButtonisDisabled("New", "pageContent");

		//WR-V-35484-0001.19
		testStepInfo("WR-V-35484-0001.19");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Security Groups","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnButton("Module Setup");
		clickOnRadioButton("Limit to \"User Control\" Group Box Only");
		accessControl.clickOnButtonAccessControl("Ok");
		clickOnTab("Menu Item Access");
		waitTime(2);
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Login ID");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		administration.verifyTabMayPresent("Security Group List");
		clickOnTab("Security Group List");
		administration.verifyButtonIsEnabled("pageContent", "New");
		
		
		//WR-V-35484-0001.13
		testStepInfo("WR-V-35484-0001.13");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Security Groups","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnButton("Module Setup");
		clickOnRadioButton("Full Access");
		accessControl.clickOnButtonAccessControl("Ok");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Login ID");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		administration.verifyTabMayPresent("Security Group List");
		clickOnTab("Security Group List");
		administration.verifyButtonIsEnabled("pageContent", "New");
		
		testStepInfo("to stablize the application");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		accessControl.SelectValueFromDropdownMenuItemAccess("E");
		clickOnButton("Default All");
		waitTime(2);
		clickOnAccessControlButton("Save","tab_identification");
		
		if(accessControl.testFailure || administration.testFailure) {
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
