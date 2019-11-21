/***
 * [TQ-227][SM_REQ_964] The Application shall allow the portal user to apply task plan of letter A to entire NC.
 * [TQ-241][SM_REQN_1685] The Application shall append the selected Task Plan Template rows onto the existing Task Plan and update the Task Sequence of the inserted rows
 * [TQ-242][SM_REQN_1686] The Application shall re_sequence the Task Plan rows when inserting one or more rows
 * [TQ-245][SM_REQN_1689] The Application shall allow duplicate Task Plan Task codes
 */
package scenarios.Nonconformance;

import baseClass.BaseClass;
import iSAFE.ApplicationKeywords;
import pages.Setup;
import pages.Login_Logout;
import pages.NonconformanceModule.Nonconformance.*;
import iSAFE.GOR;


public class SM_REQ_964 extends ApplicationKeywords {
    BaseClass obj;
    Login_Logout login_logout;
    Setup setup;
    Nonconformance nonConformance;
    NC_Type_Setup ncSetup;

    public SM_REQ_964(BaseClass obj) {
        super(obj);
        this.obj = obj;

    }

    /***
     * Verify the Task Plan assigned to Letter "A" would be copied to the other Letters (B) when they are added to the NC.
     * Verify Task Sequence numbers of the inserted rows are updated.
     * Verify that the highlighted rows would be deleted from the Nonconformance Task Planning grid
     */
    public void sM_REQ_964() {
        obj.driver = driver;
        ncSetup = new NC_Type_Setup(obj);
        nonConformance =new Nonconformance(obj);
        int previousTaskSequenceValue;

        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","NC","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncSetup.checkNCTypeActivationTabCheckbox("Task Planning", "Detail Task Planning Required");
        ncSetup.checkNCTypeActivationTabCheckbox("Select Only One", "Apply Line A Task Plan to the entire Nonconformance");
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
        nonConformance.verifyNcStatus("SPR");
        clickOnButton("Process");
        nonConformance.iSSpecificPopUpMessageVisible("Task plans required but none associated.");
        nonConformance.clickInWarningMessageButton("Ok", "");
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        nonConformance.addATaskPlan("NCDiscrepancyParentId", "Task Planning");
        nonConformance.clickOnTaskPlanningButton();
        nonConformance.sortGridColumn("ncTaskPlanGridContainer", "Task Sequence", "descending");
        previousTaskSequenceValue = Integer.valueOf(getGridColumnValue("ncTaskPlanGridContainer", "Task Sequence"));
        nonConformance.clickOnInsertTaskTemplatesButton();
        nonConformance.clickOnGridFirstRow("taskPlanTemplateUpperGridContainer");
        nonConformance.clickOnInsertBtnInSelectTaskTemplatesPopup();
        if (Integer.valueOf(getGridColumnValue("ncTaskPlanGridContainer", "Task Sequence")) > previousTaskSequenceValue){
            testStepPassed("Task Sequence numbers of the inserted rows are updated");
        }
        else {
            testStepFailed("Task Sequence numbers of the inserted rows aren't updated");
        }
        nonConformance.clickOnTaskPlanningOkButton();
        clickOnButton("Process");
        nonConformance.verifyNcStatus("WCA");
        clickOnButton("Process");
        nonConformance.verifyNcStatus("WPD");
        nonConformance.clickOnTaskPlanningButton();
        nonConformance.clickOnDeleteTasksButton();
        nonConformance.clickOnTaskPlanningOkButton();

        /* Revert back Activation settings in NC Type Setup */
        reLogin();
        clickOnSideTab("Nonconformance");
        clickOnAccessControlTab(GOR.ncTypeSubMenu);
        nonConformance.clickOnNonconformanceExistingRow("NC Type","NC","ncTypeListGridContainer");
        clickOnTab("Activation");
        ncSetup.uncheckNCTypeActivationTabCheckbox("Task Planning", "Detail Task Planning Required");
        ncSetup.uncheckNCTypeActivationTabCheckbox("Select Only One", "Apply Line A Task Plan to the entire Nonconformance");
        clickOnConfigurationButton("Save", "pageContent");

        if (nonConformance.testFailure || ncSetup.testFailure || obj.testFailure) {
            this.testFailure = true;
        }
    }
}
