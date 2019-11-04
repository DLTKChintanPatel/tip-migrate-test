package scenarios.LoginID;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.NonconformanceModule.Nonconformance.Nonconformance;

public class TC001_05_SecurityGroup extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Administration administration;
	Nonconformance nonConformance;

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
		nonConformance = new Nonconformance(obj);
		String[] securityGroups;
		String[] options = {"N", "E", "V"};
		String tabName = "Security Group List";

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
				administration.selectMenuItemProcessAccessType("Access Type", "Login ID Security Groups","Tabsheet",option);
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
				/* Start: WR-V-35484-0001.25 */
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("Login ID");
				accessControl.verifyTabisNotPresent(tabName);
				/* End: WR-V-35484-0001.25 */
			}
			else if(option.equals("V")) {
				/* Start: WR-V-35484-0001.07 */
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("Login ID");
				accessControl.verifyTabPresent(tabName);
				clickOnTab("Current Business Unit");
				accessControl.verifyButtonisDisabled("New", "pageContent");
				/* End: WR-V-35484-0001.07 */
			}
			else if(option.equals("E")) {
				/* Start: WR-V-35484-0001.19 */
				clickOnSideTab("Access Control");
				clickOnAccessControlTab("Login ID");
				accessControl.verifyTabPresent(tabName);
				clickOnTab("Current Business Unit");
				accessControl.verifyButtonisDisabled("New", "pageContent");
				/* Start: WR-V-35484-0001.19 */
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
			administration.selectMenuItemProcessAccessType("Access Type", "Login ID Security Groups","Tabsheet","E");
			clickOnAccessControlButton("Save", "tab_identification");
			clickOnButton("Module Setup");
			clickOnRadioButton("Full Access");
			nonConformance.clickOnAccessControlButton("Ok","accessControlModule");
			clickOnTab("Security Group List");
		}

		/* Start: WR-V-35484-0001.13 */
		reLogin();
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.verifyTabPresent(tabName);
		clickOnTab("Current Business Unit");
		administration.verifyButtonIsEnabled("pageContent", "New");
		/* End: WR-V-35484-0001.13 */

		if(obj.testFailure || accessControl.testFailure || administration.testFailure || nonConformance.testFailure) {
			this.testFailure = true;
		}
	}
}
