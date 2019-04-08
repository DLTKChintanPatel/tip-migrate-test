package scenarios.CodeMaintenance.ExportLicense;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;

public class TC011_04_PartNumber_Relation extends ApplicationKeywords {

	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Administration administration;

	public TC011_04_PartNumber_Relation(BaseClass obj) {
		super(obj);
		this.obj = obj;
	}

	public void exportLicense_PartNumberRelation() {
		obj.driver = driver;
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		String loginIdFieldName = retrieve("LoginIdFieldName");
		String loginId = retrieve("LoginId");
		String exportLicense = retrieve("ExportLicense");
		String exportLoginId = retrieve("ExportLoginId");
		String partNumber = retrieve("PartNumber");
		String partDescription = retrieve("PartDescription");
		String revision = retrieve("Revision");
		String dateRevised = retrieve("DateRevised");
		String revisedBy = retrieve("RevisedBy");
		String mbu = retrieve("MBU");
		String cbu = retrieve("CBU");
		String partNumber1 = retrieve("PartNumber1");
		String partNumber2 = retrieve("PartNumber2");
		String partNumber3 = retrieve("PartNumber3");
		String partNumberRelationGridId = "pnExportRelListGridContainer";
		String findPartNumberGridId = "partNumberListGridContainer";
		/*clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");*/
/*		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Export License");
		administration.enterDatainInputBox("Export License", exportLicense, "reporting");
		clickOnButton("Ok");
		administration.clickOnExistingColumn("gridListContainer", "Export License", exportLicense);
		administration.doubleClickOnElement("Export License", exportLicense);
		clickOnTab("");

		// WR-V-35484-0430.01
		administration.verifyTabMayPresent("Part Number Relation");

		// WR-V-35484-0430.02
		administration.verifyGridMayPresent(partNumberRelationGridId);

		// WR-V-35484-0430.03
		administration.verifyColumnHeader("Part Number", partNumberRelationGridId);
		administration.verifyTableContains("Part Number", partNumber, partNumberRelationGridId);

		// WR-V-35484-0430.04
		administration.verifyColumnHeader("Description", partNumberRelationGridId);
		administration.verifyTableContains("Description", partDescription, partNumberRelationGridId);

		// WR-V-35484-0430.05
		administration.verifyColumnHeader("Revision", partNumberRelationGridId);
		administration.verifyTableContains("Revision", revision, partNumberRelationGridId);

		// WR-V-35484-0430.06
		administration.verifyColumnHeader("Date Revised", partNumberRelationGridId);
		administration.verifyTableContains("Date Revised", dateRevised, partNumberRelationGridId);

		// WR-V-35484-0430.07
		administration.verifyColumnHeader("Revised By", partNumberRelationGridId);
		administration.verifyTableContains("Revised By", revisedBy, partNumberRelationGridId);

		// WR-V-35484-0430.08
		administration.isInsertMultipleButtonPresentinGridHeader(partNumberRelationGridId);

		// WR-V-35484-0430.09
		// ----------------------------------------------------------------------
		administration.clickonGridButton("pageContent", "Insert Multiple");
		administration.validateInputFieldDisplayed("Part Number");
		administration.validateInputFieldDisplayed("Description");
		administration.validateInputFieldDisplayed("Part Group");
		administration.validateInputFieldDisplayed("Commodity Code");
		administration.validateInputFieldDisplayed("Route Code");
		administration.validateInputFieldDisplayed("Alternate Manufacturer Part Number");
		administration.validateDivCheckboxDisplayed("Make");
		administration.verifyDivCheckboxisIntermediate("Make");
		administration.validateDivCheckboxDisplayed("Buy");
		administration.verifyDivCheckboxisIntermediate("Buy");
		administration.validateDivCheckboxDisplayed("Inspection Required");
		administration.verifyDivCheckboxisIntermediate("Inspection Required");
		administration.validateDivCheckboxDisplayed("RI Planning Required");
		administration.verifyDivCheckboxisIntermediate("RI Planning Required");
		accessControl.verifyRadioButton("Engineering");
		accessControl.verifyRadioButton("Manufacturing");
		accessControl.verifyRadioButton("Phantom");
		// -----------------------------------------------------------------------------------------

		// WR-V-35484-0430.10
		clickOnButton("QUERY");
		administration.verifyTableContains("Business Unit", mbu, findPartNumberGridId);
		administration.verifyTableContains("Business Unit", cbu, findPartNumberGridId);

		// WR-V-35484-0430.11
		administration.selectRowCheckboxInGrid(findPartNumberGridId, "Part Number", partNumber1);
		administration.selectRowCheckboxInGrid(findPartNumberGridId, "Part Number", partNumber2);
		administration.selectRowCheckboxInGrid(findPartNumberGridId, "Part Number", partNumber3);
		administration.verifyRowIsSelected(findPartNumberGridId, "Part Number", partNumber1);
		administration.verifyRowIsSelected(findPartNumberGridId, "Part Number", partNumber2);
		administration.verifyRowIsSelected(findPartNumberGridId, "Part Number", partNumber3);
		clickOnButton("OK");
		administration.verifyTableContains("Part Number", partNumber1, partNumberRelationGridId);
		administration.verifyTableContains("Part Number", partNumber2, partNumberRelationGridId);
		administration.verifyTableContains("Part Number", partNumber3, partNumberRelationGridId);

		// TODO: WR-V-35484-0430.27
		clickOnButton("Save");

		// WR-V-35484-0430.23
		administration.clickOnExistingRow("Part Number", partNumber1, partNumberRelationGridId);
		clickOnConfigurationButton("Delete", "elPn");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");

		// WR-V-35484-0430.24 & WR-V-35484-0430.25
		administration.verifyHeaderButtoninEditMode("Save");
		administration.verifyHeaderButtoninEditMode("Cancel");

		// WR-V-35484-0430.26
		clickOnButton("Cancel");
		administration.verifyTableContains("Part Number", partNumber1, partNumberRelationGridId);

		// WR-V-35484-0430.28
		administration.clickOnExistingRow("Part Number", partNumber1, partNumberRelationGridId);
		clickOnConfigurationButton("Delete", "elPn");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");
		administration.clickOnExistingRow("Part Number", partNumber2, partNumberRelationGridId);
		clickOnConfigurationButton("Delete", "elPn");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");
		administration.clickOnExistingRow("Part Number", partNumber3, partNumberRelationGridId);
		clickOnConfigurationButton("Delete", "elPn");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");
		administration.clickOnTabs("Export License");
		String oldRevision = administration.getFieldValue("Revision");
		clickOnButton("Save");
		String newRevision = administration.getFieldValue("Revision");
		if (oldRevision != newRevision) {
			testStepPassed("The Revision was updated successfully when the user saved a change.");
		} else {
			testStepFailed(
					"The Revision value remained the same, even though the user saved a new change to the record.");
		}
*/
		// TODO: WR-V-35484-0430.12 - Note: Clicking the + button does not open a find
		// form like the requirement mentions. On Hold for now.
		// TODO: WR-V-35484-0430.13 - Note: Clicking the + button does not open a find
		// form like the requirement mentions. On Hold for now.
		// TODO: WR-V-35484-0430.14 - Note: Clicking the + button does not open a find
		// form like the requirement mentions. On Hold for now.
		// TODO: WR-V-35484-0430.15 - Note: Clicking the + button does not open a find
		// form like the requirement mentions. On Hold for now.
		// TODO: WR-V-35484-0430.16
		// TODO: WR-V-35484-0430.17
		// TODO: WR-V-35484-0430.18
		// TODO: WR-V-35484-0430.19
		// TODO: WR-V-35484-0430.20
		// TODO: WR-V-35484-0430.21
		// TODO: WR-V-35484-0430.22

		// WR-V-35484-0430.12
		testStepInfo("WR-V-35484-0430.12");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Master Data");
		clickOnAccessControlTab("Item Master");
		administration.queryButton("Ok");
		administration.actionButtons("New");
		administration.creationPartNumber("partNumber");
		administration.typeInFunction("test32", "partNumber");
		waitTime(5);
		administration.actionButtons("Save");
		administration.actionButtons("Save");
		waitTime(5);
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Export License");
		accessControl.queryOkButton();
		administration.clickOnExistingColumn("gridListContainer","Export License","AUTOMATION");
		administration.doubleClickOnElement("Export License","AUTOMATION");
		clickOnTab("Part Number Relation");
		accessControl.singlerInsert("New");
		accessControl.partNumberInsert("test32");
		clickOnTab("Part Number Relation");
		accessControl.actionButtons("Save");
		
		
		//WR-V-35484-0430.13
		testStepInfo("WR-V-35484-0430.13");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Export License");
		accessControl.queryOkButton();
		administration.clickOnExistingColumn("gridListContainer","Export License","AUTOMATION");
		administration.doubleClickOnElement("Export License","AUTOMATION");
		clickOnTab("Part Number Relation");
		accessControl.singlerInsert("New");
		accessControl.partNumberInsert("autotest30");
		clickOnTab("Part Number Relation");
		accessControl.actionButtons("Save");
		
		//WR-V-35484-0430.14
		testStepInfo("WR-V-35484-0430.14");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Export License");
		accessControl.queryOkButton();
		administration.clickOnExistingColumn("gridListContainer","Export License","AUTOMATION");
		administration.doubleClickOnElement("Export License","AUTOMATION");
		clickOnTab("Part Number Relation");
		accessControl.singlerInsert("New");
		accessControl.partNumberInsert("autotest29");
		clickOnTab("Part Number Relation");
		accessControl.actionButtons("Save");
		

		
		

		

		if (accessControl.testFailure || administration.testFailure) {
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
