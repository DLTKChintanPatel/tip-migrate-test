package scenarios.AccessControl.General.RecordLock;

import java.net.ConnectException;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;

public class TC014_01_MenuItemAccess extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC014_01_MenuItemAccess(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}


	public void menuItemAccess() {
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

		//WR-AC/NC-JMW0001.01
		testStepInfo("WR-AC/NC-JMW0001.01");
		administration.verifyACTabMayPresent("Record Lock");

		//WR-AC/NC-JMW0001.02
		testStepInfo("WR-AC/NC-JMW0001.02");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type", "Record Lock", "tab_identification", "Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		waitTime(2);
		clickOnAccessControlButton("Save", "tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Record Lock");

		//WR-AC/NC-JMW0001.04
		testStepInfo("WR-AC/NC-JMW0001.04");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type", "Record Lock", "tab_identification", "Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
		waitTime(2);
		clickOnAccessControlButton("Save", "tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Record Lock");
		clickOnAccessControlTab("Record Lock");
		clickOnButton("Ok");
		accessControl.verifyButtonisDisabled("Delete", "pageContent");
		administration.clickOnTabs("Record Lock");
		administration.verifyDivCheckboxsDisabled("Locked For Offline");
		
		//WR-AC/NC-JMW0001.03
		testStepInfo("WR-AC/NC-JMW0001.03");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.clickOnExistingGridColumn("Security Group", "SUPERUSER", ""
				+ "tab_identification");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		administration.clickonMenuItemAccessDropdownIcon("Access Type", "Record Lock", "tab_identification", "Form");
		administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
		administration.scrollUpMenuItemAccess();
		administration.clickOnTabs("Menu Item Access");
	
		waitTime(2);
		clickOnAccessControlButton("Save", "tab_identification");
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Record Lock");
		clickOnAccessControlTab("Record Lock");
		clickOnButton("Ok");
		administration.verifyFirstRowIsSelected();
		administration.verifyButtonIsEnabled("pageContent", "Delete");
		administration.clickOnTabs("Record Lock");
		administration.verifyDivCheckboxEnabled("Locked For Offline");



		if (accessControl.testFailure || administration.testFailure || setup.testFailure) {
			this.testFailure = true;
		}

	}

	public void login() {


		try {
			login_logout = new Login_Logout(obj);
			login_logout.Login(getConfigProperty("UserName"), getConfigProperty("Password"));
			if (login_logout.testFailure) {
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
			if (login_logout.testFailure) {
				this.testFailure = true;
			}
		} catch (Exception e) {
			testStepFailed("Logout functionality failed. ERROR :" + e.getMessage());
			e.printStackTrace();
		}

	}

}