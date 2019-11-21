/*
 * [TQ-251][SM_REQN_1695] The Application shall provide the ability to mark a "Task Complete" on a task row to populate the Completed by, Date Completed fields and clear out the Escalation fields with task revision, revised by, date revised, and audit trail
 * [TQ-271][SM_REQN_1696] The Application shall provide the ability to unmark a "Task Complete" on a task row and clear the Completed by, Date Completed fields, and populate the Escalation fields with task revision, revised by, date revised, and audit trail
 * [TQ-272][SM_REQN_1697] The Application shall provide the ability to mark a "Inspection Complete" on a task row to populate the Inspected By, Date Inspected fields and clear out the Escalation fields with task revision, revised by, date revised, and audit trail
 * [TQ-273][SM_REQN_1698] The Application shall provide the ability to unmark a "Task Complete" an "Inspection Complete" on a task row and clear the Inspected By, Date Inspected fields, and populate the Escalation fields
 * [TQ-276][SM_REQN_1701] The Application shall require an "Date Action Due" for a Task Row if the "Assigned to is populated based on NC Type Escalation parameter.
 * [TQ-275][SM_REQN_1700] The Application shall validate that the Task Plan "Assigned to" is a valid active TIPQA Login ID
 * [TQ-279][SM_REQN_1704] The Application shall provide the ability to set the Date Action Due value including escalation based on the NC Type
 * [TQ-280][SM_REQN_1705] The Application shall provide the ability to set the Date Extended value including escalation based on the NC Type
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class SM_REQN_1695 extends ApplicationKeywords{

    BaseClass obj;
    AccessControl accessControl;
    Nonconformance nonConformance;
    NC_Type_Setup ncTypeSetup;

    public SM_REQN_1695(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * Validate marking a "Task Complete" checkbox on a task row to populate the Completed by, Date Completed fields
     * Validate marking a "Inspection Complete" checkbox on a task row to populate the Completed by, Date Completed fields
     * Validate Un-marking a "Task Complete" checkbox on a task row and clear the Completed by, Date Completed fields
     * Validate Un-marking checkbox "Task Complete" and "Inspection Complete" on a task row and clear the Inspected By, Date Inspected.
     * Validate "Date Action Due" for a Task Row if the "Assigned to is populated based on NC Type Escalation parameter
     * Validate marking a "Task Complete" is not possible without setting a 'Assign To'
     */
    public void sM_REQN_1695() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        accessControl = new AccessControl(obj);
        ncTypeSetup = new NC_Type_Setup(obj);
        String currentDate;
        String userName;
        String ncNumber;
        String futureDateValue;
        String pastDate;
        String dateCompleted;
        String dateInspected;

        //TEST1: Marking a "Task Complete" checkbox on a task row.
        //TEST1: Marking a "Inspection Complete" checkbox on a task row to populate the Inspected By, Date Inspected fields.
        //TEST1: Un-marking a "Task Complete" checkbox on a task row and clear the Completed by, Date Completed fields.
        //TEST1: Un-marking checkbox "Task Complete" and "Inspection Complete" on a task row and clear the Inspected By, Date Inspected.
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        selectDropDownValue("Module", "NC", false, true);
        filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow to Mark Task Complete");

        clickOnTab("Security Group List");
        filterGridColumn("Security Group", "ENGINEER");
        accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow to Mark Task Complete");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", true);
        selectDropDownValue("Require Task Code(s) to include Assigned to Information before completing", "P", false, false);
        clickOnConfigurationButton("Save", "pageContent");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        // Start: [TQ-276][SM_REQN_1701]
        clickOnTab("Notifications");
        ncTypeSetup.subTabCodeUsage("Escalation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Require An Action Due Date for Any Task that is Assigned to a Loginid", true);
        logout();
        login();

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        clickOnButton("Process");
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        clickOnButton("Process");
        clickOnButton("Process");
        nonConformance.verifyNcStatus("WPD");
        nonConformance.verifySelectDeselectCheckbox("Detail Task Planning Required for this line item", true);
        clickOnTab("Discrepancy");
        clickOnButton("Task Planning");
        // Start: [TQ-275][SM_REQN_1700]
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Task Complete", true);
        nonConformance.clickOnTaskPlanningOkButton();
        nonConformance.iSSpecificPopUpMessageVisible("Please Assign the task before completing.");
        nonConformance.clickInWarningMessageButton("Ok", null);
        // End: [TQ-275][SM_REQN_1700]
        nonConformance.clickOnTaskPlanningGridFirstRowIcon("Assigned To");
        userName = getConfigProperty("UserName");
        currentDate = nonConformance.getCurrentDate("M/dd/yyyy");
        nonConformance.setValueInSpecificField("Login ID", userName, true);
        clickOnConfigurationButton("Query", "findLoginIdQuery");
        clickOnConfigurationButton("Ok", "findLoginIdQueryResult");
        nonConformance.setValueIntoTaskPlanningGridFirstRow("Date Action Due", currentDate);
        nonConformance.setValueIntoTaskPlanningGridFirstRow("Date Extended", currentDate);
        nonConformance.setValueIntoResultsField("Testing Result Comment");
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Task Complete", true);
        // End: [TQ-276][SM_REQN_1701]
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Inspection Complete", true);
        nonConformance.clickOnTaskPlanningOkButton();
        clickOnButton("Task Planning");
        pastDate = getPastDate(1, "M/dd/yyyy");
        dateCompleted = nonConformance.getValueFromTaskPlanningGrid("Date Completed");
        if (pastDate.equals(dateCompleted) || currentDate.equals(dateCompleted)){
            testStepPassed("'Date Completed' value is same as expected one");
        }else{
            testStepFailed("'Date Completed' value is not same as expected one");
        }
        dateInspected = nonConformance.getValueFromTaskPlanningGrid("Date Inspected");
        if (pastDate.equals(dateInspected) || currentDate.equals(dateInspected)){
            testStepPassed("'Date Inspected' value is same as expected one");
        }else{
            testStepFailed("'Date Inspected' value is not same as expected one");
        }
        nonConformance.clickOnAccessControlButton("Column Chooser", "ncTaskPlanGridContainer");
        ncTypeSetup.verifySelectDeselectCheckboxInColumnChooser("Skill Level", false);
        nonConformance.clickOnAccessControlButton("Column Chooser", "ncTaskPlanGridContainer");
        ncTypeSetup.verifySelectDeselectCheckboxInColumnChooser("NC Letter", false);
        assertEquals(nonConformance.getValueFromTaskPlanningGrid("Inspected By"), userName, "'Inspected By' value is not same as expected one :"+userName);
        nonConformance.clickOnAccessControlButton("Column Chooser", "ncTaskPlanGridContainer");
        ncTypeSetup.verifySelectDeselectCheckboxInColumnChooser("Skill Level", true);
        nonConformance.clickOnAccessControlButton("Column Chooser", "ncTaskPlanGridContainer");
        ncTypeSetup.verifySelectDeselectCheckboxInColumnChooser("NC Letter", true);
        assertEquals(nonConformance.getValueFromTaskPlanningGrid("Completed By"), userName, "'Completed By' value is not same as expected one :"+userName);
        nonConformance.clickOnTaskPlanningOkButton();
        clickOnButton("Task Planning");
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Inspection Complete", false);
        nonConformance.selectDeselectTaskPlanningGridFirstRowCheckbox("Task Complete", false);
        nonConformance.clickOnTaskPlanningOkButton();
        clickOnButton("Task Planning");
        assertEquals(nonConformance.getValueFromTaskPlanningGrid("Inspected By"), "", "'Inspected By' value not cleared after unchecking the Inspection Complete checkbox");
        assertEquals(nonConformance.getValueFromTaskPlanningGrid("Date Completed"), "", "'Date Completed' value is not cleared after unchecking the Task Complete checkbox");
        assertEquals(nonConformance.getValueFromTaskPlanningGrid("Completed By"), "", "'Completed By' value is not cleared after unchecking the Task Complete checkbox");
        assertEquals(nonConformance.getValueFromTaskPlanningGrid("Date Inspected"), "", "'Date Inspected' value is not cleared after unchecking the Inspection Complete checkbox");
        nonConformance.clickOnTaskPlanningOkButton();
        ncNumber = nonConformance.GetStatus("NC Number");
        clickOnButton("Process");
        nonConformance.verifyNcStatus("WD");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save", "pageContent");
        nonConformance.verifySelectDeselectCheckbox("Detail Task Planning Required for this line item", true);
        clickOnButton("Task Planning");
        nonConformance.clickOnTaskPlanningOkButton();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Escalation");
        selectDropDownValue("NC Type", "RI", false, true);
        nonConformance.setValueInSpecificField("NC Number", ncNumber);
        nonConformance.clickOnAccessControlButton("Ok", "pageContent");
        clickOnTab("Result");
        String textFieldValue = nonConformance.getTextFromInputField("Date Next Escalation Due");
        futureDateValue = getFutureDate(1, "yyyy-MM-dd");
        if (futureDateValue.equals(textFieldValue) || currentDate.equals(textFieldValue)){
            testStepPassed("'Date Next Escalation Due' value is same as expected one");
        }else{
            testStepFailed("Date Next Escalation Due: "+textFieldValue+" is not same as expected future date: "+futureDateValue);
        }

        //Revert back "Require Task Code(s) to include Assigned to Information before completing" to N
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        selectDropDownValue("Require Task Code(s) to include Assigned to Information before completing", "N", false, false);
        clickOnConfigurationButton("Save", "pageContent");

        if (nonConformance.testFailure || accessControl.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
