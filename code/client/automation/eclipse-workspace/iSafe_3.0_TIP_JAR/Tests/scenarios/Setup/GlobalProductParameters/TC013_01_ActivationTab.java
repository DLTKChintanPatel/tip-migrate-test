package scenarios.Setup.GlobalProductParameters;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;

public class TC013_01_ActivationTab extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC013_01_ActivationTab(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void activationTab() {

		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String databaseType = retrieve("DatabaseType");
		String databaseVersion = retrieve("DatabaseVersion");
		String tipqaDatabaseRevision = retrieve("TipQADatabaseRevision");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Global Product Parameters");
		clickOnTab("Activation");

		//WR-V-35484-0520.01
		testStepInfo("WR-V-35484-0520.01");
		administration.verifyTabMayPresentI1("Activation");

		//WR-V-35484-0520.02
		testStepInfo("WR-V-35484-0520.02");
		administration.verifyCheckboxHeaderLabel("General");

		//WR-V-35484-0520.03
		testStepInfo("WR-V-35484-0520.03");
		setup.validateInputFieldMayDisplayed("General", "Database Type");
		setup.verifyInputFieldDisabledI1("Database Type", "Database Type");

		//WR-V-35484-0520.04
		testStepInfo("WR-V-35484-0520.04");
		setup.validateInputFieldContainsI1("General", "Database Type", databaseType, "MSSQL", "Database Type");

		//WR-V-35484-0520.05
		testStepInfo("WR-V-35484-0520.05");
		setup.validateInputFieldMayDisplayed("General", "Database Version");
		setup.verifyInputFieldDisabledI2("Database Version");

		//WR-V-35484-0520.06
		testStepInfo("WR-V-35484-0520.06");
		setup.validateInputFieldContainsI2("Database Version",tipqaDatabaseRevision , "Database Version");

		//WR-V-35484-0520.07
		testStepInfo("WR-V-35484-0520.07");

		setup.validateInputFieldMayDisplayed("General", "TIPQA Database Version");
		setup.verifyInputFieldDisabledI2("TIPQA Database Version");

		//WR-V-35484-0520.08
		testStepInfo("WR-V-35484-0520.08");
		setup.validateInputFieldContainsI2("TIPQA Database Version", databaseVersion, "TIPQA Database Version");

		//WR-V-35484-0520.09
		testStepInfo("WR-V-35484-0520.09");
		setup.validateInputFieldMayDisplayed("General", "Max Record Count");
		setup.verifyInputFieldEnabledI1("Max Record Count");
		setup.verifyInputFieldType("Max Record Count", "number");

		//WR-V-35484-0520.10
		testStepInfo("WR-V-35484-0520.10");
		setup.validateInputFieldMayDisplayed("General", "Max Attachment Size");
		setup.verifyInputFieldEnabledI1("Max Attachment Size");
		setup.verifyInputFieldType("Max Record Count", "number");

		//WR-V-35484-0520.11
		testStepInfo("WR-V-35484-0520.11");
		setup.validateAdditionalLabelI1("Max Attachment Size", "MB (2000 Max)");

		//WR-V-35484-0520.12
		testStepInfo("WR-V-35484-0520.12");
		administration.verifyCheckboxHeaderLabelI2("Restrict Access to Entire System Except for Login ID");

		//WR-V-35484-0520.15
		testStepInfo("WR-V-35484-0520.15");
		setup.validateInputFieldMayDisplayed("General", "Organization Name");
		setup.verifyInputFieldEnabledI1("Organization Name");

		//WR-V-35484-0520.16 - Out of Scope: Invalid requirement per dev comments
		//WR-V-35484-0520.17 - Out of Scope: Invalid requirement per dev comments
		//WR-V-35484-0520.18 - Out of Scope: Invalid requirement per dev comments
		//WR-V-35484-0520.19 - Out of Scope: Invalid requirement per dev comments
		//WR-V-35484-0520.20 - Out of Scope: Invalid requirement per dev comments
		//WR-V-35484-0520.21 - Out of Scope: Invalid requirement per dev comments

		//WR-V-35484-0520.22
		testStepInfo("WR-V-35484-0520.22");
		administration.verifyCheckboxHeaderLabel("Inactive Users");

		//WR-V-35484-0520.23 - Out of Scope: Invalid requirement per dev comments

		//WR-V-35484-0520.24
		testStepInfo("WR-V-35484-0520.24");
		setup.validateInputFieldMayDisplayed("Inactive Users",
				"Logout User After Specified Time(in minutes) of Inactivity");
		setup.verifyInputFieldEnabledI1("Logout User After Specified Time(in minutes) of Inactivity");
		setup.verifyInputFieldType("Logout User After Specified Time(in minutes) of Inactivity", "text"); 

		//WR-V-35484-0520.25 - Out of Scope: Refers to checkbox from 0520.23 which is an invalid requirement. 

		// WR-V-35484-0520.26
		testStepInfo("WR-V-35484-0520.26. We can do this requirement based on clarification on 29-01-2019");
		setup.validateInputFieldMayDisplayed("Inactive Users", "Logout Inactive User");

		//WR-V-35484-0520.27 - Similar to 0520.13 - Also currently failed in manual testing as of 11/30/18 - the necessary find form icon is not present; unable to automate at this time.
		testStepInfo("WR-V-35484-0520.27. We can do this requirement based on clarification on 29-01-2019.");
		accessControl.clickonRightScopeIconinInputBox("If User is Logged Off, Send Administrative Email to this Login ID");

		//WR-V-35484-0520.28 - Out of Scope: Refers to checkbox from 0520.23 which is an invalid requirement.
		//WR-V-35484-0520.29 - Out of Scope: Refers to checkbox from 0520.23 which is an invalid requirement.
		//WR-V-35484-0520.30 - Out of Scope: Refers to checkbox from 0520.23 which is an invalid requirement.

		//WR-V-35484-0520.31
		testStepInfo("WR-V-35484-0520.31");
		administration.verifyCheckboxHeaderLabel("Export Control");

		//WR-V-35484-0520.32
		testStepInfo("WR-V-35484-0520.32");
		setup.validateInputFieldMayDisplayed("Export Control", "Activate Export License / Country of Origin Control");
		setup.verifyInputFieldEnabledI1("Activate Export License / Country of Origin Control");
		setup.verifyInputFieldType("Activate Export License / Country of Origin Control", "checkbox");
		//TODO: Not sure how to verify the default state of this checkbox without setting up a whole new testing environment; skipping for now

		//WR-V-35484-0520.13
		testStepInfo("WR-V-35484-0520.13");
		administration.verifyTabMayPresentI1("Activation");
		administration.verifyCheckBox();
		administration.verifyTextBox();
		administration.queryLookUp(loginId);

		//WR-V-35484-0520.14
		testStepInfo("WR-V-35484-0520.14");
		administration.verifyTabMayPresentI1("Activation");
		administration.verifyCheckBox1();
		administration.verifyTextBoxI1();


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