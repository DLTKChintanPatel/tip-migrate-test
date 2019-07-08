package scenarios.Setup.GlobalProductParameters;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Setup;
import pages.Login_Logout;

public class TC013_02_CompanySetupTab extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;
	Setup setup;

	public TC013_02_CompanySetupTab(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}

	public void companySetupTab() {

		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		setup = new Setup(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("login Id");
		String title = retrieve("title");
		String title1 = retrieve("title1");
		String fieldName = retrieve("fieldName");
		String fieldName1 = retrieve("fieldName1");
		String label = retrieve("label");
		String label1 = retrieve("label1");
		String label2 = retrieve("label2");
		String label3 = retrieve("label3");
		String label4 = retrieve("label4");
		String label5 = retrieve("label5");
		String label6 = retrieve("label6");
		String label7 = retrieve("label7");
		String label8 = retrieve("label8");
		String label9 = retrieve("label9");
		String label10 = retrieve("label10");
		String label11 = retrieve("label11");
		String label12 = retrieve("label12");
		String label13 = retrieve("label13");
//String label14=retrieve("label14");
		String label15 = retrieve("label15");
		String label16 = retrieve("label16");
		String label17 = retrieve("label17");
		String label18 = retrieve("label18");
		String label19 = retrieve("label19");
		String label20 = retrieve("label20");
		String labelname = retrieve("labelname");
		String labelname1 = retrieve("labelname1");
		String labelname2 = retrieve("labelname2");
		String Gridlabel = retrieve("Gridlabel");
		String GridlabelContent = retrieve("GridlabelContent");
		String Gridlabel1 = retrieve("Gridlabel1");
		String Gridlabel2 = retrieve("Gridlabel2");
		String Gridlabel3 = retrieve("Gridlabel3");
		String Gridlabel4 = retrieve("Gridlabel4");
		String Gridlabel5 = retrieve("Gridlabel5");
		String Gridlabel6 = retrieve("Gridlabel6");
		String Gridlabel7 = retrieve("Gridlabel7");
		String Gridlabel8 = retrieve("Gridlabel8");
		String Gridlabel9 = retrieve("Gridlabel9");
		String Gridlabel10 = retrieve("Gridlabel10");
		String Gridlabel11 = retrieve("Gridlabel11");
		String Gridlabel12 = retrieve("Gridlabel12");
		String GridlabelContent1 = retrieve("GridlabelContent1");
		String GridlabelContent2 = retrieve("GridlabelContent2");
		String GridlabelContent3 = retrieve("GridlabelContent3");
		String GridlabelContent4 = retrieve("GridlabelContent4");
		String GridlabelContent5 = retrieve("GridlabelContent5");
		String GridlabelContent6 = retrieve("GridlabelContent6");
		String GridlabelContent7 = retrieve("GridlabelContent7");
		String GridlabelContent8 = retrieve("GridlabelContent8");
		String GridlabelContent9 = retrieve("GridlabelContent9");
		String GridlabelContent10 = retrieve("GridlabelContent10");
		String GridlabelContent11 = retrieve("GridlabelContent11");
		String GridlabelContent12 = retrieve("GridlabelContent12");
		String fieldname = retrieve("fieldname");
		String fieldname1 = retrieve("fieldname1");
		String fieldname2 = retrieve("fieldname");
		String actionfieldname = retrieve("actionfieldname");

		/*
		 * String companyCode = retrieve("CompanyCode"); String companyName =
		 * retrieve("CompanyName"); String location = retrieve("Location");
		 */
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Global Product Parameters");
		clickOnTab("Company Setup");

//WR-V-35484-0530.01
		testStepInfo("WR-V-35484-0530.01");
		administration.verifyTabMayPresent("Company Setup");

//WR-V-35484-0530.02
		testStepInfo("WR-V-35484-0530.02");
		administration.verifyCheckboxHeaderLabel("General");

//WR-V-35484-0530.03
		testStepInfo("WR-V-35484-0530.03");
		setup.validateInputFieldMayDisplayed("General", "Company Code");
		setup.verifyInputFieldDisabledI1("Company Code", "Company Code");
		setup.validateInputFieldContainsI2("Company Code", "TIP_TEST", "Company Code");

//WR-V-35484-0530.04
		testStepInfo("WR-V-35484-0530.04");
		setup.validateInputFieldMayDisplayed("General", "Company Name");
		setup.verifyInputFieldDisabledI1("Company Name", "Company Name");
		setup.validateInputFieldContainsI2("Company Name", "TIP Technologies, Inc.", "Company Name");

//WR-V-35484-0530.05
		testStepInfo("WR-V-35484-0530.05");
		setup.validateInputFieldMayDisplayed("General", "Location");
		setup.verifyInputFieldDisabledI1("Location", "Location");
		setup.validateInputFieldContainsI2("Location", "Pewaukee", "Location");

//WR-V-35484-0530.06
		testStepInfo("WR-V-35484-0530.06");
		setup.validateInputFieldMayDisplayed("General", "Address Line 1");
		setup.verifyInputFieldEnabledI1("Address Line 1");
//TODO: Requirement also states field should default to null, but not sure how to test this in a default state without creating new testing environment.

//WR-V-35484-0530.07
		testStepInfo("WR-V-35484-0530.07");
		setup.validateInputFieldMayDisplayed("General", "Address Line 2");
		setup.verifyInputFieldEnabledI1("Address Line 2");
//TODO: Requirement also states field should default to null, but not sure how to test this in a default state without creating new testing environment.	

//WR-V-35484-0530.08
		testStepInfo("WR-V-35484-0530.08");
		setup.validateInputFieldMayDisplayed("General", "Address Line 3");
		setup.verifyInputFieldEnabledI1("Address Line 3");
//TODO: Requirement also states field should default to null, but not sure how to test this in a default state without creating new testing environment.

//WR-V-35484.0530.09 through WR-V-35484.0530.60 are out of scope and marked as invalid requirements per dev comments.

//	Vasanth 25-03-2019

		testStepInfo("WR-V-35484-0530.09");
		accessControl.borderText(title);

		testStepInfo("WR-V-35484-0530.22");
		accessControl.borderText(title1);

		testStepInfo("WR-V-35484-0530.20");
		accessControl.exceededNumberCheckbox();

		testStepInfo("WR-V-35484-0530.10");
		accessControl.isReadOnly(fieldName);

		testStepInfo("WR-V-35484-0530.14");
		accessControl.isReadOnly(fieldName1);

		testStepInfo("WR-V-35484-0530.23");
		accessControl.moduleCheckBox(label);

		testStepInfo("WR-V-35484-0530.24");
		accessControl.moduleCheckBox(label1);

		testStepInfo("WR-V-35484-0530.25");
		accessControl.moduleCheckBox(label2);

		testStepInfo("WR-V-35484-0530.26");
		accessControl.moduleCheckBox(label3);

		testStepInfo("WR-V-35484-0530.27");
		accessControl.moduleCheckBox(label4);

		testStepInfo("WR-V-35484-0530.28");
		accessControl.moduleCheckBox(label5);

		testStepInfo("WR-V-35484-0530.29");
		accessControl.moduleCheckBox(label6);

		testStepInfo("WR-V-35484-0530.30");
		accessControl.moduleCheckBox(label7);

		testStepInfo("WR-V-35484-0530.31");
		accessControl.moduleCheckBox(label8);

		testStepInfo("WR-V-35484-0530.32");
		accessControl.moduleCheckBox(label9);

		testStepInfo("WR-V-35484-0530.33");
		accessControl.moduleCheckBox(label10);

		testStepInfo("WR-V-35484-0530.34");
		accessControl.moduleCheckBox(label11);

		testStepInfo("WR-V-35484-0530.35");
		accessControl.moduleCheckBox(label12);

		testStepInfo("WR-V-35484-0530.36");
		accessControl.moduleCheckBox(label13);
		
		/*	 Commneted becuasue TI field is not available 
		 testStepInfo("WR-V-35484-0530.37");
		accessControl.moduleCheckBox(label14);
	*/	


		
		testStepInfo("WR-V-35484-0530.38");
		accessControl.moduleCheckBox(label15);

		testStepInfo("WR-V-35484-0530.39");
		accessControl.moduleCheckBox(label16);

		testStepInfo("WR-V-35484-0530.40");
		accessControl.moduleCheckBox(label17);

		testStepInfo("WR-V-35484-0530.41");
		accessControl.moduleCheckBox(label18);

		testStepInfo("WR-V-35484-0530.42");
		accessControl.moduleCheckBox(label19);

		testStepInfo("WR-V-35484-0530.43");
		accessControl.moduleCheckBox(label20);

		testStepInfo("WR-V-35484-0530.45");
		accessControl.gridTextCheck(labelname);

		testStepInfo("WR-V-35484-0530.46");
		accessControl.gridTextCheck(labelname1);

		testStepInfo("WR-V-35484-0530.47");
		accessControl.gridTextCheck(labelname2);

		testStepInfo("WR-V-35484-0530.48");
		accessControl.gridContentCheck(Gridlabel, GridlabelContent);

		testStepInfo("WR-V-35484-0530.49");
		accessControl.gridContentCheck(Gridlabel1, GridlabelContent1);

		testStepInfo("WR-V-35484-0530.50");
		accessControl.gridContentCheck(Gridlabel2, GridlabelContent2);

		testStepInfo("WR-V-35484-0530.51");
		accessControl.gridContentCheck(Gridlabel3, GridlabelContent3);

		testStepInfo("WR-V-35484-0530.52");
		accessControl.gridContentCheck(Gridlabel4, GridlabelContent4);

		testStepInfo("WR-V-35484-0530.53");
		accessControl.gridContentCheck(Gridlabel5, GridlabelContent5);

		testStepInfo("WR-V-35484-0530.54");
		accessControl.gridContentCheck(Gridlabel6, GridlabelContent6);

		testStepInfo("WR-V-35484-0530.55");
		accessControl.gridContentCheck(Gridlabel7, GridlabelContent7);

		testStepInfo("WR-V-35484-0530.56");
		accessControl.gridContentCheck(Gridlabel8, GridlabelContent8);

		testStepInfo("WR-V-35484-0530.57");
		accessControl.gridContentCheck(Gridlabel9, GridlabelContent9);

		testStepInfo("WR-V-35484-0530.58");
		accessControl.gridContentCheck(Gridlabel10, GridlabelContent10);

		testStepInfo("WR-V-35484-0530.59");
		accessControl.gridContentCheck(Gridlabel11, GridlabelContent11);

		testStepInfo("WR-V-35484-0530.60");
		accessControl.gridContentCheck(Gridlabel12, GridlabelContent12);

		testStepInfo("WR-V-35484-0530.16");
		accessControl.isReadOnly("sfe", "SFE");

		testStepInfo("WR-V-35484-0530.15");
		accessControl.readOnly("License Expiration Date");

		testStepInfo("WR-V-35484-0530.12");
		accessControl.readOnly("Licensed Number of TIPQA Users");
		accessControl.readOnly("Licensed Number of TIPSFE Users");

		testStepInfo("WR-V-35484-0530.13");
		accessControl.verifyNumber("Licensed Number of TIPQA Users");
		accessControl.verifyNumber("Licensed Number of TIPSFE Users");

		testStepInfo("WR-V-35484-0530.17");
		accessControl.verifyNumber("Licensed Number of TIPSFE Users");

		testStepInfo("WR-V-35484-0480.NR1");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Business Unit");
		accessControl.actionBusinessUnit(actionfieldname);
		accessControl.businessUnit();
		accessControl.verifyReadOnlyBusinessUnit();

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