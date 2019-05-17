package scenarios.Setup.GlobalProductParameters;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;

public class TC013_05_MenuItemAccess extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC013_05_MenuItemAccess(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void menuItemAccess()
	{		
	obj.driver = driver;
	accessControl = new AccessControl(obj);
	administration = new Administration(obj);
	setup = new Setup(obj);
	String loginIdFieldName = retrieve("LoginIdFieldName");
	String loginId = retrieve("LoginId");
	clickOnSideTab("Access Control");
	clickOnAccessControlTab("Login ID");	
	accessControl.enterQueryDetails(loginIdFieldName, loginId);
	clickOnButton("Ok");
	clickOnSideTab("Access Control");

	//WR-V-35484-0510.01
	testStepInfo("//WR-V-35484-0510.01");
	clickOnAccessControlTab("Menu Item Access");
	accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
	accessControl.selectDropdownMenuItemAccessValue("AC");
	clickOnTab("Menu Item Access");	
	accessControl.clickOnExistingGridColumnI1("Access Type","Global Product Parameters","tab_identification","Form");
	administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
	administration.scrollUpMenuItemAccess();
	administration.clickOnTabs("Menu Item Access");
	clickOnAccessControlButton("Save","tab_identification");
	logout();
	login();
	clickOnSideTab("Access Control");
	administration.verifyACTabMayNotPresent("Global Product Parameters");


	//WR-V-35484-0510.02
	testStepInfo("//WR-V-35484-0510.02");
	clickOnAccessControlTab("Menu Item Access");
	accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
	accessControl.selectDropdownMenuItemAccessValue("AC");
	clickOnTab("Menu Item Access");
	//accessControl.clickOnExistingGridColumnI1("Access Type","Global Product Parameters","tab_identification","Form");
	administration.clickonMenuItemAccessDropdownIcon("Access Type","Login ID Current Business Unit","tab_identification","Tabsheet");
	administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
	administration.scrollUpMenuItemAccess();
	administration.clickOnTabs("Menu Item Access");
	clickOnAccessControlButton("Save","tab_identification");
	logout();
	login();
	clickOnSideTab("Access Control");
	administration.verifyACTabMayPresent("Global Product Parameters");

	//WR-V-35484-0510.03
	testStepInfo("//WR-V-35484-0510.03");
	clickOnAccessControlTab("Menu Item Access");
	accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
	accessControl.selectDropdownMenuItemAccessValue("AC");
	clickOnTab("Menu Item Access");
	accessControl.clickOnExistingGridColumnI1("Access Type","Global Product Parameters","tab_identification","Form");
	administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
	administration.scrollUpMenuItemAccess();
	administration.clickOnTabs("Menu Item Access");
	clickOnAccessControlButton("Save","tab_identification");
	logout();
	login();
	clickOnSideTab("Access Control");
	administration.verifyACTabMayPresent("Global Product Parameters");
	clickOnAccessControlTab("Global Product Parameters");



	if(accessControl.testFailure || administration.testFailure || setup.testFailure) {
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
