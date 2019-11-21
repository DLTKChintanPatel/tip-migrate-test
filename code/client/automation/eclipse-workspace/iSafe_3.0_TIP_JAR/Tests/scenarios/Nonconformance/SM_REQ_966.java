/*
 * [TQ-229][SM_REQ_966] The Application shall auto process NC to CLS when all tasks are Completed.
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import iSAFE.GOR;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.*;

public class SM_REQ_966 extends ApplicationKeywords{

    BaseClass obj;
    AccessControl accessControl;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;

    public SM_REQ_966(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * Test1: Ensure that no other NC Type validations need to be met.  Confirm that the NC record would process to CLS, with no other processing required.
     * TEST2:  1. Process a new NC to Status: WD.
     * 2. Add multiple Tasks to Letter "A".  Save Updates.
     * 3. Do not Complete the Inspection / Task checkboxes.
     * 4. While still at Status: WD, Delete each of the Task Codes that were added to the NC.
     */
    public void sM_REQ_966() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        accessControl = new AccessControl(obj);
        ncSetup = new NC_Type_Setup(obj);
        String currentDate;
        String userName;

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncSetup.checkNCTypeActivationTabCheckbox("Task Planning", "Detail Task Planning Required");
        ncSetup.checkNCTypeActivationTabCheckbox("Task Planning", "Auto Process Nonconformance to CLS when All Tasks are Complete");
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "RI", "NcTypeSelect");
        ncSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        clickOnButton("Process");
        nonConformance.verifyNcStatus("SPR");
        ncSetup.checkorUnchecktheLabel("Detail Task Planning Required for this line item", "GeneralView", "uncheck");
        clickOnButton("Process");
        nonConformance.verifyNcStatus("WCA");
        clickOnButton("Process");
        nonConformance.verifyNcStatus("WPD");
        clickOnButton("Process");
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        nonConformance.addATaskPlan("NCDispositionId", "Task Planning");
        clickOnButton("Task Planning");
        nonConformance.clickOnTaskPlanningGridFirstRowIcon("Assigned To");
        userName = getConfigProperty("UserName");
        currentDate = nonConformance.getCurrentDate("M/dd/yyyy");
        nonConformance.setValueInSpecificField("Login ID", userName, true);
        clickOnConfigurationButton("Query", "findLoginIdQuery");
        clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
        nonConformance.setValueIntoTaskPlanningGridFirstRow("Date Action Due", currentDate);
        nonConformance.setValueIntoResultsField("Test Automation");
        nonConformance.clickOnTaskPlanningOkButton();
        clickOnButton("Task Planning");
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Task Complete", true);
        nonConformance.clickOnTaskPlanningOkButton();
        clickOnButton("Process");
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        clickOnButton("Mark As Approved");
        clickOnConfigurationButton("Yes", "markAsApproval");
        nonConformance.verifyNcStatus("WCL");
        clickOnButton("Process");
        nonConformance.iSSpecificPopUpMessageVisible("Can not Close NC. Please complete available task plans first.");
        nonConformance.clickInWarningMessageButton("Ok", "");

        /* Revert back Activation settings in NC Type Setup */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncSetup.uncheckNCTypeActivationTabCheckbox("Task Planning", "Detail Task Planning Required");
        ncSetup.uncheckNCTypeActivationTabCheckbox("Task Planning", "Auto Process Nonconformance to CLS when All Tasks are Complete");
        clickOnConfigurationButton("Save", "pageContent");

        if (nonConformance.testFailure || accessControl.testFailure || ncSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
