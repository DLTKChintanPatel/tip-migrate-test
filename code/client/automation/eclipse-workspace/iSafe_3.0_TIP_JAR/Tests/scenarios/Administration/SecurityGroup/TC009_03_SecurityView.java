package scenarios.Administration.SecurityGroup;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.Setup;

public class TC009_03_SecurityView extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC009_03_SecurityView(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void securityViewTab()
	{
		obj.driver = driver;

		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String securityGroup = retrieve("SecurityGroup");
		String securityGroupDescription = retrieve("Description");
		String masterBusinessUnit = retrieve("MasterBusinessUnit");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");	
		administration.enterDatainInputBox("Security Group",securityGroup);
		administration.enterDatainInputBox("Description",securityGroupDescription);
		clickOnButton("Ok");
		waitTime(3);
		clickOnTab("Security View");
		administration.verifyTabMayPresent("Security View");
		administration.verifyScreenHeaderData("col-md-4", securityGroup);
		administration.verifyScreenHeaderData("col-md-6", securityGroupDescription);
		administration.verifyCheckboxHeaderLabel("ITAR Restrictions");
		administration.verifyCheckboxDefaultingtoTrue("Allow Security Group to Use the Find Part Number Function");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow Security Group to Use the Find Part Number Function");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow Security Group to Use the Find Part Number Function");
		administration.verifyCheckboxDefaultingtoTrue("Allow Security Group to Use the Find Process Code Function");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow Security Group to Use the Find Process Code Function");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow Security Group to Use the Find Process Code Function");
		administration.verifyCheckboxHeaderLabel("Dashboard");
		administration.verifyCheckboxDefaultingtoFalse("Allow user to maintain Dashboard Configuration");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow user to maintain Dashboard Configuration");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow user to maintain Dashboard Configuration");
		administration.verifyCheckboxHeaderLabel("General");
		administration.verifyCheckboxDefaultingtoFalse("Allow security group to view / print attachments or Part Numbers");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow security group to view / print attachments or Part Numbers");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow security group to view / print attachments or Part Numbers");
		administration.verifyCheckboxDefaultingtoFalse("Allow user to change the Issuing Agency Code and Enterprise Identifier during UID generation");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow user to change the Issuing Agency Code and Enterprise Identifier during UID generation");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow user to change the Issuing Agency Code and Enterprise Identifier during UID generation");
		administration.verifyCheckboxDefaultingtoFalse("Allow user to re-print a previously printed Serial Number Label");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow user to re-print a previously printed Serial Number Label");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow user to re-print a previously printed Serial Number Label");
		administration.verifyCheckboxDefaultingtoFalse("Allow viewing of archive data");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow viewing of archive data");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow viewing of archive data");
		administration.verifyCheckboxDefaultingtoFalse("Allow user to Query Local Business Unit data from the Master Business Unit");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow user to Query Local Business Unit data from the Master Business Unit");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow user to Query Local Business Unit data from the Master Business Unit");
		administration.verifyCheckboxHeaderLabel("Item Master Control");
		administration.verifyCheckboxDefaultingtoFalse("Enable Part Number Control(View Only)");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Enable Part Number Control(View Only)");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Enable Part Number Control(View Only)");
		administration.verifyCheckboxDefaultingtoFalse("Allow Security Group user to Hold / Release Part Numbers");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow Security Group user to Hold / Release Part Numbers");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow Security Group user to Hold / Release Part Numbers");
		administration.verifyCheckboxHeaderLabel("Work Order Control");
		administration.verifyCheckboxDefaultingtoTrue("Allow User to perform Repair and Work Order Close Verification");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow User to perform Repair and Work Order Close Verification");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow User to perform Repair and Work Order Close Verification");
		administration.verifyCheckboxDefaultingtoTrue("Limit user to current operation");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Limit user to current operation");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Limit user to current operation");
		administration.verifyCheckboxHeaderLabel("Process/Inspections");
		administration.verifyCheckboxDefaultingtoFalseProcess("AM");
		administration.verifyCheckboxLocatedBelow("AM");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("AM");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("AM");
		administration.verifyCheckboxDefaultingtoFalseProcess("GT");
		administration.verifyCheckboxLocatedBelow("GT");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("GT");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("GT");
		administration.verifyCheckboxDefaultingtoFalseProcess("IP");
		administration.verifyCheckboxLocatedBelow("IP");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("IP");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("IP");
		administration.verifyCheckboxDefaultingtoFalseProcess("RI");
		administration.verifyCheckboxLocatedBelow("RI");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("RI");
		administration.verifyUserMayAllowtoChangeCheckboxOptionProcess("RI");

		administration.verifyCheckboxHeaderLabel("Routing Control");
		administration.verifyCheckboxDefaultingtoTrue("Allow User to modify Alternate Operation checkbox on the Routing");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow User to modify Alternate Operation checkbox on the Routing");
		administration.verifyUserMayAllowtoChangeCheckboxOption("Allow User to modify Alternate Operation checkbox on the Routing");
		clickOnConfigurationButton("Cancel","pageContent");
		//WR-V-35484-0110.25
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Business Unit");
		setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
		administration.clickOnTabs("Activation");
		setup.clickOnCheckbox("Enable Data Archiving");
		accessControl.clickOnConfigurationButton("Save","pageContent");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Security Group");
		clickOnTab("QUERY");
		administration.enterDatainInputBox("Security Group",securityGroup);
		clickOnButton("Ok");
		waitTime(10);
		clickOnTab("Security View");
		administration.verifyCheckboxDefaultingtoFalse("Allow viewing of archive data");

		//WR-V-35484-0110.29

		administration.verifyCheckboxDefaultingtoFalse("Allow user to Query Local Business Unit data from the Master Business Unit");

		//WR-V-35484-0110.30
		accessControl.verifycheckboxDisabled("Allow user to Query Local Business Unit data from the Master Business Unit");

		//In this we can uncheck Allow viewing of archiving data because we can further run it may conflicts
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Business Unit");
		setup.clickOnExistingColumn("Business Unit",masterBusinessUnit);
		administration.clickOnTabs("Activation");
		setup.deselectCheckbox("Enable Data Archiving");
		accessControl.clickOnConfigurationButton("Save","pageContent");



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
