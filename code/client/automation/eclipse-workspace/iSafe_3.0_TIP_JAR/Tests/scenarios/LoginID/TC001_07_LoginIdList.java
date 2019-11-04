package scenarios.LoginID;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class TC001_07_LoginIdList extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Nonconformance nonConformance;

	public TC001_07_LoginIdList(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;
	}


	public void accessControl_LoginIdList()
	{
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		nonConformance = new Nonconformance(obj);
		String[] securityGroups;
		String[] options = {"N", "E", "V"};
		String tabName = "Logins";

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
				administration.selectMenuItemProcessAccessType("Access Type", "Login ID Form View","Tabsheet",option);
				clickOnAccessControlButton("Save", "tab_identification");
				if(option.equals("E")){
					clickOnButton("Module Setup");
					clickOnRadioButton("Limit to \"User Control\" Group Box Only");
					nonConformance.clickOnAccessControlButton("Ok","accessControlModule");
				}
				clickOnTab("Security Group List");
			}
			reLogin();

			if(option.equals("N")) {
				/* Start: WR-V-35484-0001.21 */
				clickOnSideTab("Access Control");
                administration.verifyACTabMayNotPresent("Login Id");
				clickOnAccessControlTab("Menu Item Access");
				/* End: WR-V-35484-0001.21 */
			}
			else if(option.equals("V")) {
				/* Start: WR-V-35484-0001.03 */
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("Login Id");
				accessControl.verifyTabPresent(tabName);
				clickOnTab(tabName);
				accessControl.verifyButtonisDisabled("New", "pageContent");
				/* End: WR-V-35484-0001.03 */
			}
			else if(option.equals("E")) {
				/* Start: WR-V-35484-0001.09 */
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("Login ID");
				accessControl.verifyTabPresent(tabName);
				clickOnTab(tabName);
				accessControl.verifyButtonisDisabled("New", "pageContent");
				/* Start: WR-V-35484-0001.09 */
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
			administration.selectMenuItemProcessAccessType("Access Type", "Login ID Form View","Tabsheet","E");
			clickOnAccessControlButton("Save", "tab_identification");
			clickOnButton("Module Setup");
			clickOnRadioButton("Full Access");
			nonConformance.clickOnAccessControlButton("Ok","accessControlModule");
			clickOnTab("Security Group List");
		}

		/* Start: WR-V-35484-0001.15 */
		reLogin();
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		accessControl.verifyTabPresent(tabName);
		clickOnTab(tabName);
		administration.verifyButtonIsEnabled("pageContent", "New");
		/* End: WR-V-35484-0001.15 */

		if(obj.testFailure || accessControl.testFailure || administration.testFailure || nonConformance.testFailure) {
			this.testFailure = true;
		}
	}
}
