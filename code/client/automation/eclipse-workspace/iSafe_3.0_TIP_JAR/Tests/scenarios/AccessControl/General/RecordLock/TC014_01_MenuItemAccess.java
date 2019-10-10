package scenarios.AccessControl.General.RecordLock;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;

public class TC014_01_MenuItemAccess extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;

	public TC014_01_MenuItemAccess(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void menuItemAccess() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);

		String loginId = retrieve("LoginId");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails("Login ID", loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");

		//WR-AC/NC-JMW0001.01
		testStepInfo("WR-AC/NC-JMW0001.01");
		administration.verifyACTabMayPresent("Record Lock");

		//WR-AC/NC-JMW0001.02
		testStepInfo("WR-AC/NC-JMW0001.02");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		clickOnTab("Security Group List");
		filterGridColumn("Security Group", "SUPERUSER");
		accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		clickOnTab("Menu Item Access");
		administration.selectMenuItemProcessAccessType("Access Type", "Record Lock","Form","N");
		clickOnAccessControlButton("Save","tab_identification");

		clickOnTab("Security Group List");
		clickOnTab("Menu Item Access");
		clickOnTab("Security Group List");
		filterGridColumn("Security Group", "ENGINEER");
		accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
		clickOnTab("Menu Item Access");
		administration.selectMenuItemProcessAccessType("Access Type", "Record Lock","Form","N");
		clickOnAccessControlButton("Save","tab_identification");

		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Record Lock");

		//WR-AC/NC-JMW0001.04
		testStepInfo("WR-AC/NC-JMW0001.04");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		clickOnTab("Security Group List");
		filterGridColumn("Security Group", "SUPERUSER");
		accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		clickOnTab("Menu Item Access");
		administration.selectMenuItemProcessAccessType("Access Type", "Record Lock","Form","V");
		clickOnAccessControlButton("Save","tab_identification");

		clickOnTab("Security Group List");
		clickOnTab("Menu Item Access");
		clickOnTab("Security Group List");
		filterGridColumn("Security Group", "ENGINEER");
		accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
		clickOnTab("Menu Item Access");
		administration.selectMenuItemProcessAccessType("Access Type", "Record Lock","Form","V");
		clickOnAccessControlButton("Save","tab_identification");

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
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		clickOnTab("Security Group List");
		filterGridColumn("Security Group", "SUPERUSER");
		accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		clickOnTab("Menu Item Access");
		administration.selectMenuItemProcessAccessType("Access Type", "Record Lock","Form","E");
		accessControl.SelectValueFromDropdownMenuItemAccess("E");
		clickOnButton("Default All");
		clickOnAccessControlButton("Save","tab_identification");
		clickOnAccessControlButton("Save","tab_identification");

		clickOnTab("Security Group List");
		clickOnTab("Menu Item Access");
		clickOnTab("Security Group List");
		filterGridColumn("Security Group", "ENGINEER");
		accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
		clickOnTab("Menu Item Access");
		administration.selectMenuItemProcessAccessType("Access Type", "Record Lock","Form","E");
		accessControl.SelectValueFromDropdownMenuItemAccess("E");
		clickOnButton("Default All");
		clickOnAccessControlButton("Save","tab_identification");

		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Record Lock");
		clickOnAccessControlTab("Record Lock");
		clickOnButton("Ok");
		administration.clickOnTabs("Record Lock");
		administration.verifyDivCheckboxEnabled("Locked For Offline");

		if (accessControl.testFailure || administration.testFailure) {
			this.testFailure = true;
		}
	}
}