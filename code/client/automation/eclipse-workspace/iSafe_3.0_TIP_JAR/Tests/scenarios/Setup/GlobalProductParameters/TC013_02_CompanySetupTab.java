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

		/*
		 * String companyCode = retrieve("CompanyCode"); String companyName =
		 * retrieve("CompanyName"); String location = retrieve("Location");
		 */
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login Id");
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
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
		setup.verifyInputFieldEnabledI1("Location");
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
		accessControl.borderText("Registration");

		testStepInfo("WR-V-35484-0530.22");
		accessControl.borderText("Registered Modules and Interfaces");

		testStepInfo("WR-V-35484-0530.20");
		accessControl.exceededNumberCheckbox();

		testStepInfo("WR-V-35484-0530.10");
//		accessControl.isReadOnly("Licensed Number of TIPSFE Users");
		setup.verifyInputFieldDisabledI1("Licensed Number of TIPSFE Users", "Licensed Number of TIPSFE Users");

		testStepInfo("WR-V-35484-0530.14");
//		accessControl.isReadOnly("Licensed Number of Suppliers");
		setup.verifyInputFieldDisabledI1("Licensed Number of Suppliers", "Licensed Number of Suppliers");

		testStepInfo("WR-V-35484-0530.23");
		accessControl.moduleCheckBox("AC");

		testStepInfo("WR-V-35484-0530.24");
		accessControl.moduleCheckBox("GT");

		testStepInfo("WR-V-35484-0530.25");
		accessControl.moduleCheckBox("SPC");

		testStepInfo("WR-V-35484-0530.26");
		accessControl.moduleCheckBox("SQM");

		testStepInfo("WR-V-35484-0530.27");
		accessControl.moduleCheckBox("ORACLE");

		testStepInfo("WR-V-35484-0530.28");
		accessControl.moduleCheckBox("AM");

		testStepInfo("WR-V-35484-0530.29");
		accessControl.moduleCheckBox("IP");

		testStepInfo("WR-V-35484-0530.30");
		accessControl.moduleCheckBox("SR");

		testStepInfo("WR-V-35484-0530.31");
		accessControl.moduleCheckBox("INFOR");

		testStepInfo("WR-V-35484-0530.32");
		accessControl.moduleCheckBox("SAP");

		testStepInfo("WR-V-35484-0530.33");
		accessControl.moduleCheckBox("CA");

		testStepInfo("WR-V-35484-0530.34");
		accessControl.moduleCheckBox("NC");

		testStepInfo("WR-V-35484-0530.35");
		accessControl.moduleCheckBox("TM");

		testStepInfo("WR-V-35484-0530.36");
		accessControl.moduleCheckBox("DELTEK");
		
		/*	 Commneted becuasue TI field is not available 
		 testStepInfo("WR-V-35484-0530.37");
		accessControl.moduleCheckBox(label14);
	*/	
		testStepInfo("WR-V-35484-0530.38");
		accessControl.moduleCheckBox("TIPQA");

		testStepInfo("WR-V-35484-0530.39");
		accessControl.moduleCheckBox("CH");

		testStepInfo("WR-V-35484-0530.40");
		accessControl.moduleCheckBox("RI");

		testStepInfo("WR-V-35484-0530.41");
		accessControl.moduleCheckBox("SN");

		testStepInfo("WR-V-35484-0530.42");
		accessControl.moduleCheckBox("TCM");

		testStepInfo("WR-V-35484-0530.43");
		accessControl.moduleCheckBox("DM");

		testStepInfo("WR-V-35484-0530.45");
		accessControl.gridTextCheck("Module");

		testStepInfo("WR-V-35484-0530.46");
		accessControl.gridTextCheck("Description");

		testStepInfo("WR-V-35484-0530.47");
		accessControl.gridTextCheck("Enabled");

		testStepInfo("WR-V-35484-0530.48");
		accessControl.gridContentCheck("AM", "Audit Management");

		testStepInfo("WR-V-35484-0530.49");
		accessControl.gridContentCheck("CA", "Corrective Action");

		testStepInfo("WR-V-35484-0530.50");
		accessControl.gridContentCheck("CH", "Complaint Handling");

		testStepInfo("WR-V-35484-0530.51");
		accessControl.gridContentCheck("DM", "Document Management");

		testStepInfo("WR-V-35484-0530.52");
		accessControl.gridContentCheck("GT", "Gage and Tool Tracking");

		testStepInfo("WR-V-35484-0530.53");
		accessControl.gridContentCheck("IP", "In-Process Inspection");

		testStepInfo("WR-V-35484-0530.54");
		accessControl.gridContentCheck("NC", "Nonconformance Tracking");

		testStepInfo("WR-V-35484-0530.55");
		accessControl.gridContentCheck("RI", "Receiving Inspection");

		testStepInfo("WR-V-35484-0530.56");
		accessControl.gridContentCheck("SN", "Serialized Test & Inspection");

		testStepInfo("WR-V-35484-0530.57");
		accessControl.gridContentCheck("SPC", "Software Process Control");

		testStepInfo("WR-V-35484-0530.58");
		accessControl.gridContentCheck("SR", "Supplier Rating");

		testStepInfo("WR-V-35484-0530.59");
		accessControl.gridContentCheck("TM", "Training Management");

		testStepInfo("WR-V-35484-0530.60");
		accessControl.gridContentCheck("TCM", "Temperature Controlled Material");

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
		clickOnAccessControlTab("Login Id");
		accessControl.enterQueryDetails("Login Id", getConfigProperty("UserName"));
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Business Unit");
		accessControl.actionBusinessUnit("New");
		accessControl.businessUnit();
		accessControl.verifyReadOnlyBusinessUnit();

		if (accessControl.testFailure || administration.testFailure || setup.testFailure) {
			this.testFailure = true;
		}
	}
}