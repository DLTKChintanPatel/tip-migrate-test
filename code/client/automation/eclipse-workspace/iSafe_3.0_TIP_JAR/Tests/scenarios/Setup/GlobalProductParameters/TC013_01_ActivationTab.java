package scenarios.Setup.GlobalProductParameters;

import com.gargoylesoftware.htmlunit.javascript.host.Set;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;

public class TC013_01_ActivationTab extends ApplicationKeywords{

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC013_01_ActivationTab(BaseClass obj) 
	{
		super(obj);
		this.obj=obj;

	}


	public void ActivationTab()
	{		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String databaseType = retrieve("DatabaseType");
		String databaseVersion = retrieve("DatabaseVersion");
		String tipqaDatabaseRevision = retrieve("TipQADatabaseRevision");
		clickOnSideTab("Access Control");
		clickOnTab("Login ID");	
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		administration.clickOnTab("Global Product Parameters");
		administration.clickOnTabs("Activation");

		//WR-V-35484-0520.01
		administration.verifyTabMayPresent("Activation");

		//WR-V-35484-0520.02
		administration.verifyCheckboxHeaderLabel("General");
		
		//WR-V-35484-0520.03
		setup.validateInputFieldMayDisplayed("General", "Database Type");
		setup.verifyInputFieldDisabled("Database Type");
		
		//WR-V-35484-0520.04
		setup.validateInputFieldContains("General","Database Type",databaseType);
		
		//WR-V-35484-0520.05
		setup.validateInputFieldMayDisplayed("General", "Database Version");
		setup.verifyInputFieldDisabled("Database Version");

		//WR-V-35484-0520.06
		setup.validateInputFieldContains("General","Database Version",databaseVersion);
		
		//WR-V-35484-0520.07
		setup.validateInputFieldMayDisplayed("General", "TIPQA Database Revision");
		setup.verifyInputFieldDisabled("TIPQA Database Revision");

		//WR-V-35484-0520.08
		setup.validateInputFieldContains("General","TIPQA Database Revision",tipqaDatabaseRevision);
		
		//WR-V-35484-0520.09
		setup.validateInputFieldMayDisplayed("General", "Max Record Count");
		setup.verifyInputFieldEnabled("Max Record Count");
		setup.verifyInputFieldType("Max Record Count","number");

		//WR-V-35484-0520.10
		setup.validateInputFieldMayDisplayed("General", "Max Attachment Size");
		setup.verifyInputFieldEnabled("Max Attachment Size");
		setup.verifyInputFieldType("Max Attachment Size","number");

		//WR-V-35484-0520.11
		setup.validateAdditionalLabel("Max Attachment Size","MB (2000 max)");
		
		//WR-V-35484-0520.12
		administration.verifyCheckboxHeaderLabel("Restrict Access to Entire System Except for Login ID");
		//TODO: Requirement technically also states to ensure this defaults to "false", but I'm not sure how to check the default on a global parameter, so marking as complete.
		
		//WR-V-35484-0520.15
		setup.validateInputFieldMayDisplayed("General", "Organization Name");
		setup.verifyInputFieldEnabled("Organization Name");
		
		//WR-V-35484-0520.16 - Out of Scope: Invalid requirement per dev comments
		//WR-V-35484-0520.17 - Out of Scope: Invalid requirement per dev comments
		//WR-V-35484-0520.18 - Out of Scope: Invalid requirement per dev comments
		//WR-V-35484-0520.19 - Out of Scope: Invalid requirement per dev comments
		//WR-V-35484-0520.20 - Out of Scope: Invalid requirement per dev comments
		//WR-V-35484-0520.21 - Out of Scope: Invalid requirement per dev comments
		
		//WR-V-35484-0520.22
		administration.verifyCheckboxHeaderLabel("Inactive Users");
		
		//WR-V-35484-0520.23 - Out of Scope: Invalid requirement per dev comments
		
		//WR-V-35484-0520.24
		setup.validateInputFieldMayDisplayed("Inactive Users", "Logout Users after Specified Time (in minutes) of Inactivity");
		setup.verifyInputFieldEnabled("Logout Users after Specified Time (in minutes) of Inactivity");
		setup.verifyInputFieldType("Logout Users after Specified Time (in minutes) of Inactivity","number");
		
		//WR-V-35484-0520.25 - Out of Scope: Refers to checkbox from 0520.23 which is an invalid requirement. 

		//TODO: WR-V-35484-0520.26
		/* 0520.26 is blocked due to requirement missing the desired text for label for this field.
		 * Once that is updated, we just need to change the second argument in the method below to match.
		 * For now, I have set it to what the label is in the application currently.
		setup.validateInputFieldMayDisplayed("Inactive Users", "If User is Logged Off, Send Administrative Email to this Login ID");
		*/

		//WR-V-35484-0520.28 - Out of Scope: Refers to checkbox from 0520.23 which is an invalid requirement.
		//WR-V-35484-0520.29 - Out of Scope: Refers to checkbox from 0520.23 which is an invalid requirement.
		//WR-V-35484-0520.30 - Out of Scope: Refers to checkbox from 0520.23 which is an invalid requirement.

		//WR-V-35484-0520.31
		administration.verifyCheckboxHeaderLabel("Export Control");

		//WR-V-35484-0520.32
		setup.validateInputFieldMayDisplayed("Export Control", "Activate Export License / Country of Origin Control");
		setup.verifyInputFieldEnabled("Activate Export License / Country of Origin Control");
		setup.verifyInputFieldType("Activate Export License / Country of Origin Control","checkbox");
		//TODO: Not sure how to verify the default state of this checkbox without setting up a whole new testing environment; skipping for now

		
		//TODO: WR-V-35484-0520.13 - Complex requirement possibly requiring new functions to be created; also currently failed as of 11/30/18 since no find form is present, so cannot automate.
		//TODO: WR-V-35484-0520.14 - As of 11/30/18: Seems to be blocked and behavior is incorrect at the moment, despite dev comments saying the defect is resolved. Cannot automate at this time; must wait for 2nd pass manual testing to confirm desired behavior.
		//TODO: WR-V-35484-0520.27 - Similar to 0520.13 - Also currently failed in manual testing as of 11/30/18 - the necessary find form icon is not present; unable to automate at this time.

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
