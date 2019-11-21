package scenarios.ListTab;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;

public class TC003_02 extends ApplicationKeywords{
	
	BaseClass obj;
	AccessControl accessControl;

	public TC003_02(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}

	public void queryFormAutoFill()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);

		String newLogin=retrieve("newLogin");
		String newlogin1=retrieve("newlogin1");

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		clickOnButton("Ok");

		testStepInfo("WR-V-35484-0003.21");
		filterGridColumn("accessControlLoginIdListGridContainer","Login Id",newLogin);
		accessControl.clickOnLoginIdExistingRow("Login Id", newLogin, "accessControlLoginIdListGridContainer");
		//accessControl.loginIdMultiClickcheckbox(newLogin);

		//WR-V-35484-0003.22
		testStepInfo("WR-V-35484-0003.22");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		accessControl.selectDropdownMenuItemAccessValue("AC");
		clickOnTab("Menu Item Access");
		accessControl.selectOverallDropdownMenu("E");
		clickOnButton("Default All");
		clickOnButton("Save");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		clickOnButton("Ok");
		accessControl.clickOnButton("Mass Update");
		clickOnConfigurationButton("Cancel", "loginIdMassUpdateModal");

		//WR-V-35484-0003.23
		testStepInfo("WR-V-35484-0003.23");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		clickOnButton("Clear");
		clickOnButton("Ok");
		filterGridColumn("accessControlLoginIdListGridContainer","Login Id",newLogin);
		accessControl.clickOnLoginIdExistingRow("Login Id", newLogin, "accessControlLoginIdListGridContainer");
		//accessControl.loginIdMultiClickcheckbox(newLogin);
		accessControl.clickOnButton("Mass Update");
		accessControl.clickOnMassUpdateCheckbox("When Viewing a Screen");
		clickOnConfigurationButton("Ok", "loginIdMassUpdateModal");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		clickOnButton("Ok");
		filterGridColumn("accessControlLoginIdListGridContainer","Login Id",newLogin);
		accessControl.clickOnLoginIdTabs("Current Business Unit", "pageContent");
		accessControl.clickOnMassUpdateCheckbox("When Viewing a Screen");
		clickOnConfigurationButton("Save", "pageContent");

		//WR-V-35484-0003.24
		testStepInfo("WR-V-35484-0003.24");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		clickOnButton("Clear");
		clickOnButton("Ok");
		filterGridColumn("accessControlLoginIdListGridContainer","Login Id",newLogin);
		accessControl.clickOnLoginIdExistingRow("Login Id", newLogin, "accessControlLoginIdListGridContainer");
		//accessControl.loginIdMultiClickcheckbox(newLogin);
		accessControl.clickOnButton("Mass Update");
		accessControl.clickOnMassUpdateCheckbox("When Printing a Report");
		clickOnConfigurationButton("Ok", "loginIdMassUpdateModal");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		clickOnButton("Ok");
		filterGridColumn("accessControlLoginIdListGridContainer","Login Id",newLogin);
		accessControl.clickOnLoginIdTabs("Current Business Unit", "pageContent");
		accessControl.clickOnMassUpdateCheckbox("When Printing a Report");
		clickOnConfigurationButton("Save", "pageContent");

		if(accessControl.testFailure) {
			this.testFailure = true;
		}
	}
}
