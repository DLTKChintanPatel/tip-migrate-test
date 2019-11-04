package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.Administration;

public class SQM_35371_0429 extends ApplicationKeywords {

	BaseClass obj;
	Login_Logout login_logout;
	AccessControl accessControl;
	Nonconformance nonconformance;
	Administration administration;

	public SQM_35371_0429(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sQM_35371_0429() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("LogIn Id");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		accessControl.selectDropdownMenuItemAccessValue("NC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type","Approvals","tab_identification","Tabsheet");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		clickOnAccessControlButton("Save","tab_identification");
		logout();
		login();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		accessControl.verifyTabisNotPresent("Approvals");
		

		if (login_logout.testFailure || accessControl.testFailure || nonconformance.testFailure || administration.testFailure) {
			this.testFailure = true;
		}

	}

	public void login() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
		} catch (Exception e) {
			testStepFailed("Login functionality failed.ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

	public void logout() {
		try {
			login_logout = new Login_Logout(obj);
			login_logout.logout();
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}
}
