package scenarios.Setup.GlobalProductParameters;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class TC013_05_MenuItemAccess extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	Nonconformance nonConformance;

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
		nonConformance = new Nonconformance(obj);

		String loginId = getConfigProperty("UserName");
		String[] securityGroupList;

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		nonConformance.setValueInSpecificField("Login Id", loginId);
		nonConformance.clickOnAccessControlButton("Ok","reporting");
		isSpecificColumnPresent("accessControlLoginIdListGridContainer","Login Id");
		clickOnTab("Security Group List");
		isSpecificColumnPresent("loginIdSecurityGroupListGridContainer","Security Group");
		securityGroupList = getAllGridColumnValue("loginIdSecurityGroupListGridContainer", "Security Group");

		//WR-V-35484-0510.01
		testStepInfo("WR-V-35484-0510.01");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		selectDropDownValue("Module", "AC", false, true);
		for (String securityGroup : securityGroupList) {
			clickOnTab("Menu Item Access");
			clickOnTab("Security Group List");
			filterGridColumn("Security Group", securityGroup);
			accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
			clickOnTab("Menu Item Access");
			accessControl.clickOnExistingGridColumnI1("Access Type","Global Product Parameters","tab_identification","Form");
			clickOnGridRow("menuItemAccessListGridContainer","Business Unit", false);
			administration.clickonMenuItemAccessDropdownIcon("Access Type", "Global Product Parameters", "tab_identification", "Form");
			administration.clickonMenuItemAccessDropdownOption("Access Type", "N");
			administration.scrollUpMenuItemAccess();
			clickOnTab("Menu Item Access", false);
			clickOnAccessControlButton("Save","tab_identification");
			clickOnTab("Security Group List");
		}
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayNotPresent("Global Product Parameters");


		//WR-V-35484-0510.02
		testStepInfo("WR-V-35484-0510.02");
		clickOnAccessControlTab("Menu Item Access");
		selectDropDownValue("Module", "AC", false, true);
		for (String securityGroup : securityGroupList) {
			clickOnTab("Menu Item Access");
			clickOnTab("Security Group List");
			filterGridColumn("Security Group", securityGroup);
			accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
			clickOnTab("Menu Item Access");
			accessControl.clickOnExistingGridColumnI1("Access Type","Global Product Parameters","tab_identification","Form");
			clickOnGridRow("menuItemAccessListGridContainer","Business Unit", false);
			administration.clickonMenuItemAccessDropdownIcon("Access Type", "Global Product Parameters", "tab_identification", "Form");
			administration.clickonMenuItemAccessDropdownOption("Access Type", "V");
			administration.scrollUpMenuItemAccess();
			clickOnTab("Menu Item Access", false);
			clickOnAccessControlButton("Save","tab_identification");
			clickOnTab("Security Group List");
		}
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Global Product Parameters");

		//WR-V-35484-0510.03
		testStepInfo("WR-V-35484-0510.03");
		clickOnAccessControlTab("Menu Item Access");
		selectDropDownValue("Module", "AC", false, true);
		for (String securityGroup : securityGroupList) {
			clickOnTab("Menu Item Access");
			clickOnTab("Security Group List");
			filterGridColumn("Security Group", securityGroup);
			accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
			clickOnTab("Menu Item Access");
			accessControl.clickOnExistingGridColumnI1("Access Type","Global Product Parameters","tab_identification","Form");
			clickOnGridRow("menuItemAccessListGridContainer","Business Unit", false);
			administration.clickonMenuItemAccessDropdownIcon("Access Type", "Global Product Parameters", "tab_identification", "Form");
			administration.clickonMenuItemAccessDropdownOption("Access Type", "E");
			clickOnTab("Menu Item Access", false);
			clickOnAccessControlButton("Save","tab_identification");
			clickOnTab("Security Group List");
		}
		logout();
		login();
		clickOnSideTab("Access Control");
		administration.verifyACTabMayPresent("Global Product Parameters");
		clickOnAccessControlTab("Global Product Parameters");

		if(accessControl.testFailure || administration.testFailure || nonConformance.testFailure) {
			this.testFailure = true;
		}
	}
}
