/***
* [TQ-230][SM_REQ_967] The Application shall have ability to restrict task complete editing to "Assigned To" Login ID / Approval Group.
*
*/
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQ_967 extends ApplicationKeywords {
	BaseClass obj;
	AccessControl accessControl;
	Login_Logout login_logout;
	Setup setup;
	Nonconformance nonConformance;
	NC_Type_Setup ncSetup;
	
	public SM_REQ_967(BaseClass obj) {
		super(obj);
		this.obj = obj;

	}
	
	/***
	 * Verify that the Application shall have ability to restrict task complete editing to 'Assigned To' Login ID / Approval Group.
	 * 
	 */
	public void sM_REQ_967() {
		obj.driver = driver;
		ncSetup = new NC_Type_Setup(obj);
		nonConformance =new Nonconformance(obj);
		accessControl = new AccessControl(obj);
		String currentDate;
		String ncNumber;
		 
		clickOnSideTab("Nonconformance");
		clickOnAccessControlTab(GOR.ncTypeSubMenu);
		nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
		clickOnTab("Activation");
		ncSetup.checkbeforeProcessingFollowingStatus("Task Planning", "Detail Task Planning Required");
		ncSetup.checkbeforeProcessingFollowingStatus("Task Planning", "Restrict Task/Inspection Complete editing to Assigned To Login ID / Approval Group");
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
        ncSetup.checkorUnchecktheLabel("Detail Task Planning Required for this line item", "GeneralView", "uncheck");
        clickOnButton("Process");
        clickOnButton("Process");
        ncSetup.checkorUnchecktheLabel("Detail Task Planning Required for this line item", "GeneralView", "check");
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        clickOnButton("Task Planning");
        waitForLoadingSpinner();
        nonConformance.clickOnTaskPlanningGridFirstRowIcon("Assigned To");
        currentDate = nonConformance.getCurrentDate("M/dd/yyyy");
        nonConformance.setValueInSpecificField("Login ID", "indium", true);
        clickOnConfigurationButton("Query", "findLoginIdQuery");
        clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
        nonConformance.setValueIntoTaskPlanningGridFirstRow("Date Action Due", currentDate);
        nonConformance.setValueIntoResultsField("Test Automation");
        nonConformance.clickOnTaskPlanningOkButton();
        ncNumber = nonConformance.GetStatus("NC Number");
        
        logout();
        login("indium", "indium1");
        
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.selectQueryOption("NC Number");
        nonConformance.selectQueryConditionOption("Equals");
        nonConformance.insertDataInSearchField(ncNumber);
        clickOnButton("Find");
        
        clickOnTab("Discrepancy");
        clickOnButton("Task Planning");
		nonConformance.setValueIntoResultsField("Test Automation");
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Task Complete", true);
        nonConformance.clickOnTaskPlanningOkButton();
        waitForLoadingSpinner();
        clickOnButton("Process");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
        waitForLoadingSpinner();
        clickOnButton("Process");
        
        nonConformance.setValueInSpecificField("Login ID", "indium", true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        waitForLoadingSpinner();
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        
        clickOnButton("Task Planning");
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Inspection Complete", true);
        nonConformance.clickOnTaskPlanningOkButton();
        waitForLoadingSpinner();
        clickOnButton("Process");
        
        assertEquals(nonConformance.getNcStatus(), "CLS", "Correct NC status not found.");

        /* Revert back Activation settings in NC Type Setup */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncSetup.uncheckNCTypeActivationTabCheckbox("Task Planning", "Detail Task Planning Required");
        ncSetup.uncheckNCTypeActivationTabCheckbox("Task Planning", "Auto Process Nonconformance to CLS when All Tasks are Complete");
        clickOnConfigurationButton("Save", "pageContent");
		
		if (nonConformance.testFailure || ncSetup.testFailure || accessControl.testFailure || obj.testFailure) {
			this.testFailure = true;
		}

	}
}
