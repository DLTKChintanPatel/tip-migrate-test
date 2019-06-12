package scenarios.CodeMaintenance.ExportLicense;

import java.util.List;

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
		String upperPartNumberHeaderName = retrieve("UpperPartNumberHeaderName");
		String lowerPartNumberHeaderName = retrieve("LowerPartNumberHeaderName");
		String partDescription = retrieve("Description");
		String revision = retrieve("Revision");
		String dateRevised = retrieve("DataRevised");
		String revisedBy = retrieve("RevisedBy");
		String partNumberFindForm = retrieve("PartNumberFindForm");
		String upperPartNumberRelationGridId = "pnExportRelListGridContainer";
		String lowerPartNumberRelationGridId = "lowerPnExportRelListGridContainer";
		String tabPanel = "tab_identification";
		String findPartNumberGridId = "partNumberListGridContainer";
		/*clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails(loginIdFieldName, loginId);
		clickOnButton("Ok");*/
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Export License");
		//administration.enterDatainInputBox("Export License", exportLicense, "reporting");
		clickOnButton("Ok");
		administration.ClickOnFirstRow();
		//administration.doubleClickOnElement("Export License", exportLicense);
		clickOnTab("Part Number Relation");

		// WR-V-35484-0430.01
		testStepInfo("WR-V-35484-0430.01");
		administration.verifyTabMayPresent("Part Number Relation");
		//accessControl.deleteExistingGridRowInPartNumberRelation("Upper Part Number", "Do you want to Delete the Record?", "Yes");
		// WR-V-35484-0430.02
		testStepInfo("WR-V-35484-0430.02");
		administration.verifyGridMayPresent(upperPartNumberRelationGridId);

		// WR-V-35484-0430.03
		testStepInfo("WR-V-35484-0430.03");
		accessControl.verifyPartNumberColumnHeaderisPresent(upperPartNumberHeaderName, upperPartNumberRelationGridId,upperPartNumberHeaderName);
		accessControl.verifyPartNumberColumnHeaderisPresent(lowerPartNumberHeaderName, lowerPartNumberRelationGridId,lowerPartNumberHeaderName);

		// WR-V-35484-0430.04
		testStepInfo("WR-V-35484-0430.04");
		accessControl.verifyPartNumberColumnHeaderisPresent(partDescription, upperPartNumberRelationGridId,upperPartNumberHeaderName);
		accessControl.verifyPartNumberColumnHeaderisPresent(partDescription, lowerPartNumberRelationGridId,lowerPartNumberHeaderName);

		// WR-V-35484-0430.05
		testStepInfo("WR-V-35484-0430.05");
		accessControl.verifyPartNumberColumnHeaderisPresent(revision, upperPartNumberRelationGridId,upperPartNumberHeaderName);
		accessControl.verifyPartNumberColumnHeaderisPresent(revision, lowerPartNumberRelationGridId,lowerPartNumberHeaderName);

		// WR-V-35484-0430.06
		testStepInfo("WR-V-35484-0430.06");
		accessControl.verifyPartNumberColumnHeaderisPresent(dateRevised, upperPartNumberRelationGridId,upperPartNumberHeaderName);
		accessControl.verifyPartNumberColumnHeaderisPresent(dateRevised, lowerPartNumberRelationGridId,lowerPartNumberHeaderName);

		// WR-V-35484-0430.07
		testStepInfo("WR-V-35484-0430.07");
		accessControl.verifyPartNumberColumnHeaderisPresent(revisedBy, upperPartNumberRelationGridId,upperPartNumberHeaderName);
		accessControl.verifyPartNumberColumnHeaderisPresent(revisedBy, lowerPartNumberRelationGridId,lowerPartNumberHeaderName);

		// WR-V-35484-0430.08
		testStepInfo("WR-V-35484-0430.08");
		administration.isInsertMultipleButtonPresentinGridHeader(tabPanel);
		
		// WR-V-35484-0430.09
		testStepInfo("WR-V-35484-0430.09");
		clickOnButton("Insert Multiple");
		accessControl.verifyTheFindPartNumber(partNumberFindForm);
		clickOnConfigurationButton("Cancel", "partNumberQuery");
		
		// WR-V-35484-0430.24 & WR-V-35484-0430.25
		testStepInfo("WR-V-35484-0430.24 & WR-V-35484-0430.25");
		clickOnConfigurationButton("New", "elPn");
		clickOnButton("Query");
		String upperPartNumber = accessControl.clickOnFindFormFirstRow("Find Part Number");
		//administration.clickOnExistingRow("Part Number", "TESTING18", "partNumberListGridContainer");
		clickOnConfigurationButton("Ok","partNumberQuery");
		accessControl.verifyTheEditPartNumberRelation("Save");
		accessControl.verifyTheEditPartNumberRelation("Cancel");
		clickOnConfigurationButton("Save", "pageContent");

		// WR-V-35484-0430.23
		testStepInfo("WR-V-35484-0430.23");
		administration.clickOnExistingRow("Upper Part Number", upperPartNumber, upperPartNumberRelationGridId);
		clickOnConfigurationButton("Delete", "elPn");
		administration.clickonPopupButton("Do you want to Delete the Record", "Yes");
		clickOnConfigurationButton("Save", "pageContent");
		administration.verifyTableDoesNotContain("Upper Part Number", upperPartNumber , upperPartNumberRelationGridId);
		
		
		
		// WR-V-35484-0430.26
		testStepInfo("WR-V-35484-0430.26");
		clickOnConfigurationButton("New", "elPn");
		clickOnButton("Query");
		String findFormFirstRow = administration.ClickOnFindFormFirstRow("Find Part Number");
		clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
		administration.verifyTableContains("Upper Part Number", findFormFirstRow, upperPartNumberRelationGridId);
		clickOnConfigurationButton("Cancel", "pageContent");
		administration.verifyTableDoesNotContain("Upper Part Number", findFormFirstRow, upperPartNumberRelationGridId);
		
		
		// WR-V-35484-0430.28
		testStepInfo("WR-V-35484-0430.28");
		clickOnConfigurationButton("New", "elPn");
		clickOnButton("Query");
		administration.ClickOnFindFormFirstRow("Find Part Number");
		clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
		clickOnConfigurationButton("Save", "pageContent");
		clickOnTab("Export License");
		clickOnButton("Audit Trail");
		waitTime(2);
		int oldRevisionNumber=accessControl.getAuditTrailrevisionValue("auditTrailExportLicense");
		clickOnConfigurationButton("Ok","auditTrailExportLicense");
		clickOnTab("Part Number Relation");
		administration.ClickOnFirstRow();
		waitTime(2);
		clickOnConfigurationButton("Delete", "elPn");
		waitTime(2);
		clickOnConfigurationButton("Yes","partNumberRelWarningYesNoMess");
		clickOnConfigurationButton("Save", "pageContent");
		clickOnTab("Export License");
		clickOnButton("Audit Trail");
		waitTime(2);
		int newRevisionNumber=accessControl.getAuditTrailrevisionValue("auditTrailExportLicense");
		administration.verifyRevisionIncrement(oldRevisionNumber, newRevisionNumber);
		waitTime(2);
		clickOnConfigurationButton("Ok","auditTrailExportLicense");
		
		
	
		
		// WR-V-35484-0430.27
		testStepInfo("WR-V-35484-0430.27");
		clickOnTab("Part Number Relation");
		clickOnConfigurationButton("New", "elPn");
		clickOnButton("Query");
		String findFormFirstRow1 = administration.ClickOnFindFormFirstRow("Find Part Number");
		clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
		administration.verifyTableContains("Upper Part Number", findFormFirstRow1, upperPartNumberRelationGridId);
		clickOnConfigurationButton("Save", "pageContent");
		administration.verifyTableContains("Upper Part Number", findFormFirstRow1, upperPartNumberRelationGridId);
		
		
		
		
		


		
		// WR-V-35484-0430.11
		testStepInfo("WR-V-35484-0430.11");
		clickOnButton("Insert Multiple");
		clickOnButton("Query");
		accessControl.doubleClickFindFromCheckBox("findPartNumberQueryResult");
		List <String> rowvalues = accessControl.clickOnFindFormFirstThreeRow("Find Part Number");
		clickOnConfigurationButton("Ok", "findPartNumberQueryResult");
		
		
		
		
	
		/*	// WR-V-35484-0430.10
		clickOnButton("Query");
		administration.verifyTableContains("Business Unit", mbu, findPartNumberGridId);
		administration.verifyTableContains("Business Unit", cbu, findPartNumberGridId);
*/
		
		// TODO: WR-V-35484-0430.27
	/*	clickOnButton("Save");

	

		// WR-V-35484-0430.26
		clickOnButton("Cancel");
		administration.verifyTableContains("Part Number", partNumber1, upperPartNumberRelationGridId);

		// WR-V-35484-0430.28
		administration.clickOnExistingRow("Part Number", partNumber1, upperPartNumberRelationGridId);
		clickOnConfigurationButton("Delete", "elPn");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");
		administration.clickOnExistingRow("Part Number", partNumber2, upperPartNumberRelationGridId);
		clickOnConfigurationButton("Delete", "elPn");
		administration.clickonDeletePopupButton("Delete Record?", "Yes");
		administration.clickOnExistingRow("Part Number", partNumber3, upperPartNumberRelationGridId);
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
	/*	testStepInfo("WR-V-35484-0430.12");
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
*/		

		
		

		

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
