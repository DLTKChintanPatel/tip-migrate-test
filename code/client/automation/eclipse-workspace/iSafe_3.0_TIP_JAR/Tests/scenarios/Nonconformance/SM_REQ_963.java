/*
 * [TQ-226][SM_REQ_963] The application shall force the portal user to enter comments prior to completing task, based on setup.
 * [TQ-228][SM_REQ_965] The Application shall allow the portal user to consolidate task plan work to single task plan separated by NC letter.
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class SM_REQ_963 extends ApplicationKeywords{

    BaseClass obj;
    AccessControl accessControl;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;

    public SM_REQ_963(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * Verify that the Portal user would not be able to Complete the Task Code(s) without entering Comments in the Task Planning Results Comments section.
     * Verify that All Task Plans associated with the NC Letter for the given NCSN will be shown on one NC Task Plan screen but separated by the NC Letter and Sequence Number.
     */
    public void sM_REQ_963() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        accessControl = new AccessControl(obj);
        ncSetup = new NC_Type_Setup(obj);
        String currentDate;
        String userName;

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","NC","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncSetup.checkNCTypeActivationTabCheckbox("Task Planning", "Detail Task Planning Required");
        ncSetup.checkNCTypeActivationTabCheckbox("Select Only One", "Consolidate Task Plan work to a single Task Plan separated by NC Letter");
        selectDropDownValue("Require text to be entered in Task Planning Results prior to marking a Task as Complete", "P", false);
        clickOnConfigurationButton("Save", "pageContent");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type", "NC", "NcTypeSelect");
        ncSetup.typeInputLabel("Lot", "QuantityView", "1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        nonConformance.clickOnAddLetterButton();
        nonConformance.setValueInSpecificField("Quantity", "1");
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        clickOnButton("Process");
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        nonConformance.clickOnTaskPlanningButton();
        assertEquals(getGridColumnValue("ncTaskPlanGridContainer", "NC Letter"), "A", "NC Letter column value should be A");
        assertEquals(getGridColumnValue("ncTaskPlanGridContainer", "Task Sequence"), "1", "Task Sequence column value should be 1");
        nonConformance.clickOnTaskPlanningOkButton();
        nonConformance.clickOnLastLetterButton();
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        nonConformance.clickOnTaskPlanningButton();
        nonConformance.sortGridColumn("ncTaskPlanGridContainer", "Task Sequence", "descending");
        assertEquals(getGridColumnValue("ncTaskPlanGridContainer", "NC Letter"), "B", "NC Letter column value should be B");
        assertEquals(getGridColumnValue("ncTaskPlanGridContainer", "Task Sequence"), "2", "Task Sequence column value should be 2");
        nonConformance.clickOnTaskPlanningOkButton();
        clickOnButton("Process");
        clickOnButton("Process");
        nonConformance.verifyNcStatus("WPD");
        nonConformance.verifySelectDeselectCheckbox("Detail Task Planning Required for this line item", true);
        clickOnTab("Discrepancy");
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
        nonConformance.clickOnTaskPlanningButton();
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Task Complete", true);
        nonConformance.clickOnTaskPlanningOkButton();
        clickOnButton("Task Planning");
        assertEquals(nonConformance.getValueFromTaskPlanningGrid("Date Completed"), currentDate, "'Date Modified' value is not same as expected one :"+currentDate);
        assertEquals(nonConformance.getValueFromTaskPlanningGrid("Completed By"), userName, "'Who Modified' value is not same as expected one :"+userName);
        nonConformance.clickOnTaskPlanningOkButton();

        /* Revert back Activation settings in NC Type Setup */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","NC","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncSetup.uncheckNCTypeActivationTabCheckbox("Task Planning", "Detail Task Planning Required");
        ncSetup.checkNCTypeActivationTabCheckbox("Select Only One", "Apply Line A Task Plan to the entire Nonconformance");
        selectDropDownValue("Require text to be entered in Task Planning Results prior to marking a Task as Complete", "N", false);
        clickOnConfigurationButton("Save", "pageContent");

        if (nonConformance.testFailure || accessControl.testFailure || ncSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
