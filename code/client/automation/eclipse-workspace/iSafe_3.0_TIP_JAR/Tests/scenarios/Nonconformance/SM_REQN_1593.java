package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;

public class SM_REQN_1593 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Nonconformance nonconformance;

	public SM_REQN_1593(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void sM_REQN_1593() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		nonconformance = new Nonconformance(obj);
		String[] securityGroupList;

		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		nonconformance.setValueInSpecificField("Login Id", getConfigProperty("UserName"));
		nonconformance.clickOnAccessControlButton("Ok","reporting");
		isSpecificColumnPresent("accessControlLoginIdListGridContainer","Login Id");
		clickOnTab("Security Group List");
		isSpecificColumnPresent("loginIdSecurityGroupListGridContainer","Security Group");
		securityGroupList = getAllGridColumnValue("loginIdSecurityGroupListGridContainer", "Security Group");

		for (String securityGroup : securityGroupList) {
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Menu Item Access");
			filterGridColumn("Security Group", securityGroup);
			accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
			accessControl.selectDropdownMenuItemAccessValue("NC");
			clickOnTab("Menu Item Access");
			clickOnButton("Module Setup");
			accessControl.deselectNCSetupModalCheckbox("Allow Creation of NC documents", true);
		}

		reLogin();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonconformance.verifyButtonisDisabled("New","ncPageContainer");

		// Revert back Access Control settings
		reLogin();
		for (String securityGroup : securityGroupList) {
			clickOnSideTab("Access Control");
			clickOnAccessControlTab("Menu Item Access");
			filterGridColumn("Security Group", securityGroup);
			accessControl.clickOnSecurityGroupListGridItem(securityGroup, false);
			accessControl.selectDropdownMenuItemAccessValue("NC");
			clickOnTab("Menu Item Access");
			clickOnButton("Module Setup");
			accessControl.selectNCSetupModalCheckbox("Allow Creation of NC documents", true);
		}

		if (accessControl.testFailure || nonconformance.testFailure) {
			this.testFailure = true;
		}
	}
}
