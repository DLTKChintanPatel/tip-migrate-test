/***
 * [TQ-246][SM_REQN_1690] The Application shall provide the ability to move a task up in the list row position
 * [TQ-247][SM_REQN_1691] The Application shall provide the ability to move a task down in the list row position
 * [TQ-248][SM_REQN_1692] The Application shall re_sequence a row when moved up or down without audit trail write until save is pressed
 * [TQ-249][SM_REQN_1693] The Application shall not allow edit of the Task Sequence field
 * [TQ-250][SM_REQN_1694] The Application shall provide the ability to "Re_sequence Plan" to re_number task sequence numbers starting with 1, top down
 *
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.AccessControl;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;

public class SM_REQN_1690 extends ApplicationKeywords {

    BaseClass obj;
    AccessControl accessControl;
    Nonconformance nonConformance;
    NC_Type_Setup ncTypeSetup;

    public SM_REQN_1690(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }

    /***
     * Validate move a task up in the list row position
     * Validate move a task down in the list row position
     * Validate re_sequence a row when moved up or down without audit trail write until save is pressed
     * Validate user is not allow edit of the Task Sequence field
     * Validate "Re_sequence Plan" to renumber task sequence numbers starting with 1, top down
     */
    public void sM_REQN_1690() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        accessControl = new AccessControl(obj);
        ncTypeSetup = new NC_Type_Setup(obj);

        //TEST1: Selected Task Code row would move up in the list grid.
        //TEST1: Selected Task Code row would move down in the list grid.
        //TEST1: Task Sequence field.
        //TEST1: renumber task sequence numbers starting with 1, top down.
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        selectDropDownValue("Module", "NC", false, true);
        filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow Add, Delete and Sequencing of Task Plan");

        clickOnTab("Security Group List");
        filterGridColumn("Security Group", "ENGINEER");
        accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow Add, Delete and Sequencing of Task Plan");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Bypass Waiting Approval Status if Disposition Code has no related Approvals", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", true);

        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WA - Waiting Approval", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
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
        clickOnButton("Insert Tasks");
        clickOnButton("Insert");
        clickOnButton("Insert Tasks");
        clickOnButton("Insert");
        nonConformance.clickOnTaskPlanningOkButton();
        clickOnButton("Task Planning");
        nonConformance.checkSpecificColumnNonEditableInTaskPlanningGrid("Task Sequence");
        String columnValueBeforeDrag = nonConformance.getValueFromTaskPlanningGrid("Task Code");
        nonConformance.dragAndDropTaskPlanningGridRow("1", "3");
        nonConformance.dragAndDropTaskPlanningGridRow("1", "3");
        nonConformance.dragAndDropTaskPlanningGridRow("1", "3");
        String columnValueAfterDrag = nonConformance.getValueFromTaskPlanningGrid("Task Code");
        assertEquals(columnValueBeforeDrag, columnValueAfterDrag, "Drag and drop was not successful");
        String columnValueBeforeDelete = nonConformance.getValueFromTaskPlanningGrid("Task Sequence");
        nonConformance.clickOnDeleteTasksButton();
        clickOnButton("Resequence Plan");
        String columnValueAfterDelete = nonConformance.getValueFromTaskPlanningGrid("Task Sequence");
        assertEquals(columnValueBeforeDelete, columnValueAfterDelete, "Task Sequence was not re-dequenced after clicking on the Resequence Plan button");
        assertEquals(Integer.toString(nonConformance.getTotalRowCountFromTaskPlanningGrid()), "2", "Task code is not deleted from the grid");

        //Revert back 'Detail Task Planning Required'
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        filterGridColumn("NC Type", "RI");
        nonConformance.clickOnNCListGridRowItem("RI", false);
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);

        if (nonConformance.testFailure || accessControl.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
