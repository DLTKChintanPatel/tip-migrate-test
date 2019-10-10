package scenarios.LoginID;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class TC001_01_LoginId extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	Nonconformance nonConformance;

	public TC001_01_LoginId(BaseClass obj)
	{
		super(obj);
		this.obj=obj;
	}

	/* WR-V-35484-0001.01 */
	/* WR-V-35484-0001.02 */
	public void accessControl_LoginId()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		nonConformance = new Nonconformance(obj);
		String[] securityGroups;
		String[] options = {"N", "E", "V"};
		String loginIdTabName = "Login Id";

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		nonConformance.setValueInSpecificField("Login Id", getConfigProperty("UserName"));
		nonConformance.clickOnAccessControlButton("Ok","reporting");
		clickOnTab("Security Group List");
		securityGroups = getAllGridColumnValue("loginIdSecurityGroupListGridContainer", "Security Group");

		for(String option : options) {
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Menu Item Access");
			selectDropDownValue("Module", "AC", false, true);
			for (String securityGroup : securityGroups) {
				filterGridColumn("Security Group", securityGroup);
				accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
				clickOnTab("Menu Item Access");
				administration.selectMenuItemProcessAccessType("Access Type", "Login Id","Form",option);
				clickOnAccessControlButton("Save", "tab_identification");
				clickOnTab("Security Group List");
			}
			reLogin();

			if(option.equals("N")) {
				clickOnSideTab("Access Control");
				administration.verifyACTabMayNotPresent(loginIdTabName);
				clickOnAccessControlTab("Menu Item Access");
			}
			else {
				clickOnSideTab("Access Control");
				administration.verifyACTabMayPresent(loginIdTabName);
				clickOnAccessControlTab(loginIdTabName);
			}
		}

		/* Revert back Access Control settings*/
		reLogin();
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		selectDropDownValue("Module", "AC", false, true);
		for (String securityGroup : securityGroups) {
			filterGridColumn("Security Group", securityGroup);
			accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
			clickOnTab("Menu Item Access");
			administration.selectMenuItemProcessAccessType("Access Type", "Login Id","Form","E");
			clickOnAccessControlButton("Save", "tab_identification");
			clickOnTab("Security Group List");
		}

		if(obj.testFailure || accessControl.testFailure || administration.testFailure || nonConformance.testFailure) {
			this.testFailure = true;
		}
	}
}
