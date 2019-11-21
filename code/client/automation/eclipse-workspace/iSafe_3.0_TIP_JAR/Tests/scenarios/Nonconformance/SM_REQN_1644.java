/***
*[TQ-189][SM_REQN_1644] The Application shall reassign the NC to the current portal user's supervisor when processing a NC from a status of NEW to SPR if the Menu Item Access module = NC Module setup parameter "Supervisor review is required" = (T)rue
*[TQ-191][SM_REQN_1647] The Application shall hide the "Detail Task Planning Required for this line item" at a status of NEW, SPR, WPD, if WD Disposition status if activated for the NC Type
* 
*/
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQN_1644 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQN_1644(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify that the Application shall reassign the NC to the current portal user's supervisor when processing a NC from a status of NEW to SPR if the Menu Item Access module = NC Module setup parameter "Supervisor review is required" = (T)rue
	 * Verify that the Application shall hide the "Detail Task Planning Required for this line item" at a status of NEW, SPR, WPD, if WD Disposition status if activated for the NC Type
	 * 
	 */
	public void sM_REQN_1644() {
		obj.driver = driver;
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		ncSetup = new NC_Type_Setup(obj);
		String ncType;
						
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Login ID");
		accessControl.enterQueryDetails("Login ID", getConfigProperty("UserName"));
		accessControl.clickOnOK_Btn();
		clickOnTab("Current Business Unit");
		clickOnDots("Supervisor(Login Id)");
		accessControl.setValueInFindLoginIDPopup("Login ID", getConfigProperty("secondUsername"));
        clickOnConfigurationButton("Query", "findLoginIdQuery");
        clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Access Control");
		clickOnAccessControlTab("Menu Item Access");
		selectDropDownValue("Module", "NC", false, true);
		filterGridColumn("Security Group", "SUPERUSER");
		accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.selectNCSetupModalCheckbox("Supervisor Approval Required");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.selectNCSetupModalCheckbox("Allow Editing of Detail Task Planning Required Check Box");

		clickOnTab("Security Group List");
		filterGridColumn("Security Group", "ENGINEER");
		accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.selectNCSetupModalCheckbox("Supervisor Approval Required");
		clickOnTab("Menu Item Access");
		clickOnButton("Module Setup");
		accessControl.selectNCSetupModalCheckbox("Allow Editing of Detail Task Planning Required Check Box");

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		ncType = retrieve("NC_Type");
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab("Nonconformance");
		nonConformance.createNewNC("NC Type",ncType,"ncTypeListGridContainer");
		nonConformance.enterLOT_QTY("1");
		nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
		nonConformance.clickOnPopupSave();
		selectDropDownValue("Predisposition", "", true);
		nonConformance.clickInWarningMessageButton("Save","ncPageContainer");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("SPR");
		// TQ-189: This step is failing as supervisor is not 'Assigned To' NC owner.
		assertEquals(nonConformance.GetStatus("Assigned To"), getConfigProperty("UserName"), "On Assigned to supervisor name in not matched.");
		nonConformance.verifySelectDeselectCheckbox("Detail Task Planning Required for this line item", false);
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("WCA");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("WPD");
		nonConformance.ChangeStatus();
		nonConformance.verifyNcStatus("WD");
		nonConformance.clickOnAddLetterButton();
		clickOnConfigurationButton("Save","ncPageContainer");
		assertEquals(nonConformance.checkButtonIsVisibleorNot("NCDispositionId", "Task Planning"), false, "On discrepancy tab Task panning button is visible.");
		
		/* Revert back Activation settings in NC Type Setup */
		reLogin();
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		ncType = retrieve("NC_Type");
		filterGridColumn("NC Type", ncType);
		nonConformance.clickOnNCListGridRowItem(ncType, false);
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", true);
		
		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}

	}
}
