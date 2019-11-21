/***
* [TQ-301][SM_REQN_1763] The Application shall reassign the NC to the Auto_Assign Value for the NC Type when processing from status to status
* [TQ-303][SM_REQN_1767] The Application shall present a list of the Login ID associated to the Auto_Assign Approval Group if the Approval Group parameter "Force Login ID to be used when reassigning to this approval group" is (T)rue
*   
*/
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQN_1763 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	CodeMaintenance codeMaintenance;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQN_1763(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify that the Application shall reassign the NC to the Auto_Assign Value for the NC Type when processing from status to status
	 * Verify that the Application shall present a list of the Login ID associated to the Auto_Assign Approval Group if the Approval Group parameter "Force Login ID to be used when reassigning to this approval group" is (T)rue
	 * 
	 */
	public void sM_REQN_1763() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		codeMaintenance = new CodeMaintenance(obj);
		String sprAssignee = "admin";
		String wcaAssignee = "sumit";
		String wpdAssignee = "enosis";
		String wdAssignee = "indium";
		
		clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
		clickOnButton("Ok");
		filterGridColumn("Approval Group", "Indium");
		accessControl.clickOnApprovalGroupGridRow("", true);
		clickOnTab("Approval Group");
		nonConformance.verifySelectDeselectCheckbox("Force Login ID to be used when reassigning to this Approval Group", true);
		clickOnConfigurationButton("Save","pageContent");

		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Activation");
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
		ncSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
		ncSetup.subTabCodeUsage("Auto Assign");
		nonConformance.setValueInSpecificField("SPR", sprAssignee, true);
		nonConformance.setValueInSpecificField("WCA", wcaAssignee, true);
		nonConformance.setValueInSpecificField("WPD", wpdAssignee, true);
		nonConformance.setValueInSpecificField("WD", wdAssignee, true);
		nonConformance.setValueInSpecificField("WCL", wpdAssignee, true);
		clickOnConfigurationButton("Save","pageContent");

		clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
        ncSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        clickOnButton("Process");
        assertEquals(nonConformance.getNcStatus(), "SPR", "Status has not been processed to SPR.");
        clickOnButton("Process");
        assertEquals(nonConformance.getNcStatus(), "WCA", "Status has not been processed to WCA.");
        assertEquals(nonConformance.GetStatus("Assigned To"), wcaAssignee, "On Assigned to supervisor name in not matched.");
        clickOnButton("Process");
        assertEquals(nonConformance.getNcStatus(), "WPD", "Status has not been processed to WPD.");
        assertEquals(nonConformance.GetStatus("Assigned To"), wpdAssignee, "On Assigned to supervisor name in not matched.");
        clickOnButton("Process");
        assertEquals(nonConformance.getNcStatus(), "WD", "Status has not been processed to WD.");
        assertEquals(nonConformance.GetStatus("Assigned To"), wdAssignee, "On Assigned to supervisor name in not matched.");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
        waitForLoadingSpinner();
        clickOnButton("Process");
        nonConformance.setValueInSpecificField("Login ID", "admin", true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        waitForLoadingSpinner();
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        assertEquals(nonConformance.getNcStatus(), "WCL", "Status has not been processed to WCL.");
        assertEquals(nonConformance.GetStatus("Assigned To"), wpdAssignee, "On Assigned to supervisor name in not matched.");
        clickOnButton("Process");
        assertEquals(nonConformance.getNcStatus(), "CLS", "Status has not been processed to CLS.");
        
        /* Revert back Activation settings in NC Type Setup */
		reLogin();
        clickOnSideTab("Access Control");
		clickOnAccessControlTab("Approval Group");
		clickOnButton("Ok");
		filterGridColumn("Approval Group", "Indium");
		accessControl.clickOnApprovalGroupGridRow("", true);
		clickOnTab("Approval Group");
		nonConformance.verifySelectDeselectCheckbox("Force Login ID to be used when reassigning to this Approval Group", false);
		clickOnConfigurationButton("Save","pageContent");
		
        clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Activation");
		ncSetup.subTabCodeUsage("Auto Assign");
		nonConformance.clearSpecificInputField("SPR", true);
		nonConformance.clearSpecificInputField("WCA", true);
		nonConformance.clearSpecificInputField("WPD", true);
		nonConformance.clearSpecificInputField("WD", true);
		nonConformance.clearSpecificInputField("WCL", true);
		clickOnConfigurationButton("Save","pageContent");
		
		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}

	}
}
