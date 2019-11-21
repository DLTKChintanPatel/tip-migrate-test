/***
 * [TQ-193][SM_REQN_1863] The Application shall have the ability to use the NC Type to Cause Code relation.
 * [TQ-194][SM_REQ_946] The Application shall allow portal user to add comments and attachments for cause for each letter.
 * [TQ-212][SM_REQ_989] The Application shall have ability to use NC type to cause code relation.
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Administration;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import pages.SupplierManagementModule.GeneralTabPage;
import iSAFE.GOR;


public class SM_REQN_1863_946 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	Administration administration;
	GeneralTabPage generalTab;
	
	public SM_REQN_1863_946(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify the ability to use the NC Type to Cause Code relation.
	 * Verify the ability to portal user to add comments and attachments for cause for each letter.
	 * 
	 */
	@SuppressWarnings("static-access")
	public void sM_REQN_1863_946() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		administration = new Administration(obj);
		generalTab = new GeneralTabPage(obj);
		String ncType;

		//[SM_REQN_1863] The ability to use the NC Type to Cause Code relation.
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		ncType = retrieve("NC_Type");
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Code Usage");
		ncSetup.subTabCodeUsage("Code Usage");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Use NC Type to Cause Code Relation", true);
		clickOnTab("Cause Code Relation");
		if (verifyGridIsEmpty(nonConformance.divIDncTypeCauseCodeRelationListGridContainer)){
		ncSetup.insertCodeNCType("cause", "HAN");
		}
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", "NC", "NcTypeSelect");
		nonConformance.enterLOT_QTY("1");
		nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		selectDropDownValue("Predisposition", "", true);
		nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("SPR");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("WCA");
		selectDropDownValue("Cause Code", "", true);
		selectDropDownValue("Corrective Action", "", true);
		nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("WPD");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("WD");

		//[SM_REQ_946] The ability to portal user to add comments and attachments for cause for each letter.
		reLogin();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type", ncType, "NcTypeSelect");
		nonConformance.enterLOT_QTY("1");
		nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		selectDropDownValue("Predisposition", "", true);
		nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("SPR");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("WCA");
		nonConformance.enterDatainTextFields("causeDescription", "Enosis Testing Text");
		generalTab.uploadAttachment("Insert File", "Ok", "Yes","Automation_Test.txt");
		administration.verifyFileMayInsert("Automation_Test.txt");
		nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("WPD");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("WD");

		/* Revert back NC Type settings and delete created Cause Code Relation */
		reLogin();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Code Usage");
		ncSetup.subTabCodeUsage("Code Usage");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Use NC Type to Cause Code Relation", false);
		clickOnTab("Cause Code Relation");
		ncSetup.deleteAllExistingDataFromCodeRelationTable("cause");
		clickOnConfigurationButton("Save","pageContent");

		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}

	}
}
