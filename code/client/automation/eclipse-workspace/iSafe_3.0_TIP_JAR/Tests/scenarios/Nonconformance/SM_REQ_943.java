/***
 * TQ-223 -> [SM_REQ_943] The Application shall allow portal user to insert task plan using task plan template if Task Plan Required is checked (T)rue at a status of WPD if the NC Type Disposition is not activated
 * TQ-224 -> [SM_REQ_944] The Application shall allow supplier to create task plan manually at a status of WPD if the NC Type Disposition is not activated.
 * TQ-225 -> [SM_REQ_962] The Application shall auto assign NC to author if all task marked as complete, if it is setup to do so.
 * TQ-236 -> [SM_REQN_1679] The Application shall Hide/disable the Closure Tab Task Planning button if no NC Letter "Detail Task Planning Required for this line item" is selected
 * TQ-237 -> [SM_REQN_1681] The Application shall provide the ability to edit the Task Plan if the NC Status = WPD, WD, WCL based on NC Type activation.
 * TQ-238 -> [SM_REQN_1682] The Application shall limit Follow Up Task Plan edits to only Task Complete, Inspection Complete, Result Comments, and Result Attachments if Module Setup "Allow Edit of Key Task Planning Data at WCL" is not selected.
 * TQ-240 -> [SM_REQN_1684] The Application shall provide the ability to retrieve a "Task Plan Template" from a Task Plan Template dialog selected grid row.
 */
package scenarios.Nonconformance;


import baseClass.BaseClass;
import pages.AccessControl;
import iSAFE.ApplicationKeywords;
import pages.NonconformanceModule.Nonconformance.NC_Type_Setup;
import pages.NonconformanceModule.Nonconformance.Nonconformance;
import iSAFE.GOR;

public class SM_REQ_943 extends  ApplicationKeywords{

    BaseClass obj;
    Nonconformance nonConformance;
    AccessControl accessControl;
    NC_Type_Setup ncTypeSetup;

    public SM_REQ_943(BaseClass obj) {
        super(obj);
        this.obj = obj;
    }
    /***
     * Validate user is able to insert task plan using task plan template
     * Validate user is able to create task plan manually at a status of WPD if the NC Type Disposition is not activated
     * Validate auto assign NC to author if all task marked as complete, if it is setup to do so
     * Validate that the Closure Tab's Task Planning button is hidden/disabled
     * Validate editing of Task Plans at the NC Statuses of WPD, WD and WCL
     * Validate editing of Task Plans when "Allow Edit of Key Task Planning Data at WCL" is disabled
     * Validate Task Plan Template's Task Code rows are added to the NC Task Plan
     */
    public void sM_REQ_943() {
        obj.driver = driver;
        nonConformance = new Nonconformance(obj);
        accessControl = new AccessControl(obj);
        ncTypeSetup = new NC_Type_Setup(obj);

        //TEST1: Process NC to WPD status when when WD status is disabled

        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        accessControl.selectDropdownMenuItemAccessValue("NC");
        filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow Editing of Detail Task Planning Required Check Box");

        clickOnTab("Security Group List");
        filterGridColumn("Security Group", "ENGINEER");
        accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.selectNCSetupModalCheckbox("Allow Editing of Detail Task Planning Required Check Box");

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Auto-Assign NC to the Author when all Task Code(s) are marked Task Complete", true);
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

        //TEST1: Closure Tab's Task Planning button is hidden/disabled
        //TEST1: Editing of Task Plans at the NC Statuses of WPD, WD and WCL
        //TEST1: Editing of Task Plans when "Allow Edit of Key Task Planning Data at WCL" is disabled
        //TEST1: Task Plan Template's Task Code rows are added to the NC Task Plan
        //TEST2: Process NC to WPD status when when WD status is enabled
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        accessControl.selectDropdownMenuItemAccessValue("NC");
        filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.deselectNCSetupModalCheckbox("Allow edit of key task planning data only at WCL");

        clickOnTab("Security Group List");
        filterGridColumn("Security Group", "ENGINEER");
        accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.deselectNCSetupModalCheckbox("Allow edit of key task planning data only at WCL");
        logout();
        login();

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("SPR - Supervisor Review", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCA - Waiting Corrective Action", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WPD - Waiting Predisposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WD - Waiting Disposition", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("WCL - Waiting Closure", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", true);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Auto-Assign NC to the Author when all Task Code(s) are marked Task Complete", true);

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab("Nonconformance");
        nonConformance.createNewNC("NC Type","RI","ncTypeListGridContainer");
        nonConformance.enterLOT_QTY("1");
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.clickOnPopupSave();
        selectDropDownValue("Predisposition", "", true);
        clickOnConfigurationButton("Save","ncPageContainer");
        waitForLoadingSpinner();
        clickOnButton("Process");
        nonConformance.verifySelectDeselectCheckbox("Detail Task Planning Required for this line item", false);
        assertEquals(nonConformance.checkButtonIsVisibleorNot("NCDiscrepancyParentId","Task Planning"), false, "Task Planning button is present in UI after unchecking the 'Detail Task Planning Required for this line item' checkbox");
        nonConformance.verifySelectDeselectCheckbox("Detail Task Planning Required for this line item", true);
        clickOnButton("Task Planning");
        clickOnButton("Task Plan Templates");
        nonConformance.clickOnTheTaskPlanTemplateGridItem("", true);
        clickOnAccessControlButton("Insert","taskPlanTemplateSelect");
        nonConformance.clickOnTaskPlanningOkButton();
        clickOnButton("Process");
        clickOnButton("Process");
        nonConformance.verifyNcStatus("WPD");
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        clickOnButton("Process");
        nonConformance.clickOnAddLetterButton();
        clickOnConfigurationButton("Save","ncPageContainer");
        nonConformance.verifySelectDeselectCheckbox("Detail Task Planning Required for this line item", true);
        nonConformance.addATaskPlan("NCDispositionId", "Task Planning");
        clickOnButton("Process");
        nonConformance.setValueInSpecificField("Login ID", getConfigProperty("UserName"), true);
        clickOnConfigurationButton("Query","findAssigneeQuery");
        clickOnConfigurationButton("Ok", "findAssigneeQueryResult");
        clickOnTab("Disposition");
        clickOnButton("Task Planning");

        //Revert Task planning status from AC
        reLogin();
        clickOnSideTab("Access Control");
        clickOnAccessControlTab("Menu Item Access");
        accessControl.selectDropdownMenuItemAccessValue("NC");
        filterGridColumn("Security Group", "SUPERUSER");
        accessControl.clickOnSecurityGroupListGridItem("SUPERUSER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.deselectNCSetupModalCheckbox("Allow Editing of Detail Task Planning Required Check Box");

        clickOnTab("Security Group List");
        filterGridColumn("Security Group", "ENGINEER");
        accessControl.clickOnSecurityGroupListGridItem("ENGINEER", false);
        clickOnTab("Menu Item Access");
        clickOnButton("Module Setup");
        accessControl.deselectNCSetupModalCheckbox("Allow Editing of Detail Task Planning Required Check Box");

        //Revert Task planning status NC Setup
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","RI","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Detail Task Planning Required", false);
        ncTypeSetup.verifySelectDeselectCheckboxInNCSetup("Auto-Assign NC to the Author when all Task Code(s) are marked Task Complete", false);


        if (nonConformance.testFailure || accessControl.testFailure || ncTypeSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
